import { ORDER_STATUS_LABELS } from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";
import type { AdminUser, Order, OrderStatus } from "@/types";

export type AdminActivityAction =
  | "order_status_changed"
  | "admin_user_created"
  | "admin_user_updated"
  | "admin_user_deleted"
  | "product_created"
  | "product_updated"
  | "product_deactivated";

export interface AdminActivityEntry {
  id: string;
  action: AdminActivityAction | string;
  entity_type: string;
  entity_id: string | null;
  entity_label: string | null;
  details: Record<string, unknown>;
  created_at: string;
  admin: Pick<AdminUser, "id" | "email" | "display_name" | "role"> | null;
}

const ACTION_LABELS: Record<string, string> = {
  order_status_changed: "Promena statusa porudžbine",
  admin_user_created: "Novi admin nalog",
  admin_user_updated: "Izmena admin naloga",
  admin_user_deleted: "Brisanje admin naloga",
  product_created: "Novi proizvod",
  product_updated: "Izmena proizvoda",
  product_deactivated: "Deaktivacija proizvoda",
};

export function getActivityActionLabel(action: string): string {
  return ACTION_LABELS[action] ?? action;
}

export function formatActivitySummary(entry: AdminActivityEntry): string {
  const label = entry.entity_label?.trim();
  const details = entry.details ?? {};

  switch (entry.action) {
    case "order_status_changed": {
      const status = details.status as OrderStatus | undefined;
      const statusLabel = status ? ORDER_STATUS_LABELS[status] : null;
      if (label && statusLabel) return `${label} → ${statusLabel}`;
      return label ? `porudžbina ${label}` : "promena statusa porudžbine";
    }
    case "admin_user_created":
      return label ? `novi nalog ${label}` : "novi admin nalog";
    case "admin_user_updated":
      return label ? `izmena naloga ${label}` : "izmena admin naloga";
    case "admin_user_deleted":
      return label ? `obrisan nalog ${label}` : "brisanje admin naloga";
    case "product_created":
      return label ? `dodat proizvod ${label}` : "novi proizvod";
    case "product_updated":
      return label ? `izmenjen proizvod ${label}` : "izmena proizvoda";
    case "product_deactivated":
      return label ? `deaktiviran ${label}` : "deaktivacija proizvoda";
    default:
      return label ?? getActivityActionLabel(entry.action);
  }
}

export function formatActivityDescription(entry: AdminActivityEntry): string {
  const label = entry.entity_label?.trim();
  const details = entry.details ?? {};

  switch (entry.action) {
    case "order_status_changed": {
      const status = details.status as OrderStatus | undefined;
      const statusLabel = status ? ORDER_STATUS_LABELS[status] : "nepoznat";
      return `Promenio status porudžbine ${label ?? "—"} na «${statusLabel}»`;
    }
    case "admin_user_created":
      return `Kreirao admin nalog ${label ?? "—"}`;
    case "admin_user_updated":
      return `Ažurirao admin nalog ${label ?? "—"}`;
    case "admin_user_deleted":
      return `Obrisao admin nalog ${label ?? "—"}`;
    case "product_created":
      return `Dodao proizvod ${label ?? "—"}`;
    case "product_updated":
      return `Izmenio proizvod ${label ?? "—"}`;
    case "product_deactivated":
      return `Deaktivirao proizvod ${label ?? "—"}`;
    default:
      return label ?? getActivityActionLabel(entry.action);
  }
}

export async function logAdminActivity(input: {
  adminUserId: string;
  action: AdminActivityAction;
  entityType: string;
  entityId?: string;
  entityLabel?: string;
  details?: Record<string, unknown>;
}): Promise<void> {
  const admin = createAdminClient();

  const { error } = await admin.from("admin_activity_log").insert({
    admin_user_id: input.adminUserId,
    action: input.action,
    entity_type: input.entityType,
    entity_id: input.entityId ?? null,
    entity_label: input.entityLabel ?? null,
    details: input.details ?? {},
  });

  if (error) {
    console.error("logAdminActivity error:", error.message);
  }
}

export function buildActivityFallbackFromOrders(
  orders: Order[],
  limit = 25,
): AdminActivityEntry[] {
  return orders
    .filter((order) => order.status_updated_by_admin)
    .sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
    )
    .slice(0, limit)
    .map((order) => ({
      id: `order-${order.id}-${order.updated_at}`,
      action: "order_status_changed",
      entity_type: "order",
      entity_id: order.id,
      entity_label: order.order_number,
      details: { status: order.status },
      created_at: order.updated_at,
      admin: order.status_updated_by_admin ?? null,
    }));
}
