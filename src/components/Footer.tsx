import Link from "next/link";

import { COMPANY, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border/70 bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <h3 className="text-lg font-semibold text-primary">{COMPANY.brand}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {COMPANY.legalName}
          </p>
          <dl className="mt-4 space-y-1 text-sm text-muted-foreground">
            <div>PIB: {COMPANY.pib}</div>
            <div>Matični broj: {COMPANY.mb}</div>
            <div>
              Telefon:{" "}
              <a href={COMPANY.phoneHref} className="text-primary hover:underline">
                {COMPANY.phone}
              </a>
            </div>
            <div>
              Email:{" "}
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-primary hover:underline"
              >
                {COMPANY.email}
              </a>
            </div>
          </dl>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">
            Navigacija
          </h4>
          <nav className="mt-4 flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">
            Kupovina
          </h4>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Poručivanje je jednostavno — dodajte proizvode u korpu, popunite
            podatke i pošaljite porudžbinu. Kontaktiraćemo vas radi potvrde
            dostupnosti i dogovora.
          </p>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {COMPANY.legalName}. Sva prava zadržana.
      </div>
    </footer>
  );
}
