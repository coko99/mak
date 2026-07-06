"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { COMPANY, NAV_LINKS } from "@/lib/constants";

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="size-5" />
          <span className="sr-only">Meni</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-80">
        <SheetHeader>
          <SheetTitle>{COMPANY.brand}</SheetTitle>
        </SheetHeader>
        <nav className="mt-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base font-medium text-foreground/90 hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={COMPANY.phoneHref}
            className="text-base font-medium text-primary"
          >
            {COMPANY.phone}
          </a>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
