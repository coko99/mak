import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, Sparkles } from "lucide-react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductGrid } from "@/components/ProductGrid";
import { Button } from "@/components/ui/button";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { COMPANY } from "@/lib/constants";
import { getCategories } from "@/lib/queries/categories";
import { getProducts } from "@/lib/queries/products";

export const metadata: Metadata = {
  title: "MAK Nameštaj | Nameštaj za dom u Kruševcu",
  description:
    "MAK Nameštaj — garniture, fotelje, stolovi i trpezarijski setovi. Pregledajte katalog, dodajte u korpu i pošaljite porudžbinu online.",
};

export default async function HomePage() {
  const [featuredProducts, categories, saleProducts] = await Promise.all([
    getProducts({ featured: true, limit: 6 }),
    getCategories(),
    getProducts({ onSale: true, limit: 4 }),
  ]);

  const showcaseProducts =
    featuredProducts.length > 0
      ? featuredProducts
      : await getProducts({ limit: 6 });

  return (
    <CartProvider>
      <Header />
      <main>
        <section className="relative overflow-hidden bg-secondary/50">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                <Sparkles className="size-4" />
                Nameštaj koji stvara dom
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Oprema dom sa stilom i pouzdanošću
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
                {COMPANY.brand} nudi pažljivo odabrane garniture, fotelje,
                stolove i trpezarijske setove. Pregledajte proizvode, dodajte u
                korpu i pošaljite porudžbinu — mi vas kontaktiramo za potvrdu.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/proizvodi">
                    Pogledaj proizvode
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={COMPANY.phoneHref}>
                    <Phone className="mr-2 size-4" />
                    Pozovite nas
                  </a>
                </Button>
              </div>
            </div>
            <div className="rounded-3xl border border-border/70 bg-card p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-primary">
                Zašto MAK Nameštaj?
              </h2>
              <ul className="mt-6 space-y-4 text-muted-foreground">
                <li>Širok izbor nameštaja za dnevni boravak i trpezariju</li>
                <li>Jednostavno online poručivanje bez kartice</li>
                <li>Lično preuzimanje ili dostava po dogovoru</li>
                <li>Direktan kontakt i brza potvrda porudžbine</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Kategorije</h2>
              <p className="mt-2 text-muted-foreground">
                Pronađite nameštaj po vašim potrebama
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/proizvodi">Svi proizvodi</Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/kategorije/${category.slug}`}
                className="rounded-2xl border border-border/70 bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-primary">
                  {category.name}
                </h3>
                {category.description ? (
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {category.description}
                  </p>
                ) : null}
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-secondary/30 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground">
              Istaknuti proizvodi
            </h2>
            <div className="mt-8">
              <ProductGrid
                products={showcaseProducts}
                emptyMessage="Uskoro dodajemo proizvode u katalog. Kontaktirajte nas za trenutnu ponudu."
              />
            </div>
          </div>
        </section>

        {saleProducts.length > 0 ? (
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <h2 className="text-3xl font-bold text-foreground">Akcije</h2>
                <p className="mt-2 text-muted-foreground">
                  Proizvodi sa sniženim cenama
                </p>
              </div>
              <Button asChild variant="outline">
                <Link href="/akcije">Sve akcije</Link>
              </Button>
            </div>
            <ProductGrid products={saleProducts} />
          </section>
        ) : null}
      </main>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
