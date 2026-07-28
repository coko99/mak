import Link from "next/link";
import { ArrowRight, BarChart3 } from "lucide-react";

import { getDashboardStatsSnapshot } from "@/components/admin/AdminStatistics";
import { AdminActivityFeed } from "@/components/admin/AdminActivityFeed";
import { OrderStatusBadge } from "@/components/OrderStatusBadge";
import { formatPercentChange, formatStatPrice, percentChange } from "@/lib/admin/stats";
import { getOrders } from "@/lib/queries/orders";
import { getProducts } from "@/lib/queries/products";
import { formatPrice } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const [orders, products, snapshot] = await Promise.all([
    getOrders(),
    getProducts({ includeInactive: true }),
    getDashboardStatsSnapshot(),
  ]);

  const newOrders = orders.filter((order) => order.status === "new");
  const revenueChange = percentChange(
    snapshot.revenue,
    snapshot.previousRevenue,
  );
  const ordersChange = percentChange(
    snapshot.orderCount,
    snapshot.previousOrderCount,
  );

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Pregled</h1>
          <p className="admin-page-description">
            Brzi pregled poslovanja i poslednjih porudžbina.
          </p>
        </div>
        <Link href="/admin/statistika" className="admin-stats-link-btn inline-flex">
          <BarChart3 className="size-4" />
          Puna statistika
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="admin-stats-preview-grid">
        <article className="admin-stats-preview-card">
          <p className="admin-stats-preview-label">Prihod ovog meseca</p>
          <p className="admin-stats-preview-value">{formatStatPrice(snapshot.revenue)}</p>
          <p className="admin-stats-preview-meta">
            {formatPercentChange(revenueChange)} u odnosu na prošli mesec
          </p>
        </article>
        <article className="admin-stats-preview-card">
          <p className="admin-stats-preview-label">Porudžbine ovog meseca</p>
          <p className="admin-stats-preview-value">{snapshot.orderCount}</p>
          <p className="admin-stats-preview-meta">
            {formatPercentChange(ordersChange)} u odnosu na prošli mesec
          </p>
        </article>
        <article className="admin-stats-preview-card">
          <p className="admin-stats-preview-label">Najtraženiji proizvod</p>
          <p className="admin-stats-preview-value admin-stats-preview-value-sm">
            {snapshot.topProductName}
          </p>
          <p className="admin-stats-preview-meta">
            {snapshot.topProductQuantity} kom ovog meseca
          </p>
        </article>
        <article className="admin-stats-preview-card">
          <p className="admin-stats-preview-label">Nove porudžbine</p>
          <p className="admin-stats-preview-value">{newOrders.length}</p>
          <p className="admin-stats-preview-meta">
            {products.length} proizvoda u katalogu
          </p>
        </article>
      </div>

      <section>
        <div className="admin-page-header">
          <h2 className="text-xl font-semibold">Poslednje porudžbine</h2>
          <Link href="/admin/porudzbine" className="admin-table-link text-sm">
            Sve porudžbine
          </Link>
        </div>
        <div className="admin-list mt-4">
          {orders.slice(0, 5).map((order) => (
            <Link
              key={order.id}
              href={`/admin/porudzbine/${order.id}`}
              className="admin-list-item"
            >
              <div>
                <p className="font-medium">{order.order_number}</p>
                <p className="text-sm text-muted-foreground">
                  {order.customer_name}
                </p>
              </div>
              <div className="text-right">
                <OrderStatusBadge status={order.status} />
                <p className="mt-2 text-sm font-semibold text-[#F3DFA2]">
                  {formatPrice(Number(order.total))}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <AdminActivityFeed />
    </div>
  );
}
