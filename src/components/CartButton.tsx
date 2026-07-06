"use client";

import { ShoppingBag } from "lucide-react";

import { useCart } from "@/components/CartProvider";
import { Button } from "@/components/ui/button";

export function CartButton() {
  const { itemCount, openCart } = useCart();

  return (
    <Button variant="default" size="sm" onClick={openCart} className="relative">
      <ShoppingBag className="mr-2 size-4" />
      Korpa
      {itemCount > 0 ? (
        <span className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-accent-foreground">
          {itemCount}
        </span>
      ) : null}
    </Button>
  );
}
