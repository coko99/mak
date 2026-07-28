/**
 * Dodeli boje proizvodima koji nemaju color_id.
 * Pokreni: node scripts/assign-product-colors.mjs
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

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

const { data: colors, error: colorsError } = await admin
  .from("colors")
  .select("id, name, slug")
  .order("sort_order");

if (colorsError || !colors?.length) {
  console.error("Nema boja u bazi. Prvo pokreni add-colors.sql");
  process.exit(1);
}

const colorByName = Object.fromEntries(
  colors.map((color) => [normalize(color.name), color]),
);
const colorBySlug = Object.fromEntries(colors.map((color) => [color.slug, color]));

const { data: products, error: productsError } = await admin
  .from("products")
  .select("id, name, color, color_id");

if (productsError) {
  console.error(productsError.message);
  process.exit(1);
}

let updated = 0;
let skipped = 0;

for (const [index, product] of (products ?? []).entries()) {
  if (product.color_id) {
    skipped++;
    continue;
  }

  const textColor = product.color?.trim();
  const matched =
    (textColor && colorByName[normalize(textColor)]) ||
    colors[index % colors.length];

  const { error } = await admin
    .from("products")
    .update({
      color_id: matched.id,
      color: matched.name,
    })
    .eq("id", product.id);

  if (error) {
    console.error(`✗ ${product.name}:`, error.message);
  } else {
    console.log(`✓ ${product.name} → ${matched.name}`);
    updated++;
  }
}

console.log(`\nGotovo — ažurirano: ${updated}, već imalo boju: ${skipped}`);
