"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

const AUTO_SCROLL_SPEED = 0.35;

function NeonProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  return (
    <Link
      href={`/proizvodi/${product.slug}`}
      className="neon-border-card group relative block shrink-0 snap-start"
    >
      <span
        className="neon-border-glow"
        aria-hidden
        style={{ animationDelay: `${(index % 8) * 0.45}s` }}
      />
      <span
        className="neon-border-track"
        aria-hidden
        style={{ animationDelay: `${(index % 8) * 0.45}s` }}
      />
      <div className="neon-border-card-inner overflow-hidden">
        <div className="relative aspect-square bg-[#151515]">
          {product.main_image_url ? (
            <Image
              src={product.main_image_url}
              alt={product.name}
              fill
              className="object-contain p-8 transition duration-500 group-hover:scale-[1.03]"
              sizes="280px"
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

interface FeaturedProductsCarouselProps {
  products: Product[];
}

export function FeaturedProductsCarousel({
  products,
}: FeaturedProductsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const loopProducts = [...products, ...products];

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < maxScroll - 8);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || products.length === 0) return;

    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [products, updateScrollState]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || products.length === 0) return;

    let frameId = 0;

    const tick = () => {
      if (!pausedRef.current) {
        el.scrollLeft += AUTO_SCROLL_SPEED;

        const loopWidth = el.scrollWidth / 2;
        if (loopWidth > 0 && el.scrollLeft >= loopWidth) {
          el.scrollLeft -= loopWidth;
        }
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [products]);

  const pauseAutoScroll = () => {
    pausedRef.current = true;
  };

  const resumeAutoScroll = () => {
    pausedRef.current = false;
  };

  const scroll = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;

    pauseAutoScroll();

    const card = el.querySelector<HTMLElement>(".neon-border-card");
    const cardWidth = card?.offsetWidth ?? 280;
    const gap = 24;
    const delta = (cardWidth + gap) * 2 * (direction === "left" ? -1 : 1);

    el.scrollBy({ left: delta, behavior: "smooth" });

    window.setTimeout(() => {
      resumeAutoScroll();
    }, 1200);
  };

  if (products.length === 0) return null;

  return (
    <div
      className="relative mt-14"
      onMouseEnter={pauseAutoScroll}
      onMouseLeave={resumeAutoScroll}
      onFocusCapture={pauseAutoScroll}
      onBlurCapture={resumeAutoScroll}
    >
      <button
        type="button"
        aria-label="Prethodni proizvodi"
        onClick={() => scroll("left")}
        disabled={!canScrollLeft}
        className={cn(
          "carousel-nav-btn absolute top-[42%] -left-3 z-10 hidden -translate-y-1/2 sm:flex lg:-left-5",
          !canScrollLeft && "pointer-events-none opacity-30",
        )}
      >
        <ChevronLeft className="size-5" />
      </button>

      <button
        type="button"
        aria-label="Sledeći proizvodi"
        onClick={() => scroll("right")}
        disabled={!canScrollRight}
        className={cn(
          "carousel-nav-btn absolute top-[42%] -right-3 z-10 hidden -translate-y-1/2 sm:flex lg:-right-5",
          !canScrollRight && "pointer-events-none opacity-30",
        )}
      >
        <ChevronRight className="size-5" />
      </button>

      <div
        ref={trackRef}
        className="featured-carousel-track flex gap-6 overflow-x-auto pb-2 scroll-smooth"
      >
        {loopProducts.map((product, index) => (
          <NeonProductCard
            key={`${product.id}-${index}`}
            product={product}
            index={index}
          />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3 sm:hidden">
        <button
          type="button"
          aria-label="Prethodni proizvodi"
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          className={cn("carousel-nav-btn", !canScrollLeft && "opacity-30")}
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Sledeći proizvodi"
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          className={cn("carousel-nav-btn", !canScrollRight && "opacity-30")}
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
