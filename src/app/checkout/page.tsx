"use client";

import Link from "next/link";

import { CheckoutForm } from "@/components/CheckoutForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContent } from "@/components/layout/PageHero";
import { PageHero } from "@/components/layout/PageHero";
import { useCart } from "@/components/CartProvider";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { formatPrice } from "@/lib/utils";

function CheckoutContent() {
  const { items, subtotal, isReady } = useCart();

  return (
    <>
      <Header />
      <PageHero
        label="Završetak kupovine"
        title="Checkout"
        description="Popunite podatke i pošaljite porudžbinu. Kontaktiraćemo vas za potvrdu dostupnosti i dogovor."
        breadcrumbs={[
          { label: "Početna", href: "/" },
          { label: "Korpa", href: "/korpa" },
          { label: "Checkout" },
        ]}
      />
      <PageContent>
        {!isReady ? (
          <p className="text-[#5c5348]">Učitavanje korpe...</p>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
            <CheckoutForm />
            <aside className="premium-panel h-fit lg:sticky lg:top-24">
              <p className="text-gold-label">Pregled porudžbine</p>
              <h2 className="mt-2 font-heading text-xl font-medium text-[#111111]">
                Vaša korpa
              </h2>
              <ul className="mt-5 space-y-3 border-t border-[#E6D8C5] pt-5 text-sm">
                {items.map((item) => (
                  <li
                    key={item.productId}
                    className="flex items-start justify-between gap-3 text-[#5c5348]"
                  >
                    <span>
                      {item.name}{" "}
                      <span className="text-[#111111]">× {item.quantity}</span>
                    </span>
                    <span className="shrink-0 font-medium text-[#111111]">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center justify-between border-t border-[#E6D8C5] pt-4">
                <span className="font-heading font-medium text-[#111111]">
                  Ukupno
                </span>
                <span className="catalog-product-price-sale text-xl font-semibold">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <Link
                href="/korpa"
                className="mt-5 inline-block text-xs font-semibold tracking-[0.12em] text-gold-metallic uppercase transition hover:opacity-80"
              >
                ← Nazad u korpu
              </Link>
            </aside>
          </div>
        )}
      </PageContent>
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
