import { z } from "zod";
import { refSchema, timeSchema } from "./common";

export const videoLinkSchema = z.object({
  text: z.string(),
  url: z.url(),
  type: z.string(),
  disabled: z.boolean().optional(),
  track: refSchema.optional(),
});
export type VideoLink = z.infer<typeof videoLinkSchema>;

export const linksSchema = z
  .array(videoLinkSchema)
  .transform((items) => items.filter((link) => !link.disabled));
export type Links = z.infer<typeof linksSchema>;

export const partSchema = z.object({
  type: z.enum(["registration", "opening", "welcomeSpeech", "session", "break", "closing"]),
  startTime: timeSchema,
  endTime: timeSchema.optional(),
  name: z.string(),
  chairs: z.array(z.string()).default([]),
  lectures: z
    .array(z.object({ speaker: refSchema, startTime: timeSchema, duration: z.string() }))
    .default([]),
});
export type PlenaryPart = z.infer<typeof partSchema>;

export const plenaryScheduleSchema = z.array(
  z.object({ date: z.iso.date(), links: linksSchema, parts: z.array(partSchema) }),
);
export type PlenarySchedule = z.infer<typeof plenaryScheduleSchema>;
