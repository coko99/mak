import { notFound } from "next/navigation";

import { OrderDetailView } from "@/components/OrderDetailView";
import { getOrderById } from "@/lib/queries/orders";

interface OrderDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminOrderDetailPage({
  params,
}: OrderDetailPageProps) {
  const { id } = await params;
  const order = await getOrderById(id);
  if (!order) notFound();

  return <OrderDetailView order={order} />;
}
