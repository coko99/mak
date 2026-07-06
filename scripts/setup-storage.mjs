/**
 * Pokreni: node scripts/setup-storage.mjs
 * Kreira public bucket product-images u Supabase Storage.
 */
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { resolve } from "node:path";

const STORAGE_BUCKET = "product-images";

config({ path: resolve(process.cwd(), ".env.local") });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("Nedostaju NEXT_PUBLIC_SUPABASE_URL ili SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: buckets, error: listError } = await admin.storage.listBuckets();
if (listError) {
  console.error("listBuckets:", listError.message);
  process.exit(1);
}

const exists = buckets?.some((b) => b.name === STORAGE_BUCKET);

if (exists) {
  console.log(`Bucket "${STORAGE_BUCKET}" već postoji.`);
} else {
  const { error: createError } = await admin.storage.createBucket(STORAGE_BUCKET, {
    public: true,
    fileSizeLimit: 5 * 1024 * 1024,
    allowedMimeTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"],
  });

  if (createError) {
    console.error("createBucket:", createError.message);
    process.exit(1);
  }

  console.log(`Bucket "${STORAGE_BUCKET}" kreiran (public).`);
}

console.log("\nSledeći korak: pokreni supabase/storage.sql u SQL Editoru (storage policies).");
console.log("Upload u admin panelu: /admin/proizvodi/novi");
