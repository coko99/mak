import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CategoryFilter } from "@/components/layout/CategoryFilter";
import { PageContent } from "@/components/layout/PageHero";
import { PageHero } from "@/components/layout/PageHero";
import { ProductFilters } from "@/components/ProductFilters";
import { ProductGrid } from "@/components/ProductGrid";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { getCategoryImageUrl } from "@/lib/category-images";
import {
  buildFilterQueryString,
  parsePriceParam,
} from "@/lib/product-filters";
import { getCategories, getCategoryBySlug } from "@/lib/queries/categories";
import { getColors } from "@/lib/queries/colors";
import { getProducts } from "@/lib/queries/products";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    boja?: string;
    "cena-min"?: string;
    "cena-max"?: string;
  }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Kategorija nije pronađena" };
  return {
    title: `${category.name} | MAK Nameštaj`,
    description: category.description ?? undefined,
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { slug } = await params;
  const filters = await searchParams;
  const filterQuery = buildFilterQueryString(filters);
  const minPrice = parsePriceParam(filters["cena-min"]);
  const maxPrice = parsePriceParam(filters["cena-max"]);

  const [category, categories, colors, products] = await Promise.all([
    getCategoryBySlug(slug),
    getCategories(),
    getColors(),
    getProducts({
      categorySlug: slug,
      colorSlug: filters.boja,
      minPrice,
      maxPrice,
    }),
  ]);

  if (!category) notFound();

  return (
    <CartProvider>
      <Header />
      <PageHero
        label="Kategorija"
        title={category.name}
        description={
          category.description ??
          `Pregledajte ${category.name.toLowerCase()} iz ponude MAK Nameštaj.`
        }
        backgroundImage={getCategoryImageUrl(
          category.slug,
          category.image_url,
        )}
        breadcrumbs={[
          { label: "Početna", href: "/" },
          { label: "Proizvodi", href: "/proizvodi" },
          { label: category.name },
        ]}
      />
      <PageContent>
        <CategoryFilter
          categories={categories}
          activeSlug={slug}
          filterQuery={filterQuery}
        />
        <div className="mt-8">
          <Suspense fallback={null}>
            <ProductFilters
              colors={colors}
              basePath={`/kategorije/${slug}`}
            />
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
