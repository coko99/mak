"use client";

import Link from "next/link";

import { CheckoutForm } from "@/components/CheckoutForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { useCart } from "@/components/CartProvider";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { formatPrice } from "@/lib/utils";

function CheckoutContent() {
  const { items, subtotal, isReady } = useCart();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-foreground">Checkout</h1>
        <p className="mt-3 text-muted-foreground">
          Popunite podatke i pošaljite porudžbinu. Kontaktiraćemo vas za
          potvrdu.
        </p>

        {!isReady ? (
          <p className="mt-10 text-muted-foreground">Učitavanje korpe...</p>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
            <CheckoutForm />
            <aside className="h-fit rounded-2xl border border-border/70 bg-card p-6">
              <h2 className="text-lg font-semibold">Vaša porudžbina</h2>
              <ul className="mt-4 space-y-3 text-sm">
                {items.map((item) => (
                  <li
                    key={item.productId}
                    className="flex items-start justify-between gap-3"
                  >
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-medium">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4 text-lg font-bold">
                <span>Ukupno</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <Link
                href="/korpa"
                className="mt-4 inline-block text-sm text-primary hover:underline"
              >
                Nazad u korpu
              </Link>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default function CheckoutPage() {
  return (
    <CartProvider>
      <CheckoutContent />
      <Toaster />
    </CartProvider>
  );
}
