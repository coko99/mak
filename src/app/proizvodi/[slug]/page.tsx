import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AddToCartButton } from "@/components/AddToCartButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContent } from "@/components/layout/PageHero";
import { PageHero } from "@/components/layout/PageHero";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { MISSING_INFO } from "@/lib/constants";
import { getProductBySlug } from "@/lib/queries/products";
import { formatPrice } from "@/lib/utils";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Proizvod nije pronađen" };
  return {
    title: `${product.name} | MAK Nameštaj`,
    description: product.short_description ?? product.description ?? undefined,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const gallery = [
    ...(product.main_image_url ? [product.main_image_url] : []),
    ...(product.product_images
      ?.sort((a, b) => a.sort_order - b.sort_order)
      .map((image) => image.image_url) ?? []),
  ];

  const specs = [
    { label: "Dimenzije", value: product.dimensions ?? MISSING_INFO },
    { label: "Boja", value: product.product_color?.name ?? product.color ?? MISSING_INFO },
    { label: "Materijal", value: product.material ?? MISSING_INFO },
    { label: "Dostupnost", value: product.availability ?? MISSING_INFO },
  ];

  return (
    <CartProvider>
      <Header />
      <PageHero
        label={product.category?.name ?? "Proizvod"}
        title={product.name}
        description={product.short_description ?? undefined}
        breadcrumbs={[
          { label: "Početna", href: "/" },
          { label: "Proizvodi", href: "/proizvodi" },
          ...(product.category
            ? [
                {
                  label: product.category.name,
                  href: `/kategorije/${product.category.slug}`,
                },
              ]
            : []),
          { label: product.name },
        ]}
      />
      <PageContent>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden border border-[#E6D8C5] bg-white">
              {gallery[0] ? (
                <Image
                  src={gallery[0]}
                  alt={product.name}
                  fill
                  className="object-contain p-8"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ) : (
                <div className="flex size-full items-center justify-center text-[#5c5348]">
                  Nema slike
                </div>
              )}
            </div>
            {gallery.length > 1 ? (
              <div className="grid grid-cols-4 gap-3">
                {gallery.slice(1).map((image) => (
                  <div
                    key={image}
                    className="relative aspect-square overflow-hidden border border-[#E6D8C5] bg-white"
                  >
                    <Image
                      src={image}
                      alt={product.name}
                      fill
                      className="object-contain p-2"
                      sizes="120px"
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <div className="flex flex-wrap gap-2">
              {product.is_on_sale ? (
                <span className="premium-badge premium-badge-sale">Akcija</span>
              ) : null}
              {product.is_featured ? (
                <span className="premium-badge premium-badge-muted">
                  Istaknuto
                </span>
              ) : null}
            </div>

            <div className="mt-6 flex items-baseline gap-4">
              <span
                className={
                  product.is_on_sale
                    ? "catalog-product-price-sale text-4xl font-semibold"
                    : "catalog-product-price text-4xl font-semibold"
                }
              >
                {formatPrice(Number(product.price))}
              </span>
              {product.is_on_sale && product.old_price ? (
                <span className="text-xl text-[#5c5348]/60 line-through">
                  {formatPrice(Number(product.old_price))}
                </span>
              ) : null}
            </div>

            <div className="spec-table mt-8">
              {specs.map((spec) => (
                <div key={spec.label} className="spec-table-row">
                  <dt className="text-[#5c5348]">{spec.label}</dt>
                  <dd className="font-medium text-[#111111]">{spec.value}</dd>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <AddToCartButton
                product={product}
                variant="primary"
                className="w-full sm:w-auto"
              />
            </div>

            {product.description ? (
              <div className="premium-panel mt-10">
                <h2 className="font-heading text-xl font-medium text-[#111111]">
                  Opis proizvoda
                </h2>
                <p className="mt-4 whitespace-pre-line leading-8 text-[#5c5348]">
                  {product.description}
                </p>
              </div>
            ) : null}

            <Link
              href="/proizvodi"
              className="btn-gold-dark mt-8 inline-flex"
            >
              Nazad na katalog
            </Link>
          </div>
        </div>
      </PageContent>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
