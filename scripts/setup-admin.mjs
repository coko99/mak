/**
 * Pokreni: node scripts/setup-admin.mjs
 * Kreira admin korisnika, admin_users red i primer proizvoda.
 */
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { resolve } from "node:path";

config({ path: resolve(process.cwd(), ".env.local") });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("Nedostaju NEXT_PUBLIC_SUPABASE_URL ili SUPABASE_SERVICE_ROLE_KEY u .env.local");
  process.exit(1);
}

const email = process.env.ADMIN_EMAIL ?? "nmtradekrusevac@gmail.com";
const password = process.env.ADMIN_PASSWORD;

if (!password || password.length < 12) {
  console.error(
    "Postavite ADMIN_PASSWORD u .env.local (minimum 12 karaktera) pre pokretanja skripte.",
  );
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: buckets } = await admin.storage.listBuckets();
const hasBucket = buckets?.some((b) => b.name === "product-images");
console.log(`Storage bucket product-images: ${hasBucket ? "OK" : "MISSING — kreiraj u Supabase Storage"}`);

const { data: existingUsers, error: listError } = await admin.auth.admin.listUsers();
if (listError) {
  console.error("listUsers:", listError.message);
  process.exit(1);
}

let user = existingUsers.users.find((u) => u.email === email);

if (!user) {
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error) {
    console.error("createUser:", error.message);
    process.exit(1);
  }
  user = data.user;
  console.log("Admin korisnik kreiran.");
} else {
  const { error } = await admin.auth.admin.updateUserById(user.id, {
    password,
    email_confirm: true,
  });
  if (error) {
    console.error("updateUser:", error.message);
    process.exit(1);
  }
  console.log("Admin korisnik postoji — lozinka ažurirana.");
}

const { error: adminRowError } = await admin.from("admin_users").upsert(
  {
    user_id: user.id,
    email,
    role: "super_admin",
    display_name: email.split("@")[0],
    is_active: true,
  },
  { onConflict: "user_id" },
);

if (adminRowError) {
  console.error("admin_users:", adminRowError.message);
  process.exit(1);
}

console.log("admin_users red OK.");

const { data: category } = await admin
  .from("categories")
  .select("id")
  .eq("slug", "garniture")
  .single();

if (!category) {
  console.error("Kategorija garniture nije pronađena — pokreni schema.sql");
  process.exit(1);
}

const { data: existingProduct } = await admin
  .from("products")
  .select("id")
  .eq("slug", "garnitura-como-3-2")
  .maybeSingle();

if (!existingProduct) {
  const { error: productError } = await admin.from("products").insert({
    category_id: category.id,
    name: "Garnitura Como 3+2",
    slug: "garnitura-como-3-2",
    short_description: "Moderna i udobna garnitura za dnevni boravak.",
    description:
      "Garnitura Como 3+2 idealna je za opremanje dnevnog boravka. Dostupna u više boja i materijala po dogovoru.",
    price: 89900,
    old_price: 99900,
    dimensions: "220 x 90 cm",
    color: "Bež",
    material: "Tkanina",
    availability: "Na stanju",
    is_active: true,
    is_featured: true,
    is_on_sale: true,
  });

  if (productError) {
    console.error("product:", productError.message);
    process.exit(1);
  }
  console.log("Primer proizvoda kreiran: Garnitura Como 3+2");
} else {
  console.log("Primer proizvoda već postoji.");
}

console.log("\n--- Admin login ---");
console.log("URL:      http://localhost:3000/admin/login");
console.log("Email:    ", email);
console.log("\nLozinka je postavljena iz ADMIN_PASSWORD u .env.local.");
console.log("Promeni lozinku nakon prve prijave.");
