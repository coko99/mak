import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductGrid } from "@/components/ProductGrid";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { getProducts } from "@/lib/queries/products";

export const metadata: Metadata = {
  title: "Akcije | MAK Nameštaj",
  description: "Pogledajte proizvode na akciji u ponudi MAK Nameštaj.",
};

export default async function SalePage() {
  const products = await getProducts({ onSale: true });

  return (
    <CartProvider>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-foreground">Akcije</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Proizvodi sa sniženim cenama — količine su ograničene.
        </p>
        <div className="mt-10">
          <ProductGrid
            products={products}
            emptyMessage="Trenutno nema proizvoda na akciji."
          />
        </div>
      </main>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
