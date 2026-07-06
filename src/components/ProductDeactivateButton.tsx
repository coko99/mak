"use client";

import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { deactivateProduct } from "@/lib/actions/products";

export function ProductDeactivateButton({
  productId,
}: {
  productId: string;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <Button
      variant="destructive"
      size="sm"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await deactivateProduct(productId);
        })
      }
    >
      Deaktiviraj
    </Button>
  );
}
