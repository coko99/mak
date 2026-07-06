import Image from "next/image";
import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

interface PremiumFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function PremiumFeaturesSection({
  features,
  brand,
}: {
  features: PremiumFeature[];
  brand: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-24 sm:py-32">

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-gold-label">Zašto {brand}</p>
          <h2 className="mt-5 font-heading text-3xl leading-tight font-medium text-[#111111] sm:text-4xl lg:text-[2.75rem]">
            Kada kvalitet postane stil života
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#5c5348]">
            Verujemo da nameštaj nije samo funkcionalan predmet, već deo vašeg
            doma koji svakodnevno oblikuje osećaj, udobnost i identitet
            prostora.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3 lg:gap-10">
          {features.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className="premium-feature-card group relative px-8 py-10"
            >
              <span className="premium-feature-index" aria-hidden>
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="premium-feature-icon mb-8">
                <Icon className="size-5 text-[#D6B25E]" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-xl font-medium tracking-wide text-[#111111]">
                {title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#5c5348]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

interface HomeProductCardProps {
  product: Product;
}

export function HomeProductCard({ product }: HomeProductCardProps) {
  return (
    <Link
      href={`/proizvodi/${product.slug}`}
      className="group block bg-card transition hover:shadow-md"
    >
      <div className="relative aspect-square bg-[#F7F3EA]">
        {product.main_image_url ? (
          <Image
            src={product.main_image_url}
            alt={product.name}
            fill
            className="object-contain p-6 transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-sm text-muted-foreground">
            Nema slike
          </div>
        )}
      </div>
      <div className="space-y-2 px-1 py-4">
        <h3 className="text-sm font-bold tracking-[0.12em] uppercase">
          {product.name}
        </h3>
        {product.short_description ? (
          <p className="line-clamp-2 text-xs leading-5 text-muted-foreground">
            {product.short_description}
          </p>
        ) : null}
        <p className="text-sm font-semibold">{formatPrice(Number(product.price))}</p>
      </div>
    </Link>
  );
}

function FeaturedProductCard({ product }: HomeProductCardProps) {
  return (
    <Link
      href={`/proizvodi/${product.slug}`}
      className="featured-product-card group relative block"
    >
      <div className="featured-product-card-inner overflow-hidden">
        <div className="relative aspect-square bg-[#151515]">
          {product.main_image_url ? (
            <Image
              src={product.main_image_url}
              alt={product.name}
              fill
              className="object-contain p-8 transition duration-500 group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-sm text-[#F8F5EF]/30">
              Nema slike
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
        <div className="space-y-2 px-5 py-5">
          <h3 className="text-sm font-bold tracking-[0.1em] text-[#F8F5EF] uppercase">
            {product.name}
          </h3>
          {product.short_description ? (
            <p className="line-clamp-2 text-xs leading-5 text-[#F8F5EF]/45">
              {product.short_description}
            </p>
          ) : null}
          <p className="featured-product-price text-base font-semibold">
            {formatPrice(Number(product.price))}
          </p>
        </div>
      </div>
    </Link>
  );
}

export function FeaturedProductsSection({ products }: { products: Product[] }) {
  return (
    <section className="relative overflow-hidden bg-[#0E0B08] py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D6B25E]/25 to-transparent"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-32 left-[8%] h-[26rem] w-[26rem] rounded-full bg-[#D6B25E]/8 blur-[120px]" />
        <div className="absolute right-[6%] -bottom-20 h-72 w-72 rounded-full bg-[#F3DFA2]/6 blur-[90px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-gold-label text-[#F3DFA2]">Premium izbor</p>
            <h2 className="mt-4 font-heading text-3xl font-medium text-[#F8F5EF] sm:text-4xl lg:text-[2.75rem]">
              Izdvojeni proizvodi
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#F8F5EF]/45">
              Pažljivo odabrani komadi koji spajaju vrhunski dizajn, kvalitet
              materijala i besprekornu izradu.
            </p>
          </div>
          <Link href="/proizvodi" className="btn-gold-dark">
            Pogledaj sve
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {products.map((product) => (
            <FeaturedProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D6B25E]/25 to-transparent"
        aria-hidden
      />
    </section>
  );
}

export function CategoriesSection({
  categories,
}: {
  categories: {
    title: string;
    description: string;
    href: string;
    image: string;
  }[];
}) {
  return (
    <section className="relative bg-[#F7F3EA] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="text-gold-label">Kolekcije</p>
          <h2 className="mt-4 font-heading text-3xl font-medium text-[#111111] sm:text-4xl">
            Pronađite savršen komad
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <CategoryShowcaseCard key={category.href} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface CategoryShowcaseCardProps {
  title: string;
  description: string;
  href: string;
  image: string;
}

export function CategoryShowcaseCard({
  title,
  description,
  href,
  image,
}: CategoryShowcaseCardProps) {
  return (
    <Link href={href} className="category-card group flex flex-col">
      <div className="relative mb-5 aspect-[4/3] bg-[#F7F3EA]">
        <Image
          src={image}
          alt={title}
          fill
          className="object-contain p-5 transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>
      <div className="flex items-end justify-between gap-3">
        <div>
          <h3 className="font-heading text-base font-medium tracking-wide text-[#111111]">
            {title}
          </h3>
          <p className="mt-2 text-xs leading-6 text-[#5c5348]">
            {description}
          </p>
        </div>
        <ArrowRight className="size-4 shrink-0 text-[#D6B25E]/60 transition group-hover:translate-x-1 group-hover:text-[#D6B25E]" />
      </div>
    </Link>
  );
}
