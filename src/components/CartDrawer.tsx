"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Minus, Plus, Trash2 } from "lucide-react";

import { useCart } from "@/components/CartProvider";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const router = useRouter();
  const {
    items,
    subtotal,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  function goTo(path: string) {
    closeCart();
    router.push(path);
  }

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Vaša korpa</SheetTitle>
        </SheetHeader>

        <div className="flex-1 space-y-4 overflow-y-auto py-4">
          {items.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Korpa je prazna. Pogledajte naše proizvode i dodajte ono što vam
              se dopada.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.productId}
                className="flex gap-3 rounded-xl border border-border/70 p-3"
              >
                <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center text-xs text-muted-foreground">
                      Nema slike
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <button
                    type="button"
                    className="text-left font-medium hover:text-primary"
                    onClick={() => goTo(`/proizvodi/${item.slug}`)}
                  >
                    {item.name}
                  </button>
                  <p className="text-sm font-semibold text-primary">
                    {formatPrice(item.price)}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-8"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                      >
                        <Minus className="size-3" />
                      </Button>
                      <span className="w-6 text-center text-sm">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-8"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                      >
                        <Plus className="size-3" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 text-destructive"
                      onClick={() => removeItem(item.productId)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <SheetFooter className="border-t pt-4">
          <div className="flex w-full items-center justify-between text-base font-semibold">
            <span>Ukupno</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <Button
            className="w-full"
            disabled={items.length === 0}
            onClick={() => goTo("/korpa")}
          >
            Pogledaj korpu
          </Button>
          <Button
            variant="outline"
            className="w-full"
            disabled={items.length === 0}
            onClick={() => goTo("/checkout")}
          >
            Nastavi na checkout
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
