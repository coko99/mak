import { createClient } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/env";
import type { ProductColor } from "@/types";

function isColorsTableMissingError(message: string): boolean {
  return (
    message.includes("Could not find the table") ||
    message.includes("schema cache")
  );
}

export async function isColorsEnabled(): Promise<boolean> {
  const colors = await getColors();
  return colors.length > 0;
}

export async function getColors(): Promise<ProductColor[]> {
  if (!hasSupabaseEnv()) return [];

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("colors")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    if (!isColorsTableMissingError(error.message)) {
      console.error("getColors error:", error.message);
    }
    return [];
  }

  return (data ?? []) as ProductColor[];
}

export async function getColorBySlug(
  slug: string,
): Promise<ProductColor | null> {
  if (!hasSupabaseEnv()) return null;

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("colors")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    if (!isColorsTableMissingError(error.message)) {
      console.error("getColorBySlug error:", error.message);
    }
    return null;
  }

  return data as ProductColor | null;
}
