import { z } from "zod";

export const paperSchema = z.object({
  id: z.number(),
  slug: z.string().optional(),
  title: z.string(),
  authors: z.array(z.string()),
  abstract: z.string().optional(),
  type: z.string().optional(),
});
export type Paper = z.infer<typeof paperSchema>;
