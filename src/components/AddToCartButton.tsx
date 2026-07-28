"use client";

import { ShoppingBag } from "lucide-react";

import { useCart } from "@/components/CartProvider";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  className?: string;
  variant?: "primary" | "dark";
}

export function AddToCartButton({
  product,
  quantity = 1,
  className,
  variant = "dark",
}: AddToCartButtonProps) {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      className={cn(
        variant === "primary" ? "btn-gold-primary" : "btn-gold-dark",
        "justify-center",
        className,
      )}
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
      <ShoppingBag className="size-4" />
      Dodaj u korpu
    </button>
  );
}
