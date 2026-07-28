import Link from "next/link";

import { cn } from "@/lib/utils";
import type { Category } from "@/types";

interface CategoryFilterProps {
  categories: Category[];
  activeSlug?: string | null;
  filterQuery?: string;
}

export function CategoryFilter({
  categories,
  activeSlug,
  filterQuery,
}: CategoryFilterProps) {
  const suffix = filterQuery ? `?${filterQuery}` : "";

  return (
    <div className="flex flex-wrap gap-2">
      <Link
        href={`/proizvodi${suffix}`}
        className={cn(
          "category-pill",
          !activeSlug && "category-pill-active",
        )}
      >
        Sve
      </Link>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/kategorije/${category.slug}${suffix}`}
          className={cn(
            "category-pill",
            activeSlug === category.slug && "category-pill-active",
          )}
        >
          {category.name}
        </Link>
      ))}
    </div>
  );
}
