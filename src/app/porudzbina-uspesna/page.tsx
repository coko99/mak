import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { ClearCartOnSuccess } from "@/components/ClearCartOnSuccess";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContent } from "@/components/layout/PageHero";
import { PageHero } from "@/components/layout/PageHero";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { COMPANY } from "@/lib/constants";
import { getPublicOrderSummary } from "@/lib/queries/orders";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Porudžbina uspešna | MAK Nameštaj",
};

interface SuccessPageProps {
  searchParams: Promise<{ order?: string; token?: string }>;
}

export default async function OrderSuccessPage({
  searchParams,
}: SuccessPageProps) {
  const { order: orderNumber, token } = await searchParams;
  const order =
    orderNumber && token
      ? await getPublicOrderSummary(orderNumber, token)
      : null;

  return (
    <CartProvider>
      <ClearCartOnSuccess />
      <Header />
      <PageHero
        label="Hvala vam"
        title="Porudžbina je poslata"
        description="Vaša porudžbina je uspešno primljena. Uskoro vas kontaktiramo."
        breadcrumbs={[
          { label: "Početna", href: "/" },
          { label: "Uspešna porudžbina" },
        ]}
      />
      <PageContent narrow>
        <div className="success-card">
          <div className="success-icon">
            <CheckCircle2 className="size-8" strokeWidth={1.5} />
          </div>
          <h2 className="mt-6 font-heading text-2xl font-medium text-[#111111]">
            Sve je spremno
          </h2>
          {order ? (
            <div className="mt-4 space-y-1 text-[#5c5348]">
              <p>
                Broj porudžbine:{" "}
                <strong className="text-[#111111]">{order.order_number}</strong>
              </p>
              <p>
                Ukupan iznos:{" "}
                <span className="catalog-product-price-sale font-semibold">
                  {formatPrice(Number(order.total))}
                </span>
              </p>
            </div>
          ) : null}
          <p className="mx-auto mt-6 max-w-md leading-7 text-[#5c5348]">
            {COMPANY.brand} će proveriti dostupnost proizvoda i kontaktirati vas
            radi potvrde porudžbine, dostave i konačnog dogovora.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/proizvodi" className="btn-gold-primary">
              Nastavi kupovinu
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/kontakt" className="btn-gold-dark">
              Kontakt
            </Link>
          </div>
        </div>
      </PageContent>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
