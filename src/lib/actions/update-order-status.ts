"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { OrderStatus } from "@/types";

const statusSchema = z.enum([
  "new",
  "confirmed",
  "in_progress",
  "delivered",
  "cancelled",
]);

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
): Promise<void> {
  await requireAdmin();

  const parsed = statusSchema.safeParse(status);
  if (!parsed.success) {
    return;
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("orders")
    .update({ status: parsed.data })
    .eq("id", orderId);

  if (error) {
    console.error("updateOrderStatus error:", error.message);
    return;
  }

  revalidatePath("/admin/porudzbine");
  revalidatePath(`/admin/porudzbine/${orderId}`);
}
