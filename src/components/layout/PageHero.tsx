import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  label?: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  backgroundImage?: string;
  children?: React.ReactNode;
  className?: string;
}

export function PageHero({
  label,
  title,
  description,
  breadcrumbs,
  backgroundImage,
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-[#080808]",
        className,
      )}
    >
      {backgroundImage ? (
        <>
          <Image
            src={backgroundImage}
            alt=""
            fill
            priority
            className="object-cover scale-105 blur-md"
            sizes="100vw"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[#080808]/72"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808]/85 via-[#080808]/55 to-[#080808]/70"
            aria-hidden
          />
        </>
      ) : (
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -top-20 left-[10%] h-64 w-64 rounded-full bg-[#D6B25E]/8 blur-[100px]" />
          <div className="absolute right-[8%] -bottom-16 h-48 w-48 rounded-full bg-[#F3DFA2]/5 blur-[80px]" />
        </div>
      )}

      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-px bg-gradient-to-r from-transparent via-[#D6B25E]/20 to-transparent"
        aria-hidden
      />

      <div className="relative z-[2] mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1 text-xs tracking-wide text-[#F8F5EF]/40"
          >
            {breadcrumbs.map((item, index) => (
              <span key={item.label} className="inline-flex items-center gap-1">
                {index > 0 ? (
                  <ChevronRight className="size-3 shrink-0 opacity-50" />
                ) : null}
                {item.href ? (
                  <Link
                    href={item.href}
                    className="transition hover:text-[#F3DFA2]"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[#F8F5EF]/70">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        ) : null}

        {label ? (
          <p className="text-gold-label">{label}</p>
        ) : null}
        <h1 className="mt-3 font-heading text-4xl font-medium leading-tight text-[#F8F5EF] sm:text-5xl lg:text-[3.25rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#F8F5EF]/50 sm:text-lg">
            {description}
          </p>
        ) : null}
        {children}
      </div>

      <div
        className="pointer-events-none relative z-[2] h-px bg-gradient-to-r from-transparent via-[#D6B25E]/25 to-transparent"
        aria-hidden
      />
    </section>
  );
}

export function PageContent({
  children,
  className,
  narrow = false,
}: {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <main
      className={cn(
        "bg-[#F7F3EA]",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20",
          narrow ? "max-w-4xl" : "max-w-7xl",
        )}
      >
        {children}
      </div>
    </main>
  );
}
