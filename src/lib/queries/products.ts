import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/env";
import { getCategoryBySlug } from "@/lib/queries/categories";
import { getColorBySlug } from "@/lib/queries/colors";
import type { Product } from "@/types";

const PRODUCT_SELECT_BASE =
  "*, category:categories(*), product_images(*)";

const PRODUCT_SELECT_WITH_COLOR = `${PRODUCT_SELECT_BASE}, product_color:colors(*)`;

function isColorsSchemaError(message: string): boolean {
  return (
    message.includes("relationship") ||
    message.includes("'colors'") ||
    message.includes("color_id")
  );
}

async function runProductQuery<T>(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  buildQuery: (select: string) => PromiseLike<{ data: T; error: { message: string } | null }>,
): Promise<{ data: T; error: { message: string } | null }> {
  let result = await buildQuery(PRODUCT_SELECT_WITH_COLOR);

  if (result.error && isColorsSchemaError(result.error.message)) {
    result = await buildQuery(PRODUCT_SELECT_BASE);
  }

  return result;
}

export async function getProducts(options?: {
  categorySlug?: string;
  categoryId?: string;
  colorSlug?: string;
  minPrice?: number;
  maxPrice?: number;
  featured?: boolean;
  onSale?: boolean;
  limit?: number;
  includeInactive?: boolean;
}): Promise<Product[]> {
  if (!hasSupabaseEnv()) return [];

  if (options?.includeInactive) {
    await requireAdmin();
  }

  const supabase = options?.includeInactive
    ? createAdminClient()
    : await createClient();

  let categoryId = options?.categoryId;
  if (!categoryId && options?.categorySlug) {
    const category = await getCategoryBySlug(options.categorySlug);
    if (!category) return [];
    categoryId = category.id;
  }

  let colorId: string | undefined;
  if (options?.colorSlug) {
    const color = await getColorBySlug(options.colorSlug);
    if (!color) return [];
    colorId = color.id;
  }

  const { data, error } = await runProductQuery((select) => {
    let query = supabase
      .from("products")
      .select(select)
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

    if (categoryId) {
      query = query.eq("category_id", categoryId);
    }

    if (colorId) {
      query = query.eq("color_id", colorId);
    }

    if (options?.minPrice !== undefined && options.minPrice > 0) {
      query = query.gte("price", options.minPrice);
    }

    if (options?.maxPrice !== undefined && options.maxPrice > 0) {
      query = query.lte("price", options.maxPrice);
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    return query;
  });

  if (error) {
    console.error("getProducts error:", error.message);
    return [];
  }

  return (data ?? []) as unknown as Product[];
}

export async function getProductBySlug(
  slug: string,
  includeInactive = false,
): Promise<Product | null> {
  const supabase = await createClient();

  const { data, error } = await runProductQuery((select) => {
    let query = supabase.from("products").select(select).eq("slug", slug);
    if (!includeInactive) query = query.eq("is_active", true);
    return query.maybeSingle();
  });

  if (error) {
    console.error("getProductBySlug error:", error.message);
    return null;
  }

  return data as Product | null;
}

export async function getProductById(id: string): Promise<Product | null> {
  await requireAdmin();
  const supabase = createAdminClient();

  const { data, error } = await runProductQuery((select) =>
    supabase.from("products").select(select).eq("id", id).maybeSingle(),
  );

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

  const { data, error } = await runProductQuery((select) =>
    supabase
      .from("products")
      .select(select)
      .in("id", productIds)
      .eq("is_active", true),
  );

  if (error) {
    console.error("getProductsForCart error:", error.message);
    return [];
  }

  return (data ?? []) as unknown as Product[];
}
