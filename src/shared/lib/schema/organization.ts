import { z } from "zod";

export const organizationSchema = z.object({
  slug: z.string(),
  name: z.string(),
  country: z.string(),
  shortName: z.string().optional(),
  logotype: z.string().optional(),
  url: z.string().optional(),
  member: z.object({ order: z.number() }).optional(),
});
export type Organization = z.infer<typeof organizationSchema>;
