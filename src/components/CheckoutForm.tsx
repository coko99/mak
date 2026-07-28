"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { useCart } from "@/components/CartProvider";
import { Alert, AlertDescription } from "@/components/ui/alert";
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
import { cn } from "@/lib/utils";

const initialState: CreateOrderState = {};

const selectClassName =
  "flex h-10 w-full border border-[#E6D8C5] bg-[#F7F3EA] px-3 py-2 text-sm outline-none focus:border-[#D6B25E]/60 focus:ring-1 focus:ring-[#D6B25E]/20";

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
      <p className="text-sm text-[#5c5348]">Učitavanje korpe...</p>
    );
  }

  return (
    <form action={formAction} className="premium-form-panel space-y-6">
      <input type="hidden" name="cart" value={JSON.stringify(items)} />

      {state.error ? (
        <Alert variant="destructive">
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      ) : null}

      <div className="premium-notice">{CHECKOUT_NOTICE}</div>

      <div>
        <p className="text-gold-label">Podaci kupca</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="customerName">Ime i prezime *</Label>
            <Input
              id="customerName"
              name="customerName"
              required
              className="premium-input rounded-none"
            />
            {state.fieldErrors?.customerName ? (
              <p className="text-sm text-destructive">
                {state.fieldErrors.customerName[0]}
              </p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="customerPhone">Telefon *</Label>
            <Input
              id="customerPhone"
              name="customerPhone"
              required
              className="premium-input rounded-none"
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="customerEmail">Email *</Label>
            <Input
              id="customerEmail"
              name="customerEmail"
              type="email"
              required
              className="premium-input rounded-none"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="customerCity">Grad *</Label>
            <Input
              id="customerCity"
              name="customerCity"
              required
              className="premium-input rounded-none"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="customerAddress">Adresa *</Label>
            <Input
              id="customerAddress"
              name="customerAddress"
              required
              className="premium-input rounded-none"
            />
          </div>
        </div>
      </div>

      <div>
        <p className="text-gold-label">Dostava i plaćanje</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="deliveryMethod">Način dostave *</Label>
            <select
              id="deliveryMethod"
              name="deliveryMethod"
              defaultValue="pickup"
              required
              className={selectClassName}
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
              className={selectClassName}
            >
              {PAYMENT_METHODS.map((method) => (
                <option key={method.value} value={method.value}>
                  {method.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="note">Napomena</Label>
        <Textarea
          id="note"
          name="note"
          rows={4}
          className="premium-input rounded-none"
        />
      </div>

      <div className="premium-panel !bg-[#F7F3EA]">
        <div className="flex items-center justify-between">
          <span className="font-heading text-lg font-medium text-[#111111]">
            Ukupno za plaćanje
          </span>
          <span className="catalog-product-price-sale text-2xl font-semibold">
            {formatPrice(subtotal)}
          </span>
        </div>
      </div>

      <button
        type="submit"
        className={cn("btn-gold-primary w-full justify-center")}
        disabled={pending}
      >
        {pending ? "Slanje porudžbine..." : "Pošalji porudžbinu"}
      </button>
    </form>
  );
}
