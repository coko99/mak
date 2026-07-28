import Link from "next/link";

import { OrderStatusBadge } from "@/components/OrderStatusBadge";
import { getAdminDisplayName } from "@/lib/admin-display";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getOrders } from "@/lib/queries/orders";
import { formatPrice, getDeliveryLabel } from "@/lib/utils";

export default async function AdminOrdersPage() {
  const orders = await getOrders();

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Porudžbine</h1>
          <p className="admin-page-description">
            Pregled i upravljanje svim porudžbinama.
          </p>
        </div>
      </div>

      <div className="admin-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Broj</TableHead>
              <TableHead>Kupac</TableHead>
              <TableHead>Dostava</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Zatvorio</TableHead>
              <TableHead className="text-right">Ukupno</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>
                  <Link
                    href={`/admin/porudzbine/${order.id}`}
                    className="admin-table-link"
                  >
                    {order.order_number}
                  </Link>
                </TableCell>
                <TableCell>{order.customer_name}</TableCell>
                <TableCell>{getDeliveryLabel(order.delivery_method)}</TableCell>
                <TableCell>
                  <OrderStatusBadge status={order.status} />
                </TableCell>
                <TableCell>
                  {order.closed_by_admin
                    ? getAdminDisplayName(order.closed_by_admin)
                    : "—"}
                </TableCell>
                <TableCell className="text-right font-semibold text-[#F3DFA2]">
                  {formatPrice(Number(order.total))}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
