import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { MISSING_INFO } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

import { AddToCartButton } from "./AddToCartButton";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden border-border/70 bg-card py-0 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/proizvodi/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {product.main_image_url ? (
            <Image
              src={product.main_image_url}
              alt={product.name}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-sm text-muted-foreground">
              Nema slike
            </div>
          )}
          <div className="absolute left-3 top-3 flex gap-2">
            {product.is_on_sale ? (
              <Badge className="bg-destructive text-destructive-foreground">
                Akcija
              </Badge>
            ) : null}
            {product.is_featured ? (
              <Badge variant="secondary">Istaknuto</Badge>
            ) : null}
          </div>
        </div>
      </Link>
      <CardContent className="space-y-2 px-4 pt-4">
        {product.category ? (
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            {product.category.name}
          </p>
        ) : null}
        <Link href={`/proizvodi/${product.slug}`}>
          <h3 className="text-lg font-semibold text-foreground transition hover:text-primary">
            {product.name}
          </h3>
        </Link>
        {product.short_description ? (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {product.short_description}
          </p>
        ) : null}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">
            {formatPrice(product.price)}
          </span>
          {product.is_on_sale && product.old_price ? (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.old_price)}
            </span>
          ) : null}
        </div>
        <p className="text-xs text-muted-foreground">
          Dostupnost: {product.availability ?? MISSING_INFO}
        </p>
      </CardContent>
      <CardFooter className="px-4 pb-4">
        <AddToCartButton product={product} className="w-full" />
      </CardFooter>
    </Card>
  );
}
