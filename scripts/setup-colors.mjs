/**
 * Pokreni posle add-colors.sql: node scripts/setup-colors.mjs
 * Proverava colors tabelu i seed-uje podrazumevane boje ako fale.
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

const DEFAULT_COLORS = [
  { name: "Bež", slug: "bez", hex: "#d4c4a8", sort_order: 1 },
  { name: "Bela", slug: "bela", hex: "#f5f5f0", sort_order: 2 },
  { name: "Siva", slug: "siva", hex: "#9ca3af", sort_order: 3 },
  { name: "Antracit", slug: "antracit", hex: "#4a4a4a", sort_order: 4 },
  { name: "Crna", slug: "crna", hex: "#1a1a1a", sort_order: 5 },
  { name: "Braon", slug: "braon", hex: "#8b6914", sort_order: 6 },
  { name: "Zlatna", slug: "zlatna", hex: "#d4af37", sort_order: 7 },
  { name: "Teget", slug: "teget", hex: "#1e3a5f", sort_order: 8 },
];

const { error: tableError } = await admin.from("colors").select("id").limit(1);

if (tableError) {
  console.error(
    "Tabela colors ne postoji. Pokreni supabase/add-colors.sql u SQL Editoru.",
  );
  console.error(tableError.message);
  process.exit(1);
}

for (const color of DEFAULT_COLORS) {
  const { error } = await admin.from("colors").upsert(color, { onConflict: "slug" });
  if (error) {
    console.error(`✗ ${color.name}:`, error.message);
  } else {
    console.log(`✓ ${color.name}`);
  }
}

console.log("\nGotovo.");
