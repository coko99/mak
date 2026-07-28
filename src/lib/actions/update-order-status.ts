"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { logAdminActivity } from "@/lib/admin/activity-log";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import type { OrderStatus } from "@/types";

const statusSchema = z.enum([
  "new",
  "confirmed",
  "in_progress",
  "delivered",
  "cancelled",
]);

const CLOSED_STATUSES: OrderStatus[] = ["confirmed", "delivered"];

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
): Promise<void> {
  const { profile } = await requireAdmin();

  const parsed = statusSchema.safeParse(status);
  if (!parsed.success) {
    return;
  }

  const supabase = createAdminClient();

  const { data: existing } = await supabase
    .from("orders")
    .select("order_number, status")
    .eq("id", orderId)
    .maybeSingle();

  const updates: Record<string, unknown> = {
    status: parsed.data,
    status_updated_by: profile.id,
    handled_by: profile.id,
  };

  if (CLOSED_STATUSES.includes(parsed.data)) {
    updates.closed_by = profile.id;
    updates.closed_at = new Date().toISOString();
  }

  if (parsed.data === "new") {
    updates.closed_by = null;
    updates.closed_at = null;
  }

  const { error } = await supabase
    .from("orders")
    .update(updates)
    .eq("id", orderId);

  if (error) {
    console.error("updateOrderStatus error:", error.message);
    return;
  }

  await logAdminActivity({
    adminUserId: profile.id,
    action: "order_status_changed",
    entityType: "order",
    entityId: orderId,
    entityLabel: existing?.order_number,
    details: {
      status: parsed.data,
      previous_status: existing?.status ?? null,
    },
  });

  revalidatePath("/admin/porudzbine");
  revalidatePath(`/admin/porudzbine/${orderId}`);
  revalidatePath("/admin/zaposleni");
  revalidatePath("/admin/statistika");
  revalidatePath("/admin");
}
