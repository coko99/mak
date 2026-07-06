import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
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
      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-foreground">Kontakt</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Javite nam se za savet pri izboru nameštaja, dostupnost proizvoda ili
          status porudžbine.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-border/70 bg-card p-6">
            <h2 className="font-semibold text-primary">Telefon</h2>
            <a
              href={COMPANY.phoneHref}
              className="mt-2 block text-lg hover:underline"
            >
              {COMPANY.phone}
            </a>
          </div>
          <div className="rounded-2xl border border-border/70 bg-card p-6">
            <h2 className="font-semibold text-primary">Email</h2>
            <a
              href={`mailto:${COMPANY.email}`}
              className="mt-2 block text-lg hover:underline"
            >
              {COMPANY.email}
            </a>
          </div>
          <div className="rounded-2xl border border-border/70 bg-card p-6 sm:col-span-2">
            <h2 className="font-semibold text-primary">Podaci firme</h2>
            <dl className="mt-3 space-y-1 text-muted-foreground">
              <div>{COMPANY.legalName}</div>
              <div>PIB: {COMPANY.pib}</div>
              <div>Matični broj: {COMPANY.mb}</div>
              <div>{COMPANY.city}</div>
            </dl>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <a href={COMPANY.phoneHref}>Pozovite nas</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={`mailto:${COMPANY.email}`}>Pošaljite email</a>
          </Button>
        </div>
      </main>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
