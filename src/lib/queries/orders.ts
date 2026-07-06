import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import type { Order } from "@/types";

export async function getOrders(): Promise<Order[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getOrders error:", error.message);
    return [];
  }

  return (data ?? []) as Order[];
}

export async function getOrderById(id: string): Promise<Order | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getOrderById error:", error.message);
    return null;
  }

  return data as Order | null;
}

export async function getOrderByNumber(
  orderNumber: string,
): Promise<Order | null> {
  const admin = createAdminClient();

  const { data, error } = await admin
    .from("orders")
    .select("*, order_items(*)")
    .eq("order_number", orderNumber)
    .maybeSingle();

  if (error) {
    console.error("getOrderByNumber error:", error.message);
    return null;
  }

  return data as Order | null;
}
