import Link from "next/link";

import { OrderStatusBadge } from "@/components/OrderStatusBadge";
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
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Porudžbine</h1>
        <p className="mt-2 text-muted-foreground">
          Pregled i upravljanje svim porudžbinama.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border/70">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Broj</TableHead>
              <TableHead>Kupac</TableHead>
              <TableHead>Dostava</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Ukupno</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>
                  <Link
                    href={`/admin/porudzbine/${order.id}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {order.order_number}
                  </Link>
                </TableCell>
                <TableCell>{order.customer_name}</TableCell>
                <TableCell>
                  {getDeliveryLabel(order.delivery_method)}
                </TableCell>
                <TableCell>
                  <OrderStatusBadge status={order.status} />
                </TableCell>
                <TableCell className="text-right">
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
