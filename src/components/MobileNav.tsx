"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";

import { BrandMark } from "@/components/BrandMark";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { COMPANY, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const PRODUCT_LINKS = [
  { href: "/proizvodi", label: "Svi proizvodi" },
  { href: "/kategorije/garniture", label: "Garniture" },
  { href: "/kategorije/fotelje", label: "Fotelje" },
  { href: "/kategorije/stolovi", label: "Stolovi" },
  { href: "/kategorije/stolice", label: "Stolice" },
  { href: "/akcije", label: "Akcije" },
];

export function MobileNav({
  overlay = false,
}: {
  overlay?: boolean;
}) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href === "/proizvodi") {
      return (
        pathname.startsWith("/proizvodi") ||
        pathname.startsWith("/kategorije")
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "lg:hidden",
            overlay && "text-white hover:bg-white/10 hover:text-white",
          )}
        >
          <Menu className="size-5" />
          <span className="sr-only">Meni</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-sm border-l border-border p-0">
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="sr-only">Navigacija</SheetTitle>
          <BrandMark linked={false} />
        </SheetHeader>

        <nav className="flex flex-col px-2 py-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-4 py-3 text-sm font-medium transition hover:bg-secondary",
                isActive(link.href)
                  ? "bg-secondary text-foreground"
                  : "text-foreground/80",
              )}
            >
              {link.label}
            </Link>
          ))}

          <div className="my-3 border-t border-border" />

          <p className="px-4 py-1 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
            Kategorije
          </p>
          {PRODUCT_LINKS.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-4 py-2.5 text-sm text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}

          <div className="mt-6 px-4">
            <Link
              href="/proizvodi"
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-5 py-3 text-xs font-semibold tracking-wide text-accent-foreground uppercase"
            >
              Pogledaj ponudu
              <ArrowRight className="size-3.5" />
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="mt-4 block text-center text-sm font-medium text-muted-foreground"
            >
              {COMPANY.phone}
            </a>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
