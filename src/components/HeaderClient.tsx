"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { BrandMark } from "@/components/BrandMark";
import { CartDrawer } from "@/components/CartDrawer";
import { CartButton } from "@/components/CartButton";
import { MobileNav } from "@/components/MobileNav";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const PRODUCT_LINKS = [
  { href: "/proizvodi", label: "Svi proizvodi" },
  { href: "/kategorije/garniture", label: "Garniture" },
  { href: "/kategorije/fotelje", label: "Fotelje" },
  { href: "/kategorije/stolovi", label: "Stolovi" },
  { href: "/kategorije/stolice", label: "Stolice" },
  { href: "/akcije", label: "Akcije" },
];

function isNavActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/proizvodi") {
    return (
      pathname.startsWith("/proizvodi") ||
      pathname.startsWith("/kategorije")
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({
  href,
  active,
  overlay,
  children,
  className,
}: {
  href: string;
  active: boolean;
  overlay: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      data-nav-active={active ? "true" : undefined}
      className={cn(
        "relative py-1 text-sm font-medium transition-colors duration-200",
        overlay
          ? active
            ? "text-[#F8F5EF]"
            : "text-[#F8F5EF]/60 hover:text-[#F3DFA2]"
          : active
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function HeaderClient({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  const updateIndicator = useCallback(() => {
    const header = headerRef.current;
    const active = header?.querySelector<HTMLAnchorElement>(
      '[data-nav-active="true"]',
    );

    if (!header || !active) {
      setIndicator((prev) => ({ ...prev, visible: false }));
      return;
    }

    const headerRect = header.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();

    setIndicator({
      left: activeRect.left - headerRect.left,
      width: activeRect.width,
      visible: true,
    });
  }, []);

  useLayoutEffect(() => {
    updateIndicator();
  }, [pathname, updateIndicator]);

  useEffect(() => {
    if (!overlay) return;

    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  useEffect(() => {
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  const isTransparent = overlay && !scrolled;

  return (
    <header
      ref={headerRef}
      className={cn(
        "relative top-0 z-50 w-full transition-all duration-300",
        overlay ? "fixed" : "sticky",
        isTransparent
          ? "border-b border-[#D6B25E]/10 bg-[#080808]/40 backdrop-blur-md"
          : "border-b border-[#E6D8C5]/60 bg-[#F7F3EA]/95 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-[#F7F3EA]/90",
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8">
        <BrandMark onDark={isTransparent} />

        <nav className="relative hidden flex-1 items-center justify-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isNavActive(pathname, link.href);

            if (link.href === "/proizvodi") {
              return (
                <div key={link.href} className="group relative px-3">
                  <NavLink
                    href={link.href}
                    overlay={isTransparent}
                    active={active}
                    className="inline-flex items-center gap-1"
                  >
                    {link.label}
                    <ChevronDown className="size-3.5 opacity-60 transition group-hover:rotate-180" />
                  </NavLink>
                  <div className="invisible absolute left-1/2 top-full z-50 min-w-52 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                    <div className="overflow-hidden rounded-lg border border-border bg-card py-1.5 shadow-xl">
                      {PRODUCT_LINKS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-4 py-2.5 text-sm text-foreground/80 transition hover:bg-secondary hover:text-foreground"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div key={link.href} className="px-3">
                <NavLink
                  href={link.href}
                  overlay={isTransparent}
                  active={active}
                >
                  {link.label}
                </NavLink>
              </div>
            );
          })}

        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3 lg:ml-0">
          <Link href="/proizvodi" className="btn-gold-primary hidden sm:inline-flex">
            Ponuda
            <ArrowRight className="size-3.5" />
          </Link>
          <div
            className={cn(
              "hidden md:block",
              isTransparent &&
                "[&_button]:border-[#D6B25E]/30 [&_button]:bg-[#D6B25E]/5 [&_button]:text-[#F3DFA2] [&_button]:hover:border-[#D6B25E]/50 [&_button]:hover:bg-[#D6B25E]/10",
            )}
          >
            <CartButton />
          </div>
          <MobileNav overlay={isTransparent} />
        </div>
      </div>

      <span
        aria-hidden
        className={cn(
          "nav-indicator-glow pointer-events-none absolute bottom-0 hidden h-px bg-[#D6B25E] transition-all duration-300 ease-out lg:block",
          indicator.visible ? "opacity-100" : "opacity-0",
        )}
        style={{
          left: indicator.left,
          width: indicator.width,
        }}
      />

      <CartDrawer />
    </header>
  );
}
