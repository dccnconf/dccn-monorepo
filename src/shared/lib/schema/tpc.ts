import { personSchema } from "./person";
import { z } from "zod";

export const tpcSchema = personSchema.extend({
  ieee: z.string().optional(),
  chair: z
    .object({
      order: z.number(),
      publication: z.boolean().optional(),
      publicity: z.boolean().optional(),
    })
    .optional(),
});
export type TpcMember = z.infer<typeof tpcSchema>;
