"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { slugify } from "@/lib/utils";

export async function createColor(formData: FormData): Promise<void> {
  await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const hex = String(formData.get("hex") ?? "#cccccc").trim();
  const sortOrder = Number(formData.get("sortOrder") ?? 0);

  if (!name) return;

  const supabase = createAdminClient();
  const { error } = await supabase.from("colors").insert({
    name,
    slug: slugify(name),
    hex: hex.startsWith("#") ? hex : `#${hex}`,
    sort_order: sortOrder,
  });

  if (error) {
    console.error("createColor error:", error.message);
    return;
  }

  revalidatePath("/admin/boje");
  revalidatePath("/proizvodi");
}

export async function deleteColor(colorId: string): Promise<void> {
  await requireAdmin();

  const supabase = createAdminClient();
  const { error } = await supabase.from("colors").delete().eq("id", colorId);

  if (error) {
    console.error("deleteColor error:", error.message);
    return;
  }

  revalidatePath("/admin/boje");
  revalidatePath("/proizvodi");
}
