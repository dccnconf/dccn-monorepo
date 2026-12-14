import { personSchema } from "./person";
import { z } from "zod";

export const openingChairSchema = personSchema.extend({
  slug: z.string(),
  avatar: z.string(),
  position: z.string().optional(),
});
export type OpeningChairData = z.infer<typeof openingChairSchema>;
