"use client";

import { ShoppingBag } from "lucide-react";

import { useCart } from "@/components/CartProvider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  className?: string;
}

export function AddToCartButton({
  product,
  quantity = 1,
  className,
}: AddToCartButtonProps) {
  const { addItem } = useCart();

  return (
    <Button
      className={cn(className)}
      onClick={() =>
        addItem(
          {
            productId: product.id,
            name: product.name,
            slug: product.slug,
            price: Number(product.price),
            imageUrl: product.main_image_url,
          },
          quantity,
        )
      }
    >
      <ShoppingBag className="mr-2 size-4" />
      Dodaj u korpu
    </Button>
  );
}
