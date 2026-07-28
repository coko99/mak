import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContent } from "@/components/layout/PageHero";
import { PageHero } from "@/components/layout/PageHero";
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
      <PageHero
        label="Specijalna ponuda"
        title="Akcije"
        description="Proizvodi sa sniženim cenama — količine su ograničene. Iskoristite priliku za premium nameštaj po povoljnijoj ceni."
        breadcrumbs={[
          { label: "Početna", href: "/" },
          { label: "Akcije" },
        ]}
      />
      <PageContent>
        <ProductGrid
          products={products}
          emptyMessage="Trenutno nema proizvoda na akciji."
        />
      </PageContent>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
