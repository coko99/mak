import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";

import { CookieConsent } from "@/components/CookieConsent";
import { SupportChatWidget } from "@/components/SupportChatWidget";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "MAK Nameštaj | Nameštaj za dom",
    template: "%s | MAK Nameštaj",
  },
  description:
    "MAK Nameštaj — garniture, fotelje, stolovi i trpezarijski setovi. Pregledajte katalog i pošaljite porudžbinu online.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sr"
      className={`${montserrat.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        {children}
        <SupportChatWidget />
        <CookieConsent />
      </body>
    </html>
  );
}
