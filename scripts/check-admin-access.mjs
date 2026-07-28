/**
 * node scripts/check-admin-access.mjs [email]
 */
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { resolve } from "node:path";

config({ path: resolve(process.cwd(), ".env.local") });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const email = (
  process.argv[2] ??
  process.env.ADMIN_EMAIL ??
  "admin@cokomoko.com"
).toLowerCase();

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

console.log("Supabase:", url);
console.log("Tražim:", email);

const { data: authUsers } = await admin.auth.admin.listUsers();
const authUser = authUsers?.users.find(
  (u) => u.email?.toLowerCase() === email,
);
console.log("\nAuth korisnik:", authUser ? authUser.id : "NE POSTOJI");

const { data: adminRows, error } = await admin
  .from("admin_users")
  .select("*")
  .order("created_at");

if (error) {
  console.error("admin_users greška:", error.message);
} else {
  console.log("\nadmin_users redovi:");
  for (const row of adminRows ?? []) {
    console.log(
      `  ${row.email} | role=${row.role} | active=${row.is_active} | user_id=${row.user_id}`,
    );
  }
}

const match = adminRows?.find((r) => r.email.toLowerCase() === email);
if (authUser && match) {
  console.log(
    "\nuser_id se poklapa:",
    authUser.id === match.user_id ? "DA ✓" : `NE ✗ (auth=${authUser.id}, db=${match.user_id})`,
  );
}
