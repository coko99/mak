"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";

import { PRICE_FILTER_PRESETS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ProductColor } from "@/types";

interface ProductFiltersProps {
  colors: ProductColor[];
  basePath?: string;
  preserveParams?: Record<string, string>;
}

export function ProductFilters({
  colors,
  basePath = "/proizvodi",
  preserveParams = {},
}: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  const activeColor = searchParams.get("boja") ?? "";
  const activeMin = searchParams.get("cena-min") ?? "";
  const activeMax = searchParams.get("cena-max") ?? "";

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(preserveParams).forEach(([key, value]) => {
        params.set(key, value);
      });

      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === "") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      });

      const query = params.toString();
      startTransition(() => {
        router.push(query ? `${basePath}?${query}` : basePath, {
          scroll: false,
        });
      });
    },
    [basePath, preserveParams, router, searchParams],
  );

  const activePricePreset = PRICE_FILTER_PRESETS.find((preset) => {
    const min = preset.min?.toString() ?? "";
    const max = preset.max?.toString() ?? "";
    return activeMin === min && activeMax === max;
  });

  return (
    <div
      className={cn(
        "premium-panel space-y-6",
        pending && "opacity-70 transition-opacity",
      )}
    >
      <div>
        <p className="text-gold-label">Boja</p>
        {colors.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => updateParams({ boja: null })}
              className={cn(
                "category-pill",
                !activeColor && "category-pill-active",
              )}
            >
              Sve boje
            </button>
            {colors.map((color) => (
              <button
                key={color.id}
                type="button"
                onClick={() =>
                  updateParams({
                    boja: activeColor === color.slug ? null : color.slug,
                  })
                }
                className={cn(
                  "category-pill inline-flex items-center gap-2",
                  activeColor === color.slug && "category-pill-active",
                )}
              >
                <span
                  className="size-3 shrink-0 rounded-full border border-[#E6D8C5]"
                  style={{ backgroundColor: color.hex }}
                  aria-hidden
                />
                {color.name}
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-sm text-[#5c5348]">
            Filter po boji biće dostupan nakon podešavanja boja u admin panelu.
          </p>
        )}
      </div>

      <div>
        <p className="text-gold-label">Cena (RSD)</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {PRICE_FILTER_PRESETS.map((preset) => {
            const isActive = activePricePreset?.label === preset.label;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() =>
                  updateParams({
                    "cena-min":
                      preset.min !== null ? String(preset.min) : null,
                    "cena-max":
                      preset.max !== null ? String(preset.max) : null,
                  })
                }
                className={cn(
                  "category-pill",
                  isActive && "category-pill-active",
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-end gap-3">
          <div className="space-y-1">
            <label
              htmlFor="filter-min-price"
              className="text-xs text-[#5c5348]"
            >
              Od
            </label>
            <input
              id="filter-min-price"
              type="number"
              min={0}
              defaultValue={activeMin}
              key={`min-${activeMin}`}
              placeholder="0"
              className="premium-input h-10 w-28 rounded-none border border-[#E6D8C5] bg-[#F7F3EA] px-3 text-sm"
              onBlur={(e) => {
                const val = e.target.value.trim();
                if (val !== activeMin) {
                  updateParams({ "cena-min": val || null });
                }
              }}
            />
          </div>
          <div className="space-y-1">
            <label
              htmlFor="filter-max-price"
              className="text-xs text-[#5c5348]"
            >
              Do
            </label>
            <input
              id="filter-max-price"
              type="number"
              min={0}
              defaultValue={activeMax}
              key={`max-${activeMax}`}
              placeholder="∞"
              className="premium-input h-10 w-28 rounded-none border border-[#E6D8C5] bg-[#F7F3EA] px-3 text-sm"
              onBlur={(e) => {
                const val = e.target.value.trim();
                if (val !== activeMax) {
                  updateParams({ "cena-max": val || null });
                }
              }}
            />
          </div>
          {(activeColor || activeMin || activeMax) && (
            <button
              type="button"
              onClick={() =>
                updateParams({
                  boja: null,
                  "cena-min": null,
                  "cena-max": null,
                })
              }
              className="btn-gold-dark mb-0.5"
            >
              Resetuj
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
