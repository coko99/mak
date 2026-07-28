import { requireSuperAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import type { AdminUser, AdminUserSummary } from "@/types";

const ADMIN_USER_SELECT =
  "id, user_id, email, role, display_name, is_active, created_at, updated_at";

export async function getAdminUsers(): Promise<AdminUser[]> {
  await requireSuperAdmin();
  const admin = createAdminClient();

  const { data, error } = await admin
    .from("admin_users")
    .select(ADMIN_USER_SELECT)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("getAdminUsers error:", error.message);
    return [];
  }

  return (data ?? []) as AdminUser[];
}

export async function getAdminUserById(id: string): Promise<AdminUser | null> {
  await requireSuperAdmin();
  const admin = createAdminClient();

  const { data, error } = await admin
    .from("admin_users")
    .select(ADMIN_USER_SELECT)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getAdminUserById error:", error.message);
    return null;
  }

  return data as AdminUser | null;
}

export async function getEmployeeStats(): Promise<AdminUserSummary[]> {
  await requireSuperAdmin();
  const admin = createAdminClient();

  const [{ data: admins, error: adminsError }, { data: orders, error: ordersError }] =
    await Promise.all([
      admin.from("admin_users").select(ADMIN_USER_SELECT).eq("is_active", true),
      admin
        .from("orders")
        .select("closed_by, total, status")
        .in("status", ["confirmed", "delivered"]),
    ]);

  if (adminsError || ordersError) {
    console.error(
      "getEmployeeStats error:",
      adminsError?.message ?? ordersError?.message,
    );
    return [];
  }

  const stats = new Map<string, { orders_closed: number; revenue_closed: number }>();

  for (const order of orders ?? []) {
    if (!order.closed_by) continue;
    const current = stats.get(order.closed_by) ?? {
      orders_closed: 0,
      revenue_closed: 0,
    };
    current.orders_closed += 1;
    current.revenue_closed += Number(order.total);
    stats.set(order.closed_by, current);
  }

  return (admins ?? []).map((adminUser) => {
    const row = stats.get(adminUser.id);
    return {
      ...(adminUser as AdminUser),
      orders_closed: row?.orders_closed ?? 0,
      revenue_closed: row?.revenue_closed ?? 0,
    };
  });
}

export async function getCurrentAdminProfileByAuthId(
  userId: string,
): Promise<AdminUser | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("admin_users")
    .select(ADMIN_USER_SELECT)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    console.error("getCurrentAdminProfileByAuthId error:", error.message);
    return null;
  }

  return data as AdminUser | null;
}
