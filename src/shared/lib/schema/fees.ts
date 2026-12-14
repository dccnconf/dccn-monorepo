import { z } from "zod";

export const priceSchema = z.object({
  ieeeMember: z.boolean(),
  price: z.union([z.number(), z.string()]),
  currency: z.string().optional(),
  vat: z.number().optional(),
});
export type Price = z.infer<typeof priceSchema>;

export const feeSchema = z.object({
  category: z.string(),
  order: z.number(),
  prices: z.tuple([priceSchema, priceSchema]),
});
export type Fee = z.infer<typeof feeSchema>;
