import { z } from "zod";

export const personSchema = z.object({
  name: z.string(),
  affiliations: z.array(z.object({ slug: z.string() })),
});
export type Person = z.infer<typeof personSchema>;
