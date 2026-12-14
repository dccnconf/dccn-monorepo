import { z } from "zod";

export const localDateSchema = z
  .string()
  .transform((date) => date.split(".").reverse().join("-"))
  .pipe(z.iso.date());
export type LocalDate = z.infer<typeof localDateSchema>;

export const deadlineSchema = z.object({
  date: localDateSchema,
  oldDate: localDateSchema.optional(),
  event: z.string(),
  important: z.boolean().default(false),
});
export type Deadline = z.infer<typeof deadlineSchema>;
