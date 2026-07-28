/**
 * Pokreni posle add-admin-roles.sql
 * node scripts/apply-admin-roles.mjs [email]
 *
 * Ako nalog ne postoji, kreira ga iz ADMIN_EMAIL / ADMIN_PASSWORD u .env.local
 */
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { resolve } from "node:path";

config({ path: resolve(process.cwd(), ".env.local") });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const targetEmail = (
  process.argv[2] ??
  process.env.ADMIN_EMAIL ??
  "nmtradekrusevac@gmail.com"
).toLowerCase();
const password = process.env.ADMIN_PASSWORD;

if (!password || password.length < 12) {
  console.error(
    "Postavite ADMIN_PASSWORD u .env.local (minimum 12 karaktera) pre pokretanja skripte.",
  );
  process.exit(1);
}

if (!url || !serviceKey) {
  console.error("Nedostaju env varijable u .env.local");
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const checks = [
  ["admin_users.role", () => admin.from("admin_users").select("role").limit(1)],
  ["orders.closed_by", () => admin.from("orders").select("closed_by").limit(1)],
];

for (const [label, queryFn] of checks) {
  const { error } = await queryFn();
  if (error) {
    console.error(`Kolona ${label} ne postoji. Pokreni supabase/add-admin-roles.sql`);
    console.error(error.message);
    process.exit(1);
  }
}

async function listExistingAdmins() {
  const { data } = await admin
    .from("admin_users")
    .select("email, role, is_active")
    .order("created_at", { ascending: true });

  if (!data?.length) {
    console.log("U admin_users tabeli nema nijednog naloga.");
    return;
  }

  console.log("\nPostojeći admin nalozi:");
  for (const row of data) {
    console.log(
      `  - ${row.email} (${row.role ?? "staff"})${row.is_active === false ? " [neaktivan]" : ""}`,
    );
  }
}

async function ensureAuthUser(email) {
  const { data: listed, error: listError } = await admin.auth.admin.listUsers();
  if (listError) {
    throw new Error(listError.message);
  }

  let user = listed.users.find(
    (entry) => entry.email?.toLowerCase() === email.toLowerCase(),
  );

  if (!user) {
    const { data, error } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (error) throw new Error(error.message);
    user = data.user;
    console.log(`✓ Auth nalog kreiran: ${email}`);
  } else {
    const { error } = await admin.auth.admin.updateUserById(user.id, {
      password,
      email_confirm: true,
    });
    if (error) throw new Error(error.message);
    console.log(`✓ Auth nalog postoji — lozinka ažurirana: ${email}`);
  }

  return user;
}

let row = null;

const { data: existingRow } = await admin
  .from("admin_users")
  .select("id, email, role, user_id")
  .eq("email", targetEmail)
  .maybeSingle();

if (existingRow) {
  const { data: updated, error: updateError } = await admin
    .from("admin_users")
    .update({
      role: "super_admin",
      is_active: true,
      display_name: targetEmail.split("@")[0],
    })
    .eq("email", targetEmail)
    .select("email, role")
    .maybeSingle();

  if (updateError) {
    console.error(updateError.message);
    process.exit(1);
  }

  row = updated;
} else {
  console.log(`Nalog ${targetEmail} nije u admin_users — kreiram...`);

  try {
    const authUser = await ensureAuthUser(targetEmail);

    const { data: inserted, error: insertError } = await admin
      .from("admin_users")
      .upsert(
        {
          user_id: authUser.id,
          email: targetEmail,
          role: "super_admin",
          display_name: targetEmail.split("@")[0],
          is_active: true,
        },
        { onConflict: "user_id" },
      )
      .select("email, role")
      .maybeSingle();

    if (insertError) {
      console.error(insertError.message);
      process.exit(1);
    }

    row = inserted;
  } catch (error) {
    console.error("Greška pri kreiranju admin naloga:", error.message);
    await listExistingAdmins();
    process.exit(1);
  }
}

if (!row) {
  console.error(`Admin sa emailom ${targetEmail} nije mogao biti postavljen.`);
  await listExistingAdmins();
  process.exit(1);
}

console.log(`\n✓ ${row.email} je sada ${row.role}`);
console.log("  Prijava: /admin/login");
console.log("  Lozinka: iz ADMIN_PASSWORD u .env.local");
console.log("\nGlavni admin može: /admin/korisnici i /admin/zaposleni");
