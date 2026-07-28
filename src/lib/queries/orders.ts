import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Order } from "@/types";

const ORDER_SELECT = `
  *,
  order_items(*),
  closed_by_admin:admin_users!orders_closed_by_fkey(id, email, display_name, role),
  handled_by_admin:admin_users!orders_handled_by_fkey(id, email, display_name, role),
  status_updated_by_admin:admin_users!orders_status_updated_by_fkey(id, email, display_name, role)
`;

const ORDER_SELECT_BASE = "*, order_items(*)";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export interface PublicOrderSummary {
  order_number: string;
  total: number;
}

function isAdminJoinError(message: string): boolean {
  return (
    message.includes("relationship") ||
    message.includes("closed_by") ||
    message.includes("handled_by") ||
    message.includes("status_updated_by")
  );
}

async function runOrderQuery<T>(
  buildQuery: (
    select: string,
  ) => PromiseLike<{ data: T; error: { message: string } | null }>,
): Promise<{ data: T; error: { message: string } | null }> {
  let result = await buildQuery(ORDER_SELECT);
  if (result.error && isAdminJoinError(result.error.message)) {
    result = await buildQuery(ORDER_SELECT_BASE);
  }
  return result;
}

export async function getOrders(): Promise<Order[]> {
  await requireAdmin();
  const supabase = createAdminClient();

  const { data, error } = await runOrderQuery((select) =>
    supabase
      .from("orders")
      .select(select)
      .order("created_at", { ascending: false }),
  );

  if (error) {
    console.error("getOrders error:", error.message);
    return [];
  }

  return (data ?? []) as unknown as Order[];
}

export async function getOrderById(id: string): Promise<Order | null> {
  await requireAdmin();
  const supabase = createAdminClient();

  const { data, error } = await runOrderQuery((select) =>
    supabase.from("orders").select(select).eq("id", id).maybeSingle(),
  );

  if (error) {
    console.error("getOrderById error:", error.message);
    return null;
  }

  return data as Order | null;
}

export async function getPublicOrderSummary(
  orderNumber: string,
  accessToken: string,
): Promise<PublicOrderSummary | null> {
  const normalizedNumber = orderNumber.trim();
  const normalizedToken = accessToken.trim();

  if (
    !normalizedNumber ||
    !normalizedToken ||
    normalizedNumber.length > 64 ||
    !UUID_RE.test(normalizedToken)
  ) {
    return null;
  }

  const admin = createAdminClient();

  const { data, error } = await admin
    .from("orders")
    .select("order_number, total, access_token")
    .eq("order_number", normalizedNumber)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  if (String(data.access_token) !== normalizedToken) {
    return null;
  }

  return {
    order_number: data.order_number,
    total: Number(data.total),
  };
}
