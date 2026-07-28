import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContent } from "@/components/layout/PageHero";
import { PageHero } from "@/components/layout/PageHero";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Kontakt | MAK Nameštaj",
  description: `Kontaktirajte ${COMPANY.brand} — telefon, email i podaci firme.`,
};

export default function ContactPage() {
  return (
    <CartProvider>
      <Header />
      <PageHero
        label="Javite nam se"
        title="Kontakt"
        description="Tu smo za savet pri izboru nameštaja, proveru dostupnosti proizvoda ili status vaše porudžbine."
        breadcrumbs={[
          { label: "Početna", href: "/" },
          { label: "Kontakt" },
        ]}
      />
      <PageContent narrow>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="premium-info-card">
            <div className="premium-feature-icon mb-5">
              <Phone className="size-5 text-[#D6B25E]" strokeWidth={1.5} />
            </div>
            <h2 className="font-heading text-lg font-medium text-[#111111]">
              Telefon
            </h2>
            <a
              href={COMPANY.phoneHref}
              className="mt-3 block text-xl text-[#111111] transition hover:text-[#D6B25E]"
            >
              {COMPANY.phone}
            </a>
            <p className="mt-2 text-sm text-[#5c5348]">
              Pozovite nas radnim danima za brzu informaciju.
            </p>
          </div>

          <div className="premium-info-card">
            <div className="premium-feature-icon mb-5">
              <Mail className="size-5 text-[#D6B25E]" strokeWidth={1.5} />
            </div>
            <h2 className="font-heading text-lg font-medium text-[#111111]">
              Email
            </h2>
            <a
              href={`mailto:${COMPANY.email}`}
              className="mt-3 block text-lg text-[#111111] transition hover:text-[#D6B25E] break-all"
            >
              {COMPANY.email}
            </a>
            <p className="mt-2 text-sm text-[#5c5348]">
              Pišite nam za detaljna pitanja i ponude.
            </p>
          </div>

          <div className="premium-info-card sm:col-span-2">
            <p className="text-gold-label">Podaci firme</p>
            <h2 className="mt-3 font-heading text-xl font-medium text-[#111111]">
              {COMPANY.legalName}
            </h2>
            <dl className="mt-4 grid gap-2 text-sm text-[#5c5348] sm:grid-cols-2">
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.14em] uppercase">
                  PIB
                </dt>
                <dd className="mt-1 text-[#111111]">{COMPANY.pib}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.14em] uppercase">
                  Matični broj
                </dt>
                <dd className="mt-1 text-[#111111]">{COMPANY.mb}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={COMPANY.phoneHref} className="btn-gold-primary">
            <Phone className="size-4" />
            Pozovite nas
          </a>
          <a href={`mailto:${COMPANY.email}`} className="btn-gold-dark">
            <Mail className="size-4" />
            Pošaljite email
          </a>
        </div>
      </PageContent>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
