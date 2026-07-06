import Link from "next/link";

import { OrderStatusBadge } from "@/components/OrderStatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getOrders } from "@/lib/queries/orders";
import { getProducts } from "@/lib/queries/products";
import { formatPrice } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const [orders, products] = await Promise.all([
    getOrders(),
    getProducts({ includeInactive: true }),
  ]);

  const newOrders = orders.filter((order) => order.status === "new");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Pregled</h1>
        <p className="mt-2 text-muted-foreground">
          Brzi pregled porudžbina i proizvoda.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Nove porudžbine</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold text-primary">
            {newOrders.length}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Ukupno porudžbina</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">
            {orders.length}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Proizvodi</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">
            {products.length}
          </CardContent>
        </Card>
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Poslednje porudžbine</h2>
          <Link href="/admin/porudzbine" className="text-sm text-primary">
            Sve porudžbine
          </Link>
        </div>
        <div className="space-y-3">
          {orders.slice(0, 5).map((order) => (
            <Link
              key={order.id}
              href={`/admin/porudzbine/${order.id}`}
              className="flex items-center justify-between rounded-xl border border-border/70 bg-card p-4 transition hover:border-primary/30"
            >
              <div>
                <p className="font-medium">{order.order_number}</p>
                <p className="text-sm text-muted-foreground">
                  {order.customer_name}
                </p>
              </div>
              <div className="text-right">
                <OrderStatusBadge status={order.status} />
                <p className="mt-2 text-sm font-semibold">
                  {formatPrice(Number(order.total))}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
