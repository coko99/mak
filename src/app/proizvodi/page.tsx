import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductGrid } from "@/components/ProductGrid";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { getCategories } from "@/lib/queries/categories";
import { getProducts } from "@/lib/queries/products";

export const metadata: Metadata = {
  title: "Proizvodi | MAK Nameštaj",
  description: "Pregledajte kompletan katalog nameštaja MAK Nameštaj.",
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <CartProvider>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-foreground">Proizvodi</h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Pronađite nameštaj po kategorijama ili pregledajte celu ponudu.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          <Link
            href="/proizvodi"
            className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Sve
          </Link>
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/kategorije/${category.slug}`}
              className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground/80 transition hover:border-primary hover:text-primary"
            >
              {category.name}
            </Link>
          ))}
        </div>

        <ProductGrid products={products} />
      </main>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
