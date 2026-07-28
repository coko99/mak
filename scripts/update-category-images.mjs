/**
 * Pokreni: node scripts/update-category-images.mjs
 * Postavlja image_url za sve kategorije u Supabase.
 */
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { resolve } from "node:path";

config({ path: resolve(process.cwd(), ".env.local") });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("Nedostaju env varijable u .env.local");
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: categories, error } = await admin.from("categories").select("id, slug, name");

if (error || !categories) {
  console.error("Greška:", error?.message);
  process.exit(1);
}

for (const category of categories) {
  const imageUrl = `/images/categories/${category.slug}.png`;
  const { error: updateError } = await admin
    .from("categories")
    .update({ image_url: imageUrl })
    .eq("id", category.id);

  if (updateError) {
    console.error(`✗ ${category.name}:`, updateError.message);
  } else {
    console.log(`✓ ${category.name} → ${imageUrl}`);
  }
}

console.log("\nGotovo.");
