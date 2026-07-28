import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <div className="neon-hero-frame">
      <span className="neon-border-glow neon-hero-neon" aria-hidden />
      <span className="neon-border-track neon-hero-neon" aria-hidden />
      <section className="neon-hero-inner relative aspect-[16/9] min-h-[32rem] max-h-[92vh] w-full overflow-hidden bg-[#080808]">
      {/* Background image — furniture on the right */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          priority
          className="object-cover object-[65%_center] brightness-[0.45] saturate-[0.85]"
          sizes="100vw"
        />
      </div>

      {/* Dark left panel for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/85 via-45% to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/60" />

      {/* Gold light glow — right side */}
      <div
        className="pointer-events-none absolute top-[18%] right-[12%] h-72 w-72 rounded-full bg-[#D6B25E]/20 blur-[100px] sm:h-96 sm:w-96"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[20%] bottom-[15%] h-48 w-48 rounded-full bg-[#F3DFA2]/10 blur-[60px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-[30%] right-[25%] h-px w-32 rotate-[35deg] bg-gradient-to-r from-transparent via-[#D6B25E]/50 to-transparent blur-[1px]"
        aria-hidden
      />

      {/* Content — left side */}
      <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl py-16 lg:max-w-2xl lg:py-20">
          <p className="text-gold-label mb-5">
            MAK Nameštaj
          </p>
          <h1 className="font-heading text-4xl leading-[1.06] font-medium text-[#F8F5EF] sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            Nameštaj koji prostoru daje karakter
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-[#F8F5EF]/65 sm:text-lg">
            Pažljivo birani materijali, besprekoran dizajn i udobnost koja
            traje. Luksuz koji se oseća svakog dana.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/proizvodi" className="btn-gold-primary">
              Pogledaj ponudu
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/o-nama" className="btn-gold-outline">
              Saznajte više
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom edge */}
      <div
        className="absolute inset-x-0 bottom-0 z-[2] h-px bg-gradient-to-r from-transparent via-[#D6B25E]/35 to-transparent"
        aria-hidden
      />
      </section>
    </div>
  );
}
