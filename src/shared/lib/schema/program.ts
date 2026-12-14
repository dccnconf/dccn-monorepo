import { linksSchema } from "./plenary";
import { z } from "zod";
import { refSchema, timeSchema } from "./common";

export const intervalSchema = z.object({
  startTime: timeSchema,
  endTime: timeSchema,
  type: z.string(),
  label: z.string().optional(),
  sessions: z.array(refSchema).default([]),
});
export type ProgramInterval = z.infer<typeof intervalSchema>;

export const daySchema = z.object({
  date: z.iso.date(),
  description: z.string().optional(),
  plenary: z.boolean().optional(),
  closing: z.boolean().optional(),
  tableTitle: z.string().optional(),
  online: z.object({ links: linksSchema }).optional(),
  intervals: z.array(intervalSchema),
});
export type ProgramDay = z.infer<typeof daySchema>;

export const lectureSchema = z.object({
  paperId: z.number(),
  startTime: timeSchema,
  duration: z
    .string()
    .regex(/^\d+m$/)
    .optional(),
});
export type Lecture = z.infer<typeof lectureSchema>;

export const sessionSchema = refSchema.extend({
  name: z.string().optional(),
  label: z.string().optional(),
  track: refSchema.optional(),
  chairs: z.array(refSchema).default([]),
  lectures: z.array(lectureSchema).default([]),
});
export type Session = z.infer<typeof sessionSchema>;

export const scheduleSchema = z.object({
  common: z.object({ lecture: z.object({ duration: z.object({ minutes: z.number() }) }) }),
  chairs: z.array(refSchema.extend({ name: z.string(), appeal: z.string() })),
  days: z.array(daySchema),
  sessions: z.array(sessionSchema),
});
export type Schedule = z.infer<typeof scheduleSchema>;
