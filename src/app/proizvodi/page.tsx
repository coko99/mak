import type { Metadata } from "next";
import { Suspense } from "react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CategoryGrid } from "@/components/CategoryCard";
import { CategoryFilter } from "@/components/layout/CategoryFilter";
import { PageContent } from "@/components/layout/PageHero";
import { PageHero } from "@/components/layout/PageHero";
import { ProductFilters } from "@/components/ProductFilters";
import { ProductGrid } from "@/components/ProductGrid";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import {
  buildFilterQueryString,
  parsePriceParam,
} from "@/lib/product-filters";
import { getCategories } from "@/lib/queries/categories";
import { getColors } from "@/lib/queries/colors";
import { getProducts } from "@/lib/queries/products";

export const metadata: Metadata = {
  title: "Proizvodi | MAK Nameštaj",
  description: "Pregledajte kompletan katalog nameštaja MAK Nameštaj.",
};

interface ProductsPageProps {
  searchParams: Promise<{
    boja?: string;
    "cena-min"?: string;
    "cena-max"?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const filterQuery = buildFilterQueryString(params);
  const minPrice = parsePriceParam(params["cena-min"]);
  const maxPrice = parsePriceParam(params["cena-max"]);

  const [products, categories, colors] = await Promise.all([
    getProducts({
      colorSlug: params.boja,
      minPrice,
      maxPrice,
    }),
    getCategories(),
    getColors(),
  ]);

  return (
    <CartProvider>
      <Header />
      <PageHero
        label="Katalog"
        title="Proizvodi"
        description="Pronađite nameštaj po kategorijama ili pregledajte celu ponudu — garniture, fotelje, stolovi i više."
      />
      <PageContent>
        <CategoryGrid categories={categories} className="mb-12" />
        <CategoryFilter categories={categories} filterQuery={filterQuery} />
        <div className="mt-8">
          <Suspense fallback={null}>
            <ProductFilters colors={colors} />
          </Suspense>
        </div>
        <div className="mt-10">
          <ProductGrid products={products} />
        </div>
      </PageContent>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
