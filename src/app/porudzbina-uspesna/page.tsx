import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { ClearCartOnSuccess } from "@/components/ClearCartOnSuccess";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { COMPANY } from "@/lib/constants";
import { getOrderByNumber } from "@/lib/queries/orders";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Porudžbina uspešna | MAK Nameštaj",
};

interface SuccessPageProps {
  searchParams: Promise<{ order?: string }>;
}

export default async function OrderSuccessPage({
  searchParams,
}: SuccessPageProps) {
  const { order: orderNumber } = await searchParams;
  const order = orderNumber ? await getOrderByNumber(orderNumber) : null;

  return (
    <CartProvider>
      <ClearCartOnSuccess />
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border/70 bg-card p-8 text-center shadow-sm">
          <CheckCircle2 className="mx-auto size-14 text-primary" />
          <h1 className="mt-4 text-3xl font-bold text-foreground">
            Porudžbina je uspešno poslata
          </h1>
          {order ? (
            <>
              <p className="mt-3 text-muted-foreground">
                Broj porudžbine:{" "}
                <strong className="text-foreground">{order.order_number}</strong>
              </p>
              <p className="mt-2 text-muted-foreground">
                Ukupan iznos: {formatPrice(Number(order.total))}
              </p>
            </>
          ) : null}
          <p className="mt-6 leading-7 text-muted-foreground">
            {COMPANY.brand} će proveriti dostupnost proizvoda i kontaktirati vas
            radi potvrde porudžbine, dostave i konačnog dogovora.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/proizvodi">Nastavi kupovinu</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/kontakt">Kontakt</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
