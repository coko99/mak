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
import { getCategories } from "@/lib/queries/categories";
import { getProducts } from "@/lib/queries/products";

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
  const [featuredProducts, categories] = await Promise.all([
    getProducts({ featured: true, limit: 20 }),
    getCategories(),
  ]);
  const showcaseProducts =
    featuredProducts.length > 0
      ? featuredProducts
      : await getProducts({ limit: 20 });

  return (
    <CartProvider>
      <div className="relative bg-[#080808]">
        <Header overlay />
        <HeroSection />
      </div>

      <main className="bg-[#F7F3EA]">
        <CategoriesSection categories={categories} />

        <FeaturedProductsSection products={showcaseProducts} />

        <PremiumFeaturesSection features={FEATURES} brand={COMPANY.brand} />
      </main>

      <Footer />
      <Toaster />
    </CartProvider>
  );
}
