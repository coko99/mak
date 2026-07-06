"use client";

import { ShoppingBag } from "lucide-react";

import { useCart } from "@/components/CartProvider";
import { Button } from "@/components/ui/button";

export function CartButton() {
  const { itemCount, openCart } = useCart();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={openCart}
      className="relative rounded-none border-foreground/20 text-xs font-semibold tracking-wide uppercase"
    >
      <ShoppingBag className="mr-2 size-4" />
      Korpa
      {itemCount > 0 ? (
        <span className="absolute -right-2 -top-2 flex size-5 items-center justify-center bg-accent text-[10px] font-bold text-accent-foreground">
          {itemCount}
        </span>
      ) : null}
    </Button>
  );
}
