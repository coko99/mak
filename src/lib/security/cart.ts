import { z } from "zod";

export const cartItemSchema = z.object({
  productId: z.string().uuid(),
  name: z.string().max(300),
  slug: z.string().max(300),
  price: z.number().finite().min(0).max(99_999_999),
  imageUrl: z.string().max(2000).nullable(),
  quantity: z.number().int().min(1).max(99),
});

export const cartSchema = z.array(cartItemSchema).min(1).max(50);

export function parseCartJson(raw: string) {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { error: "Neispravna korpa." as const };
  }

  const result = cartSchema.safeParse(parsed);
  if (!result.success) {
    return { error: "Neispravna korpa." as const };
  }

  return { data: result.data };
}
