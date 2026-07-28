import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getCategoryImageUrl } from "@/lib/category-images";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";

interface CategoryCardProps {
  category: Category;
  className?: string;
}

export function CategoryCard({ category, className }: CategoryCardProps) {
  const href = `/kategorije/${category.slug}`;
  const image = getCategoryImageUrl(category.slug, category.image_url);

  return (
    <Link
      href={href}
      className={cn("category-card group flex flex-col", className)}
    >
      <div className="relative mb-5 aspect-[4/3] overflow-hidden bg-[#F7F3EA]">
        <Image
          src={image}
          alt={category.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>
      <div className="flex items-end justify-between gap-3">
        <div>
          <h3 className="font-heading text-base font-medium tracking-wide text-[#111111]">
            {category.name}
          </h3>
          {category.description ? (
            <p className="mt-2 text-xs leading-6 text-[#5c5348]">
              {category.description}
            </p>
          ) : null}
        </div>
        <ArrowRight className="size-4 shrink-0 text-[#D6B25E]/60 transition group-hover:translate-x-1 group-hover:text-[#D6B25E]" />
      </div>
    </Link>
  );
}

interface CategoryGridProps {
  categories: Category[];
  className?: string;
}

export function CategoryGrid({ categories, className }: CategoryGridProps) {
  return (
    <div
      className={cn(
        "grid gap-8 sm:grid-cols-2 xl:grid-cols-4",
        className,
      )}
    >
      {categories.map((category) => (
        <CategoryCard key={category.id} category={category} />
      ))}
    </div>
  );
}
