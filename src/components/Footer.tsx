import Link from "next/link";

import { BrandMark } from "@/components/BrandMark";

import { COMPANY, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-[#151515] text-[#F8F5EF]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D6B25E]/30 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#D6B25E]/5 blur-[80px]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8 lg:py-20">
        <div>
          <BrandMark onDark linked={false} />
          <p className="mt-5 text-sm leading-6 text-[#F8F5EF]/45">
            {COMPANY.legalName}
          </p>
          <dl className="mt-5 space-y-1.5 text-sm text-[#F8F5EF]/45">
            <div>PIB: {COMPANY.pib}</div>
            <div>Matični broj: {COMPANY.mb}</div>
            <div>
              Telefon:{" "}
              <a
                href={COMPANY.phoneHref}
                className="text-[#F3DFA2]/80 transition hover:text-[#F3DFA2]"
              >
                {COMPANY.phone}
              </a>
            </div>
            <div>
              Email:{" "}
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-[#F3DFA2]/80 transition hover:text-[#F3DFA2]"
              >
                {COMPANY.email}
              </a>
            </div>
          </dl>
        </div>

        <div>
          <h4 className="text-gold-label opacity-80">Navigacija</h4>
          <nav className="mt-5 flex flex-col gap-2.5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[#F8F5EF]/50 transition hover:text-[#F3DFA2]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h4 className="text-gold-label opacity-80">Kupovina</h4>
          <p className="mt-5 text-sm leading-7 text-[#F8F5EF]/45">
            Dodajte proizvode u korpu, popunite podatke i pošaljite porudžbinu.
            Kontaktiraćemo vas radi potvrde dostupnosti i dogovora.
          </p>
        </div>
      </div>

      <div className="relative border-t border-[#F8F5EF]/8 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-[#F8F5EF]/30 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}. Sva prava
            zadržana.
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link
              href="/politika-privatnosti"
              className="transition hover:text-[#F3DFA2]"
            >
              Politika privatnosti
            </Link>
            <Link
              href="/politika-privatnosti#kolacici"
              className="transition hover:text-[#F3DFA2]"
            >
              Kolačići
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
