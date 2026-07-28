/**
 * node scripts/fix-admin-rls.mjs
 * Primeni supabase/fix-admin-users-rls.sql preko Supabase SQL API.
 */
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

config({ path: resolve(process.cwd(), ".env.local") });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const sql = readFileSync(
  resolve(process.cwd(), "supabase/fix-admin-users-rls.sql"),
  "utf8",
);

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
  db: { schema: "public" },
});

// Supabase JS v2: sql`` tagged template via .rpc not available without pg.
// Use the postgres meta endpoint exposed in newer projects.
const projectRef = new URL(url).hostname.split(".")[0];
const res = await fetch(
  `https://api.supabase.com/v1/projects/${projectRef}/database/query`,
  {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: sql }),
  },
);

if (!res.ok) {
  // Direct postgres via connection pooler
  const { Client } = await import("pg").catch(() => ({ Client: null }));
  if (!Client) {
    console.log(`
Automatska primena nije uspela.

Otvorite Supabase Dashboard → SQL Editor i pokrenite:
  supabase/fix-admin-users-rls.sql

Zatim: node scripts/test-admin-rls.mjs
`);
    process.exit(1);
  }

  const dbUrl =
    process.env.DATABASE_URL ??
    process.env.SUPABASE_DB_URL ??
    `postgresql://postgres.${projectRef}:${process.env.SUPABASE_DB_PASSWORD}@aws-0-eu-central-1.pooler.supabase.com:6543/postgres`;

  const client = new Client({ connectionString: dbUrl, ssl: { rejectUnauthorized: false } });
  await client.connect();
  await client.query(sql);
  await client.end();
  console.log("✓ RLS fix primenjen (postgres).");
} else {
  console.log("✓ RLS fix primenjen.");
}

// Verify
const anonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const email = process.env.ADMIN_EMAIL ?? "admin@cokomoko.com";
const password = process.env.ADMIN_PASSWORD ?? "";

const supabase = createClient(url, anonKey);
const { data: signIn, error: signInError } =
  await supabase.auth.signInWithPassword({ email, password });

if (signInError) {
  console.error("Verifikacija — prijava neuspešna:", signInError.message);
  process.exit(1);
}

const { data, error } = await supabase
  .from("admin_users")
  .select("id, role, is_active")
  .eq("user_id", signIn.user.id)
  .maybeSingle();

if (error) {
  console.error("Verifikacija — RLS i dalje ne radi:", error.message);
  process.exit(1);
}

console.log("Verifikacija OK:", data);
