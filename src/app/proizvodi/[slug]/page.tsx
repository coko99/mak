import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AddToCartButton } from "@/components/AddToCartButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Badge } from "@/components/ui/badge";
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

  return (
    <CartProvider>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 text-sm text-muted-foreground">
          <Link href="/proizvodi" className="hover:text-primary">
            Proizvodi
          </Link>
          {product.category ? (
            <>
              {" / "}
              <Link
                href={`/kategorije/${product.category.slug}`}
                className="hover:text-primary"
              >
                {product.category.name}
              </Link>
            </>
          ) : null}
          {" / "}
          <span>{product.name}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              {gallery[0] ? (
                <Image
                  src={gallery[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ) : (
                <div className="flex size-full items-center justify-center text-muted-foreground">
                  Nema slike
                </div>
              )}
            </div>
            {gallery.length > 1 ? (
              <div className="grid grid-cols-4 gap-3">
                {gallery.slice(1).map((image) => (
                  <div
                    key={image}
                    className="relative aspect-square overflow-hidden rounded-xl bg-muted"
                  >
                    <Image
                      src={image}
                      alt={product.name}
                      fill
                      className="object-cover"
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
                <Badge className="bg-destructive text-destructive-foreground">
                  Akcija
                </Badge>
              ) : null}
              {product.is_featured ? <Badge variant="secondary">Istaknuto</Badge> : null}
            </div>
            <h1 className="mt-4 text-4xl font-bold text-foreground">
              {product.name}
            </h1>
            {product.short_description ? (
              <p className="mt-4 text-lg text-muted-foreground">
                {product.short_description}
              </p>
            ) : null}

            <div className="mt-6 flex items-center gap-3">
              <span className="text-3xl font-bold text-primary">
                {formatPrice(Number(product.price))}
              </span>
              {product.is_on_sale && product.old_price ? (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(Number(product.old_price))}
                </span>
              ) : null}
            </div>

            <dl className="mt-8 grid gap-3 text-sm">
              <div className="flex justify-between border-b border-border/60 py-2">
                <dt className="text-muted-foreground">Dimenzije</dt>
                <dd>{product.dimensions ?? MISSING_INFO}</dd>
              </div>
              <div className="flex justify-between border-b border-border/60 py-2">
                <dt className="text-muted-foreground">Boja</dt>
                <dd>{product.color ?? MISSING_INFO}</dd>
              </div>
              <div className="flex justify-between border-b border-border/60 py-2">
                <dt className="text-muted-foreground">Materijal</dt>
                <dd>{product.material ?? MISSING_INFO}</dd>
              </div>
              <div className="flex justify-between border-b border-border/60 py-2">
                <dt className="text-muted-foreground">Dostupnost</dt>
                <dd>{product.availability ?? MISSING_INFO}</dd>
              </div>
            </dl>

            <div className="mt-8">
              <AddToCartButton product={product} className="w-full sm:w-auto" />
            </div>

            {product.description ? (
              <div className="mt-10 space-y-3">
                <h2 className="text-xl font-semibold text-foreground">
                  Opis proizvoda
                </h2>
                <p className="whitespace-pre-line leading-7 text-muted-foreground">
                  {product.description}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </main>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
