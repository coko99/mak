import { Armchair, Diamond, PenLine } from "lucide-react";

import {
  CategoriesSection,
  FeaturedProductsSection,
  PremiumFeaturesSection,
} from "@/components/home/HomeSections";
import { HeroSection } from "@/components/home/HeroSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { COMPANY } from "@/lib/constants";
import { getProducts } from "@/lib/queries/products";

const SHOWCASE_CATEGORIES = [
  {
    title: "Garniture",
    description: "Prostrane garniture za dnevni boravak i porodično uživanje.",
    href: "/kategorije/garniture",
    image: "/images/categories/category-garniture.png",
  },
  {
    title: "Stolice",
    description: "Stolice koje spajaju udobnost, dizajn i praktičnost.",
    href: "/kategorije/stolice",
    image: "/images/categories/category-stolice.png",
  },
  {
    title: "Stolovi",
    description: "Stolovi za trpezariju, dnevni boravak i moderan dom.",
    href: "/kategorije/stolovi",
    image: "/images/categories/category-stolovi.png",
  },
  {
    title: "Fotelje",
    description: "Fotelje za opuštanje i stilski akcent u prostoru.",
    href: "/kategorije/fotelje",
    image: "/images/categories/category-fotelje.png",
  },
];

const FEATURES = [
  {
    icon: Diamond,
    title: "Premium kvalitet",
    description: "Pažljivo birani materijali i proverena izrada.",
  },
  {
    icon: PenLine,
    title: "Bezvremenski dizajn",
    description: "Moderan izgled koji traje i lako se uklapa u dom.",
  },
  {
    icon: Armchair,
    title: "Udobnost bez kompromisa",
    description: "Nameštaj koji izgleda dobro i oseća se još bolje.",
  },
];

export default async function HomePage() {
  const featuredProducts = await getProducts({ featured: true, limit: 4 });
  const showcaseProducts =
    featuredProducts.length > 0
      ? featuredProducts
      : await getProducts({ limit: 4 });

  return (
    <CartProvider>
      <div className="relative bg-[#080808]">
        <Header overlay />
        <HeroSection />
      </div>

      <main className="bg-[#F7F3EA]">
        <CategoriesSection categories={SHOWCASE_CATEGORIES} />

        <PremiumFeaturesSection features={FEATURES} brand={COMPANY.brand} />

        <FeaturedProductsSection products={showcaseProducts} />
      </main>

      <Footer />
      <Toaster />
    </CartProvider>
  );
}
