import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Heart, Shield, Users } from "lucide-react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContent } from "@/components/layout/PageHero";
import { PageHero } from "@/components/layout/PageHero";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "O nama | MAK Nameštaj",
  description: `Saznajte više o ${COMPANY.brand} — pouzdan partner za opremanje doma.`,
};

const VALUES = [
  {
    icon: Shield,
    title: "Pouzdanost",
    description:
      "Jasna ponuda, transparentna komunikacija i podrška na svakom koraku — od izbora do isporuke.",
  },
  {
    icon: Heart,
    title: "Pažnja prema detaljima",
    description:
      "Biramo materijale i komade koji spajaju estetiku, udobnost i dugotrajnu upotrebu.",
  },
  {
    icon: Users,
    title: "Blizak odnos sa kupcima",
    description:
      "Slušamo vaše potrebe i pomažemo da pronađete rešenje koje odgovara prostoru i budžetu.",
  },
];

export default function AboutPage() {
  return (
    <CartProvider>
      <Header />
      <PageHero
        label="Naša priča"
        title="O nama"
        description={`${COMPANY.brand} — deo ${COMPANY.legalName} — vaš partner za opremanje doma u Kruševcu i šire.`}
        breadcrumbs={[
          { label: "Početna", href: "/" },
          { label: "O nama" },
        ]}
      />
      <PageContent narrow>
        <div className="space-y-6 text-lg leading-8 text-[#5c5348]">
          <p>
            {COMPANY.brand}, deo {COMPANY.legalName}, bavi se prodajom
            kvalitetnog nameštaja za dom — od garnitura i fotelja do stolova,
            stolica i trpezarijskih setova.
          </p>
          <p>
            Naš pristup je jednostavan i pristupačan: jasna ponuda, pouzdana
            komunikacija i podrška pri izboru nameštaja koji odgovara vašem
            prostoru i budžetu.
          </p>
          <p>
            Na sajtu možete pregledati proizvode, dodati ih u korpu i poslati
            porudžbinu. Nakon toga vas kontaktiramo radi potvrde dostupnosti,
            dostave i konačnog dogovora.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, description }) => (
            <article key={title} className="value-card">
              <div className="premium-feature-icon mb-6">
                <Icon className="size-5 text-[#D6B25E]" strokeWidth={1.5} />
              </div>
              <h2 className="font-heading text-lg font-medium text-[#111111]">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#5c5348]">
                {description}
              </p>
            </article>
          ))}
        </div>

        <div className="premium-panel mt-16 text-center">
          <p className="text-gold-label">Spremni za sledeći korak?</p>
          <h2 className="mt-4 font-heading text-2xl font-medium text-[#111111]">
            Pogledajte našu ponudu
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#5c5348]">
            Pronađite komade koji će vašem domu dati karakter i udobnost.
          </p>
          <Link href="/proizvodi" className="btn-gold-primary mt-8">
            Pogledaj ponudu
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </PageContent>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
