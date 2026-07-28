import { ProductCard } from "@/components/ProductCard";
import Link from "next/link";
import type { Product } from "@/types";

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
}

export function ProductGrid({
  products,
  emptyMessage = "Trenutno nema proizvoda u ovoj kategoriji.",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p className="text-[#5c5348]">{emptyMessage}</p>
        <Link href="/proizvodi" className="btn-gold-dark mt-6">
          Pogledaj celu ponudu
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
