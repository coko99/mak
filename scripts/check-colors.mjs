/**
 * Dijagnostika colors tabele: node scripts/check-colors.mjs
 */
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { resolve } from "node:path";

config({ path: resolve(process.cwd(), ".env.local") });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !anon) {
  console.error("Nedostaju NEXT_PUBLIC_SUPABASE_URL ili NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");
  process.exit(1);
}

const anonClient = createClient(url, anon);
const admin = service
  ? createClient(url, service, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
  : null;

console.log("URL:", url);

const { data: colors, error: colorsError } = await anonClient
  .from("colors")
  .select("id, name, slug")
  .order("sort_order");

if (colorsError) {
  console.error("colors (anon):", colorsError.message);
} else {
  console.log("colors (anon):", colors?.length ?? 0, "redova");
  console.log(colors?.slice(0, 3));
}

const { data: products, error: productsError } = await anonClient
  .from("products")
  .select("id, name, color_id")
  .limit(5);

if (productsError) {
  console.error("products color_id:", productsError.message);
} else {
  const withColor = products?.filter((p) => p.color_id) ?? [];
  console.log("proizvodi sa color_id:", withColor.length, "/", products?.length);
}

const joinSelect =
  "id, name, color_id, product_color:colors(id, name, slug, hex)";
const { data: joined, error: joinError } = await anonClient
  .from("products")
  .select(joinSelect)
  .limit(3);

if (joinError) {
  console.error("join product_color:colors:", joinError.message);

  const fkSelect =
    "id, name, colors!products_color_id_fkey(id, name, slug, hex)";
  const { data: fkJoined, error: fkError } = await anonClient
    .from("products")
    .select(fkSelect)
    .limit(3);

  if (fkError) {
    console.error("join colors!products_color_id_fkey:", fkError.message);
  } else {
    console.log("FK join OK:", fkJoined);
  }
} else {
  console.log("join product_color:colors OK:", joined);
}

if (admin) {
  const { data: adminColors, error: adminColorsError } = await admin
    .from("colors")
    .select("id, name, slug")
    .order("sort_order");

  if (adminColorsError) {
    console.error("colors (service):", adminColorsError.message);
  } else {
    console.log("colors (service):", adminColors?.length ?? 0, "redova");
  }

  const { count } = await admin
    .from("products")
    .select("*", { count: "exact", head: true })
    .not("color_id", "is", null);
  console.log("ukupno proizvoda sa dodeljenom bojom (service):", count ?? 0);
}
