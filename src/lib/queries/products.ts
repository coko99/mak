import { createClient } from "@/lib/supabase/server";
import { getCategoryBySlug } from "@/lib/queries/categories";
import type { Product } from "@/types";

export async function getProducts(options?: {
  categorySlug?: string;
  categoryId?: string;
  featured?: boolean;
  onSale?: boolean;
  limit?: number;
  includeInactive?: boolean;
}): Promise<Product[]> {
  const supabase = await createClient();

  let query = supabase
    .from("products")
    .select("*, category:categories(*), product_images(*)")
    .order("created_at", { ascending: false });

  if (!options?.includeInactive) {
    query = query.eq("is_active", true);
  }

  if (options?.featured) {
    query = query.eq("is_featured", true);
  }

  if (options?.onSale) {
    query = query.eq("is_on_sale", true);
  }

  if (options?.categoryId) {
    query = query.eq("category_id", options.categoryId);
  } else if (options?.categorySlug) {
    const category = await getCategoryBySlug(options.categorySlug);
    if (!category) return [];
    query = query.eq("category_id", category.id);
  }

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;

  if (error) {
    console.error("getProducts error:", error.message);
    return [];
  }

  return (data ?? []) as Product[];
}

export async function getProductBySlug(
  slug: string,
  includeInactive = false,
): Promise<Product | null> {
  const supabase = await createClient();

  let query = supabase
    .from("products")
    .select("*, category:categories(*), product_images(*)")
    .eq("slug", slug);

  if (!includeInactive) {
    query = query.eq("is_active", true);
  }

  const { data, error } = await query.maybeSingle();

  if (error) {
    console.error("getProductBySlug error:", error.message);
    return null;
  }

  return data as Product | null;
}

export async function getProductById(id: string): Promise<Product | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(*), product_images(*)")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getProductById error:", error.message);
    return null;
  }

  return data as Product | null;
}

export async function getProductsForCart(
  productIds: string[],
): Promise<Product[]> {
  if (productIds.length === 0) return [];

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(*), product_images(*)")
    .in("id", productIds)
    .eq("is_active", true);

  if (error) {
    console.error("getProductsForCart error:", error.message);
    return [];
  }

  return (data ?? []) as Product[];
}
