/**
 * Test RLS: sign in as admin and query admin_users with anon key.
 * node scripts/test-admin-rls.mjs [email] [password]
 */
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { resolve } from "node:path";

config({ path: resolve(process.cwd(), ".env.local") });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const email = process.argv[2] ?? process.env.ADMIN_EMAIL ?? "admin@cokomoko.com";
const password = process.argv[3] ?? process.env.ADMIN_PASSWORD ?? "";

const supabase = createClient(url, anonKey);

const { data: signIn, error: signInError } =
  await supabase.auth.signInWithPassword({ email, password });

if (signInError) {
  console.error("Prijava neuspešna:", signInError.message);
  process.exit(1);
}

console.log("Prijavljen:", signIn.user.id, signIn.user.email);

const { data, error } = await supabase
  .from("admin_users")
  .select("id, is_active, role")
  .eq("user_id", signIn.user.id)
  .maybeSingle();

if (error) {
  console.error("RLS/query greška:", error.message, error.code);
} else if (!data) {
  console.error("RLS: nema reda (null) — korisnik nema pristup ili red ne postoji");
} else {
  console.log("RLS OK:", data);
}

// Policies check via service role
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: policies } = await admin.rpc("pg_policies_list").catch(() => ({
  data: null,
}));

if (!policies) {
  const { data: rows } = await admin
    .from("pg_policies")
    .select("*")
    .eq("tablename", "admin_users")
    .catch(() => ({ data: null }));

  if (rows) console.log("\nPolicies:", rows);
  else {
    const { data: viaSql } = await admin.rpc("exec_sql", {
      query: `SELECT policyname, cmd, qual FROM pg_policies WHERE tablename = 'admin_users'`,
    });
    console.log("Policies via sql:", viaSql);
  }
}
