import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductGrid } from "@/components/ProductGrid";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { getCategoryBySlug } from "@/lib/queries/categories";
import { getProducts } from "@/lib/queries/products";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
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

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const products = await getProducts({ categorySlug: slug });

  return (
    <CartProvider>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-foreground">{category.name}</h1>
        {category.description ? (
          <p className="mt-3 max-w-3xl text-lg text-muted-foreground">
            {category.description}
          </p>
        ) : null}
        <div className="mt-10">
          <ProductGrid products={products} />
        </div>
      </main>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
