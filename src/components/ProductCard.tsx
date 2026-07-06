import Image from "next/image";
import Link from "next/link";

import { AddToCartButton } from "./AddToCartButton";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { MISSING_INFO } from "@/lib/constants";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/proizvodi/${product.slug}`} className="block">
        <div className="relative aspect-square bg-[#f5f5f5]">
          {product.main_image_url ? (
            <Image
              src={product.main_image_url}
              alt={product.name}
              fill
              className="object-contain p-6 transition duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-sm text-muted-foreground">
              Nema slike
            </div>
          )}
          <div className="absolute left-3 top-3 flex gap-2">
            {product.is_on_sale ? (
              <Badge className="rounded-none bg-primary text-primary-foreground">
                Akcija
              </Badge>
            ) : null}
          </div>
        </div>
      </Link>
      <div className="space-y-2 px-4 py-4">
        {product.category ? (
          <p className="text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
            {product.category.name}
          </p>
        ) : null}
        <Link href={`/proizvodi/${product.slug}`}>
          <h3 className="text-sm font-bold tracking-[0.12em] uppercase transition hover:text-muted-foreground">
            {product.name}
          </h3>
        </Link>
        {product.short_description ? (
          <p className="line-clamp-2 text-xs leading-5 text-muted-foreground">
            {product.short_description}
          </p>
        ) : null}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-sm font-semibold">
            {formatPrice(Number(product.price))}
          </span>
          {product.is_on_sale && product.old_price ? (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(Number(product.old_price))}
            </span>
          ) : null}
        </div>
        <p className="text-xs text-muted-foreground">
          Dostupnost: {product.availability ?? MISSING_INFO}
        </p>
      </div>
      <div className="px-4 pb-4">
        <AddToCartButton product={product} className="w-full rounded-none" />
      </div>
    </article>
  );
}
