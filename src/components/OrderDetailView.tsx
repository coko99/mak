"use client";

import { useTransition } from "react";

import { OrderStatusBadge } from "@/components/OrderStatusBadge";
import { Button } from "@/components/ui/button";
import { updateOrderStatus } from "@/lib/actions/update-order-status";
import { getAdminDisplayName } from "@/lib/admin-display";
import { ORDER_STATUS_OPTIONS } from "@/lib/constants";
import {
  formatPrice,
  getDeliveryLabel,
  getPaymentLabel,
} from "@/lib/utils";
import type { Order, OrderStatus } from "@/types";

export function OrderStatusForm({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: OrderStatus;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <form
      action={(formData) => {
        const status = formData.get("status") as OrderStatus;
        startTransition(async () => {
          await updateOrderStatus(orderId, status);
        });
      }}
      className="admin-card admin-card-padded flex flex-wrap items-end gap-3"
    >
      <div>
        <label htmlFor="status" className="text-sm font-medium">
          Status porudžbine
        </label>
        <select
          id="status"
          name="status"
          defaultValue={currentStatus}
          className="mt-1 flex h-10 w-full min-w-48 rounded-md border px-3 py-2 text-sm"
        >
          {ORDER_STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Čuvanje..." : "Sačuvaj status"}
      </Button>
    </form>
  );
}

export function OrderDetailView({ order }: { order: Order }) {
  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">{order.order_number}</h1>
          <p className="admin-page-description">
            {new Date(order.created_at).toLocaleString("sr-RS")}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <OrderStatusForm orderId={order.id} currentStatus={order.status} />

      <section className="admin-card admin-card-padded">
        <h2 className="text-lg font-semibold">Obrada porudžbine</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Obradio</dt>
            <dd className="mt-1 font-medium">
              {order.handled_by_admin
                ? getAdminDisplayName(order.handled_by_admin)
                : "—"}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Zatvorio</dt>
            <dd className="mt-1 font-medium">
              {order.closed_by_admin
                ? getAdminDisplayName(order.closed_by_admin)
                : "—"}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Vreme zatvaranja</dt>
            <dd className="mt-1 font-medium">
              {order.closed_at
                ? new Date(order.closed_at).toLocaleString("sr-RS")
                : "—"}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Poslednja izmena statusa</dt>
            <dd className="mt-1 font-medium">
              {order.status_updated_by_admin
                ? getAdminDisplayName(order.status_updated_by_admin)
                : "—"}
            </dd>
          </div>
        </dl>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="admin-card admin-card-padded">
          <h2 className="text-lg font-semibold">Podaci kupca</h2>
          <dl className="mt-4 space-y-2 text-sm text-muted-foreground">
            <div className="text-foreground">{order.customer_name}</div>
            <div>{order.customer_phone}</div>
            <div>{order.customer_email}</div>
            <div>
              {order.customer_city}, {order.customer_address}
            </div>
            <div>Dostava: {getDeliveryLabel(order.delivery_method)}</div>
            <div>Plaćanje: {getPaymentLabel(order.payment_method)}</div>
            {order.note ? <div>Napomena: {order.note}</div> : null}
          </dl>
        </section>

        <section className="admin-card admin-card-padded">
          <h2 className="text-lg font-semibold">Stavke</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {order.order_items?.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between border-b border-[rgba(248,245,239,0.08)] pb-2"
              >
                <span>
                  {item.product_name} × {item.quantity}
                </span>
                <span className="text-[#F3DFA2]">
                  {formatPrice(Number(item.line_total))}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Međuzbir</span>
              <span>{formatPrice(Number(order.subtotal))}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Dostava</span>
              <span>{formatPrice(Number(order.delivery_price))}</span>
            </div>
            <div className="flex justify-between text-base font-bold">
              <span>Ukupno</span>
              <span className="text-[#F3DFA2]">
                {formatPrice(Number(order.total))}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
