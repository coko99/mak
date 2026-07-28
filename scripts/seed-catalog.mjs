/**
 * Pokreni: node scripts/seed-catalog.mjs
 * Ubacuje katalog proizvoda iz MAK ponude.
 */
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { resolve } from "node:path";

config({ path: resolve(process.cwd(), ".env.local") });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error(
    "Nedostaju NEXT_PUBLIC_SUPABASE_URL ili SUPABASE_SERVICE_ROLE_KEY u .env.local",
  );
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const PRICE_ON_REQUEST = 0;
const AVAILABILITY_ON_REQUEST = "Kontaktirajte nas za cenu";

/** @type {Array<{
 *   name: string;
 *   categorySlug: string;
 *   price?: number;
 *   dimensions?: string;
 *   featured?: boolean;
 * }>} */
const CATALOG = [
  // Garniture
  { name: "Garnitura CHESTER", categorySlug: "garniture", featured: true },
  { name: "RIO GARNITURA", categorySlug: "garniture", featured: true },
  { name: "Garnitura ŠKOLJKA", categorySlug: "garniture", featured: true },

  // Stolice
  { name: "ROMA STOLICA", categorySlug: "stolice", featured: true },
  { name: "Stolica CHESTER", categorySlug: "stolice", featured: true },
  { name: "POLO stolica", categorySlug: "stolice", featured: true },

  // Barske stolice
  { name: "RIO barska", categorySlug: "barske-stolice", featured: true },
  { name: "BARSKA 1", categorySlug: "barske-stolice", featured: true },
  { name: "BARSKA 2", categorySlug: "barske-stolice", featured: true },
  { name: "BARSKA 3", categorySlug: "barske-stolice", featured: true },

  // Stočići
  {
    name: "Stočići NEVADA",
    categorySlug: "klub-stolovi",
    price: 3990,
    dimensions: "Visina: 45 / 48 / 51 cm · Prečnik: 33,6 cm",
    featured: true,
  },
  {
    name: "Stočići GOLD",
    categorySlug: "klub-stolovi",
    price: 2990,
    dimensions: "Visina: 48 / 52 / 55 cm · Prečnik: 33 cm",
    featured: true,
  },
  {
    name: "Stočići ELENA",
    categorySlug: "klub-stolovi",
    price: 4699,
    dimensions: "Visina: 44 / 48 / 52 cm · Prečnik: 33 cm",
    featured: true,
  },
  {
    name: "Stočići NOIR",
    categorySlug: "klub-stolovi",
    price: 4799,
    dimensions: "Visina: 43 / 46 / 49 cm · Prečnik: 33 cm",
    featured: true,
  },
  {
    name: "Stočići HERA",
    categorySlug: "klub-stolovi",
    price: 8999,
    dimensions: "Visina: 40 / 45 cm · Prečnik: 60 / 75 cm",
    featured: true,
  },

  // Stolovi
  {
    name: "OKRUGLI STO",
    categorySlug: "stolovi",
    price: 10500,
    dimensions: "Visina: 75 cm · Prečnik: 70 cm",
    featured: true,
  },
  { name: "HANA okrugli sto", categorySlug: "stolovi", featured: true },
  { name: "STO DELTA", categorySlug: "stolovi", featured: true },
  { name: "STO LUNA", categorySlug: "stolovi", featured: true },
  { name: "STO SOFIJA", categorySlug: "stolovi", featured: true },
  { name: "STO OSLO", categorySlug: "stolovi", featured: true },
  { name: "STO VERONOA", categorySlug: "stolovi", featured: true },
  { name: "STO PIRAMIDA", categorySlug: "stolovi", featured: true },

  // Police, stočići, setovi
  { name: "POLICA ELIF", categorySlug: "klub-stolovi", featured: true },
  { name: "POLICA MILANO", categorySlug: "klub-stolovi", featured: true },
  { name: "SET STOČIĆA PARIOS", categorySlug: "klub-stolovi", featured: true },
  {
    name: "5 LAYER WIRE BOOKSHELF",
    categorySlug: "klub-stolovi",
    featured: true,
  },
  { name: "POLICA VERONA", categorySlug: "klub-stolovi", featured: true },
  { name: "STOČIĆ ONIX", categorySlug: "klub-stolovi", featured: true },
  { name: "TV POLICA EMA", categorySlug: "klub-stolovi", featured: true },
  { name: "STOČIĆ MONAKO", categorySlug: "klub-stolovi", featured: true },
  { name: "KOMPLET 1", categorySlug: "trpezarijski-setovi", featured: true },
];

const { data: categories, error: catError } = await admin
  .from("categories")
  .select("id, slug");

if (catError || !categories?.length) {
  console.error("Kategorije nisu učitane:", catError?.message ?? "prazno");
  process.exit(1);
}

const categoryBySlug = Object.fromEntries(
  categories.map((c) => [c.slug, c.id]),
);

let created = 0;
let skipped = 0;
let failed = 0;

for (const item of CATALOG) {
  const categoryId = categoryBySlug[item.categorySlug];
  if (!categoryId) {
    console.error(`✗ ${item.name} — nepoznata kategorija: ${item.categorySlug}`);
    failed++;
    continue;
  }

  const slug = slugify(item.name);
  const price = item.price ?? PRICE_ON_REQUEST;
  const hasPrice = price > 0;

  const { data: existing } = await admin
    .from("products")
    .select("id")
    .eq("slug", slug)
    .maybeSingle();

  if (existing) {
    console.log(`↷ Preskočeno (postoji): ${item.name}`);
    skipped++;
    continue;
  }

  const { error } = await admin.from("products").insert({
    category_id: categoryId,
    name: item.name,
    slug,
    short_description: hasPrice
      ? null
      : "Cena i detaljne dimenzije dostupni na upit.",
    description: hasPrice
      ? `${item.name} — deo ponude MAK Nameštaj.`
      : `${item.name} — kontaktirajte nas za tačnu cenu i dostupne dimenzije.`,
    price,
    dimensions: item.dimensions ?? null,
    availability: hasPrice ? "Na stanju" : AVAILABILITY_ON_REQUEST,
    is_active: true,
    is_featured: item.featured ?? false,
    is_on_sale: false,
  });

  if (error) {
    console.error(`✗ ${item.name}:`, error.message);
    failed++;
  } else {
    console.log(`✓ Dodato: ${item.name}`);
    created++;
  }
}

console.log(
  `\nGotovo — dodato: ${created}, preskočeno: ${skipped}, greške: ${failed}`,
);
