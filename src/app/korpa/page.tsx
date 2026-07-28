"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";

import { useCart } from "@/components/CartProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContent } from "@/components/layout/PageHero";
import { PageHero } from "@/components/layout/PageHero";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

function CartContent() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <>
      <Header />
      <PageHero
        label="Kupovina"
        title="Korpa"
        description={
          items.length > 0
            ? `${items.length} ${items.length === 1 ? "proizvod" : "proizvoda"} u korpi`
            : "Vaša korpa je prazna — dodajte proizvode iz kataloga."
        }
        breadcrumbs={[
          { label: "Početna", href: "/" },
          { label: "Korpa" },
        ]}
      />
      <PageContent narrow={items.length === 0}>
        {items.length === 0 ? (
          <div className="empty-state">
            <p className="text-[#5c5348]">Vaša korpa je prazna.</p>
            <Link href="/proizvodi" className="btn-gold-primary mt-6">
              Pogledaj proizvode
              <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="premium-panel flex gap-4 sm:gap-5"
                >
                  <div className="relative size-24 shrink-0 overflow-hidden border border-[#E6D8C5] bg-[#F7F3EA] sm:size-28">
                    {item.imageUrl ? (
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="object-contain p-2"
                        sizes="112px"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <Link
                        href={`/proizvodi/${item.slug}`}
                        className="font-heading text-lg font-medium text-[#111111] transition hover:text-[#D6B25E]"
                      >
                        {item.name}
                      </Link>
                      <p className="catalog-product-price mt-1 text-base font-semibold">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Smanji količinu"
                        className="btn-gold-dark !p-2.5"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                      >
                        <Minus className="size-4" />
                      </button>
                      <span className="min-w-[2rem] text-center font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Povećaj količinu"
                        className="btn-gold-dark !p-2.5"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                      >
                        <Plus className="size-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Ukloni iz korpe"
                        className={cn(
                          "btn-gold-dark !p-2.5",
                          "!border-red-300/40 !text-red-600 hover:!bg-red-50",
                        )}
                        onClick={() => removeItem(item.productId)}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <aside className="premium-panel h-fit lg:sticky lg:top-24">
              <p className="text-gold-label">Pregled</p>
              <h2 className="mt-2 font-heading text-xl font-medium text-[#111111]">
                Ukupno
              </h2>
              <div className="mt-4 flex items-center justify-between border-t border-[#E6D8C5] pt-4">
                <span className="text-[#5c5348]">Za plaćanje</span>
                <span className="catalog-product-price-sale text-2xl font-semibold">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <Link href="/checkout" className="btn-gold-primary mt-6 w-full">
                Nastavi na checkout
                <ArrowRight className="size-4" />
              </Link>
            </aside>
          </div>
        )}
      </PageContent>
      <Footer />
    </>
  );
}

export default function CartPage() {
  return (
    <CartProvider>
      <CartContent />
      <Toaster />
    </CartProvider>
  );
}
