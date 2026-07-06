import Link from "next/link";
import { Phone } from "lucide-react";

import { CartDrawer } from "@/components/CartDrawer";
import { CartButton } from "@/components/CartButton";
import { MobileNav } from "@/components/MobileNav";
import { Button } from "@/components/ui/button";
import { COMPANY, NAV_LINKS } from "@/lib/constants";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex flex-col leading-none">
          <span className="text-lg font-semibold tracking-tight text-primary">
            {COMPANY.brand}
          </span>
          <span className="text-xs text-muted-foreground">{COMPANY.city}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <a href={COMPANY.phoneHref}>
              <Phone className="mr-2 size-4" />
              {COMPANY.phone}
            </a>
          </Button>
          <CartButton />
          <MobileNav />
        </div>
      </div>
      <CartDrawer />
    </header>
  );
}
