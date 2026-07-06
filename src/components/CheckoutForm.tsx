"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { useCart } from "@/components/CartProvider";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CHECKOUT_NOTICE,
  DELIVERY_METHODS,
  PAYMENT_METHODS,
} from "@/lib/constants";
import {
  createOrder,
  type CreateOrderState,
} from "@/lib/actions/create-order";
import { formatPrice } from "@/lib/utils";

const initialState: CreateOrderState = {};

export function CheckoutForm() {
  const { items, subtotal, isReady } = useCart();
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    createOrder,
    initialState,
  );

  useEffect(() => {
    if (!isReady) return;
    if (items.length === 0) {
      router.replace("/korpa");
    }
  }, [items.length, isReady, router]);

  if (!isReady) {
    return (
      <p className="text-sm text-muted-foreground">Učitavanje korpe...</p>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="cart" value={JSON.stringify(items)} />

      {state.error ? (
        <Alert variant="destructive">
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      ) : null}

      <Alert>
        <AlertDescription>{CHECKOUT_NOTICE}</AlertDescription>
      </Alert>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="customerName">Ime i prezime *</Label>
          <Input id="customerName" name="customerName" required />
          {state.fieldErrors?.customerName ? (
            <p className="text-sm text-destructive">
              {state.fieldErrors.customerName[0]}
            </p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="customerPhone">Telefon *</Label>
          <Input id="customerPhone" name="customerPhone" required />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="customerEmail">Email *</Label>
          <Input
            id="customerEmail"
            name="customerEmail"
            type="email"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="customerCity">Grad *</Label>
          <Input id="customerCity" name="customerCity" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="customerAddress">Adresa *</Label>
          <Input id="customerAddress" name="customerAddress" required />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="deliveryMethod">Način dostave *</Label>
          <select
            id="deliveryMethod"
            name="deliveryMethod"
            defaultValue="pickup"
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            {DELIVERY_METHODS.map((method) => (
              <option key={method.value} value={method.value}>
                {method.label}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="paymentMethod">Način plaćanja *</Label>
          <select
            id="paymentMethod"
            name="paymentMethod"
            defaultValue="agreement"
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            {PAYMENT_METHODS.map((method) => (
              <option key={method.value} value={method.value}>
                {method.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="note">Napomena</Label>
        <Textarea id="note" name="note" rows={4} />
      </div>

      <div className="rounded-xl border border-border/70 bg-secondary/30 p-4">
        <div className="flex items-center justify-between text-lg font-semibold">
          <span>Ukupno za plaćanje</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Slanje porudžbine..." : "Pošalji porudžbinu"}
      </Button>
    </form>
  );
}
