"use client";

import { useTransition } from "react";

import { OrderStatusBadge } from "@/components/OrderStatusBadge";
import { Button } from "@/components/ui/button";
import { updateOrderStatus } from "@/lib/actions/update-order-status";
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
      className="flex flex-wrap items-end gap-3"
    >
      <div>
        <label htmlFor="status" className="text-sm font-medium">
          Status porudžbine
        </label>
        <select
          id="status"
          name="status"
          defaultValue={currentStatus}
          className="mt-1 flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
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
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{order.order_number}</h1>
          <p className="mt-2 text-muted-foreground">
            {new Date(order.created_at).toLocaleString("sr-RS")}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <OrderStatusForm orderId={order.id} currentStatus={order.status} />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-border/70 bg-card p-6">
          <h2 className="text-lg font-semibold">Podaci kupca</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div>{order.customer_name}</div>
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

        <section className="rounded-xl border border-border/70 bg-card p-6">
          <h2 className="text-lg font-semibold">Stavke</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {order.order_items?.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between border-b border-border/60 pb-2"
              >
                <span>
                  {item.product_name} × {item.quantity}
                </span>
                <span>{formatPrice(Number(item.line_total))}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1 text-sm">
            <div className="flex justify-between">
              <span>Međuzbir</span>
              <span>{formatPrice(Number(order.subtotal))}</span>
            </div>
            <div className="flex justify-between">
              <span>Dostava</span>
              <span>{formatPrice(Number(order.delivery_price))}</span>
            </div>
            <div className="flex justify-between text-base font-bold">
              <span>Ukupno</span>
              <span>{formatPrice(Number(order.total))}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
