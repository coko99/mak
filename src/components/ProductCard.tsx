import Image from "next/image";
import Link from "next/link";

import { AddToCartButton } from "./AddToCartButton";
import { formatPrice } from "@/lib/utils";
import { MISSING_INFO } from "@/lib/constants";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="catalog-product-card group flex flex-col">
      <Link href={`/proizvodi/${product.slug}`} className="block">
        <div className="relative aspect-square bg-[#F7F3EA]">
          {product.main_image_url ? (
            <Image
              src={product.main_image_url}
              alt={product.name}
              fill
              className="object-contain p-6 transition duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-sm text-[#5c5348]">
              Nema slike
            </div>
          )}
          <div className="absolute left-3 top-3 flex gap-2">
            {product.is_on_sale ? (
              <span className="premium-badge premium-badge-sale">Akcija</span>
            ) : null}
            {product.is_featured ? (
              <span className="premium-badge premium-badge-muted">Istaknuto</span>
            ) : null}
          </div>
        </div>
      </Link>
      <div className="flex flex-1 flex-col space-y-2 px-5 py-5">
        {product.category ? (
          <p className="text-[10px] font-semibold tracking-[0.18em] text-gold-label uppercase">
            {product.category.name}
          </p>
        ) : null}
        <Link href={`/proizvodi/${product.slug}`}>
          <h3 className="font-heading text-base font-medium tracking-wide text-[#111111] transition group-hover:text-[#5c5348]">
            {product.name}
          </h3>
        </Link>
        {product.short_description ? (
          <p className="line-clamp-2 text-xs leading-6 text-[#5c5348]">
            {product.short_description}
          </p>
        ) : null}
        <div className="flex items-center gap-2 pt-1">
          <span
            className={
              product.is_on_sale
                ? "catalog-product-price-sale text-lg font-semibold"
                : "catalog-product-price text-lg font-semibold"
            }
          >
            {formatPrice(Number(product.price))}
          </span>
          {product.is_on_sale && product.old_price ? (
            <span className="text-sm text-[#5c5348]/60 line-through">
              {formatPrice(Number(product.old_price))}
            </span>
          ) : null}
        </div>
        <p className="text-xs text-[#5c5348]/70">
          {product.product_color ? (
            <span className="inline-flex items-center gap-1.5">
              <span
                className="size-2.5 rounded-full border border-[#E6D8C5]"
                style={{ backgroundColor: product.product_color.hex }}
                aria-hidden
              />
              {product.product_color.name}
            </span>
          ) : product.color ? (
            <span>Boja: {product.color}</span>
          ) : null}
          {product.product_color || product.color ? " · " : null}
          Dostupnost: {product.availability ?? MISSING_INFO}
        </p>
      </div>
      <div className="px-5 pb-5">
        <AddToCartButton product={product} className="w-full" />
      </div>
    </article>
  );
}
