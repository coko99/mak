import {
  buildActivityFallbackFromOrders,
  type AdminActivityEntry,
} from "@/lib/admin/activity-log";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { getOrders } from "@/lib/queries/orders";
import type { AdminUser } from "@/types";

const ACTIVITY_SELECT = `
  id,
  action,
  entity_type,
  entity_id,
  entity_label,
  details,
  created_at,
  admin:admin_users(id, email, display_name, role)
`;

export async function getRecentAdminActivities(
  limit = 30,
): Promise<AdminActivityEntry[]> {
  await requireAdmin();
  const admin = createAdminClient();

  const { data, error } = await admin
    .from("admin_activity_log")
    .select(ACTIVITY_SELECT)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (!error && data?.length) {
    return data.map((row) => {
      const adminRow = Array.isArray(row.admin) ? row.admin[0] : row.admin;

      return {
        id: String(row.id),
        action: String(row.action),
        entity_type: String(row.entity_type),
        entity_id: row.entity_id ? String(row.entity_id) : null,
        entity_label: row.entity_label ? String(row.entity_label) : null,
        details: (row.details as Record<string, unknown>) ?? {},
        created_at: String(row.created_at),
        admin: adminRow
          ? ({
              id: String(adminRow.id),
              email: String(adminRow.email),
              display_name: (adminRow.display_name as string | null) ?? null,
              role: adminRow.role as AdminUser["role"],
            } satisfies AdminActivityEntry["admin"])
          : null,
      };
    });
  }

  if (error && !error.message.includes("admin_activity_log")) {
    console.error("getRecentAdminActivities error:", error.message);
  }

  const orders = await getOrders();
  return buildActivityFallbackFromOrders(orders, limit);
}
