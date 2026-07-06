import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "O nama | MAK Nameštaj",
  description: `Saznajte više o ${COMPANY.brand} — pouzdan partner za opremanje doma u Kruševcu.`,
};

export default function AboutPage() {
  return (
    <CartProvider>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-foreground">O nama</h1>
        <div className="mt-8 space-y-6 text-lg leading-8 text-muted-foreground">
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
      </main>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
