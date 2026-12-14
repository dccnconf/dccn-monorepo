import { personSchema } from "./person";
import { z } from "zod";

export const committeeSchema = personSchema.extend({
  avatar: z.string(),
  order: z.number(),
  chair: z.boolean().optional(),
});
export type Committee = z.infer<typeof committeeSchema>;
