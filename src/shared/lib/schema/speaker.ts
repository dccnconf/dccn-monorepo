import { z } from "zod";

export const speakerSchema = z.object({
  name: z.string(),
  country: z.string(),
  appeal: z.string(),
  avatar: z.string(),
});
export type Speaker = z.infer<typeof speakerSchema>;
