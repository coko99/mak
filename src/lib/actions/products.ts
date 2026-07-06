"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireAdmin } from "@/lib/auth";
import { STORAGE_BUCKET } from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";

const productSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  categoryId: z.string().uuid(),
  shortDescription: z.string().optional(),
  description: z.string().optional(),
  price: z.coerce.number().min(0),
  oldPrice: z.coerce.number().optional().nullable(),
  dimensions: z.string().optional(),
  color: z.string().optional(),
  material: z.string().optional(),
  availability: z.string().optional(),
  mainImageUrl: z.string().optional(),
  isActive: z.coerce.boolean().default(true),
  isFeatured: z.coerce.boolean().default(false),
  isOnSale: z.coerce.boolean().default(false),
});

export async function createProduct(formData: FormData) {
  await requireAdmin();

  const parsed = productSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug") || slugify(String(formData.get("name"))),
    categoryId: formData.get("categoryId"),
    shortDescription: formData.get("shortDescription") || undefined,
    description: formData.get("description") || undefined,
    price: formData.get("price"),
    oldPrice: formData.get("oldPrice") || null,
    dimensions: formData.get("dimensions") || undefined,
    color: formData.get("color") || undefined,
    material: formData.get("material") || undefined,
    availability: formData.get("availability") || undefined,
    mainImageUrl: formData.get("mainImageUrl") || undefined,
    isActive: formData.get("isActive") === "on",
    isFeatured: formData.get("isFeatured") === "on",
    isOnSale: formData.get("isOnSale") === "on",
  });

  if (!parsed.success) {
    redirect("/admin/proizvodi/novi?error=validation");
  }

  const supabase = await createClient();
  const { error } = await supabase.from("products").insert({
    name: parsed.data.name,
    slug: parsed.data.slug,
    category_id: parsed.data.categoryId,
    short_description: parsed.data.shortDescription ?? null,
    description: parsed.data.description ?? null,
    price: parsed.data.price,
    old_price: parsed.data.oldPrice ?? null,
    dimensions: parsed.data.dimensions ?? null,
    color: parsed.data.color ?? null,
    material: parsed.data.material ?? null,
    availability: parsed.data.availability ?? null,
    main_image_url: parsed.data.mainImageUrl ?? null,
    is_active: parsed.data.isActive,
    is_featured: parsed.data.isFeatured,
    is_on_sale: parsed.data.isOnSale,
  });

  if (error) {
    console.error("createProduct error:", error.message);
    redirect("/admin/proizvodi/novi?error=save");
  }

  revalidatePath("/admin/proizvodi");
  revalidatePath("/proizvodi");
  redirect("/admin/proizvodi");
}

export async function updateProduct(productId: string, formData: FormData) {
  await requireAdmin();

  const parsed = productSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    categoryId: formData.get("categoryId"),
    shortDescription: formData.get("shortDescription") || undefined,
    description: formData.get("description") || undefined,
    price: formData.get("price"),
    oldPrice: formData.get("oldPrice") || null,
    dimensions: formData.get("dimensions") || undefined,
    color: formData.get("color") || undefined,
    material: formData.get("material") || undefined,
    availability: formData.get("availability") || undefined,
    mainImageUrl: formData.get("mainImageUrl") || undefined,
    isActive: formData.get("isActive") === "on",
    isFeatured: formData.get("isFeatured") === "on",
    isOnSale: formData.get("isOnSale") === "on",
  });

  if (!parsed.success) {
    redirect(`/admin/proizvodi/${productId}?error=validation`);
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({
      name: parsed.data.name,
      slug: parsed.data.slug,
      category_id: parsed.data.categoryId,
      short_description: parsed.data.shortDescription ?? null,
      description: parsed.data.description ?? null,
      price: parsed.data.price,
      old_price: parsed.data.oldPrice ?? null,
      dimensions: parsed.data.dimensions ?? null,
      color: parsed.data.color ?? null,
      material: parsed.data.material ?? null,
      availability: parsed.data.availability ?? null,
      main_image_url: parsed.data.mainImageUrl ?? null,
      is_active: parsed.data.isActive,
      is_featured: parsed.data.isFeatured,
      is_on_sale: parsed.data.isOnSale,
    })
    .eq("id", productId);

  if (error) {
    console.error("updateProduct error:", error.message);
    redirect(`/admin/proizvodi/${productId}?error=save`);
  }

  revalidatePath("/admin/proizvodi");
  revalidatePath("/proizvodi");
  revalidatePath(`/proizvodi/${parsed.data.slug}`);
  redirect("/admin/proizvodi");
}

export async function deactivateProduct(productId: string): Promise<void> {
  await requireAdmin();

  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({ is_active: false })
    .eq("id", productId);

  if (error) {
    console.error("deactivateProduct error:", error.message);
    return;
  }

  revalidatePath("/admin/proizvodi");
  revalidatePath("/proizvodi");
}

export async function uploadProductImage(formData: FormData): Promise<
  | { url: string; error?: undefined }
  | { error: string; url?: undefined }
> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Izaberite sliku." };
  }

  const admin = createAdminClient();
  const ext = file.name.split(".").pop() ?? "jpg";
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await admin.storage
    .from(STORAGE_BUCKET)
    .upload(path, file, { upsert: false, contentType: file.type });

  if (error) {
    console.error("uploadProductImage error:", error.message);
    return { error: "Greška pri upload-u slike." };
  }

  const {
    data: { publicUrl },
  } = admin.storage.from(STORAGE_BUCKET).getPublicUrl(path);

  return { url: publicUrl };
}

export async function createCategory(formData: FormData): Promise<void> {
  await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const sortOrder = Number(formData.get("sortOrder") ?? 0);

  if (!name) {
    return;
  }

  const supabase = await createClient();
  const { error } = await supabase.from("categories").insert({
    name,
    slug: slugify(name),
    description: description || null,
    sort_order: sortOrder,
  });

  if (error) {
    console.error("createCategory error:", error.message);
    return;
  }

  revalidatePath("/admin/kategorije");
  revalidatePath("/proizvodi");
}
