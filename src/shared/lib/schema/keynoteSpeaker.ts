import { speakerSchema } from "./speaker";
import { z } from "zod";

export const keynoteSpeakerSchema = speakerSchema.extend({
  slug: z.string().regex(/^[\w-]+$/),
  tba: z.boolean().optional(),
  presentation: z.string().optional(),
  coauthor: speakerSchema.optional(),
  affiliations: z.array(
    z.object({
      name: z.string(),
      department: z.string().nullish(),
      position: z.string().nullish(),
    }),
  ),
});
export type KeynoteSpeaker = z.infer<typeof keynoteSpeakerSchema>;
