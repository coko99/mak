"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";

import { useCart } from "@/components/CartProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { formatPrice } from "@/lib/utils";

function CartContent() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-foreground">Korpa</h1>
        {items.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-border bg-secondary/30 px-6 py-16 text-center">
            <p className="text-muted-foreground">Vaša korpa je prazna.</p>
            <Button asChild className="mt-6">
              <Link href="/proizvodi">Pogledaj proizvode</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex gap-4 rounded-2xl border border-border/70 bg-card p-4"
                >
                  <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-muted">
                    {item.imageUrl ? (
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <Link
                        href={`/proizvodi/${item.slug}`}
                        className="text-lg font-semibold hover:text-primary"
                      >
                        {item.name}
                      </Link>
                      <p className="text-primary">{formatPrice(item.price)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                      >
                        <Minus className="size-4" />
                      </Button>
                      <span>{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                      >
                        <Plus className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive"
                        onClick={() => removeItem(item.productId)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <aside className="h-fit rounded-2xl border border-border/70 bg-card p-6">
              <h2 className="text-lg font-semibold">Pregled</h2>
              <div className="mt-4 flex items-center justify-between text-lg font-bold">
                <span>Ukupno</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <Button asChild className="mt-6 w-full" size="lg">
                <Link href="/checkout">Nastavi na checkout</Link>
              </Button>
            </aside>
          </div>
        )}
      </main>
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
