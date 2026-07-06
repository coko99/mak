import Link from "next/link";

import { cn } from "@/lib/utils";

export function BrandMark({
  onDark = false,
  linked = true,
  className,
}: {
  onDark?: boolean;
  linked?: boolean;
  className?: string;
}) {
  const content = (
    <div className={cn("leading-none", className)}>
      <span
        className={cn(
          "font-heading text-[1.35rem] font-semibold tracking-[0.06em] sm:text-2xl",
          onDark ? "text-[#F8F5EF]" : "text-[#111111]",
        )}
      >
        MAK
      </span>
      <span
        className={cn(
          "mt-1 block text-[9px] font-semibold tracking-[0.32em] sm:text-[10px]",
          onDark ? "text-[#F3DFA2]/70" : "text-[#5c5348]",
        )}
      >
        NAMEŠTAJ
      </span>
    </div>
  );

  if (!linked) return content;

  return (
    <Link
      href="/"
      className="inline-flex shrink-0 transition-opacity hover:opacity-80"
    >
      {content}
    </Link>
  );
}
