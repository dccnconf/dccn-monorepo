import { z } from "zod";

export const conferenceSchema = z.object({
  edition: z.string(),
  dates: z.string(),
  location: z.string(),
  contact: z.email(),
  plenaryVideo: z.url(),
  proceedingsVolume: z.url(),
  programUpdated: z.string(),
  plenaryRoom: z.string(),
  venue: z.object({
    name: z.string(),
    description: z.string(),
    address: z.string(),
    map: z.url(),
    url: z.url(),
  }),
  overleaf: z.object({ ru: z.url(), en: z.url() }),
  sponsorNote: z.string(),
  previousEvents: z.array(z.object({ year: z.string(), edition: z.string(), url: z.url() })),
  pages: z.array(z.string()),
});
export type ConferenceSettings = z.infer<typeof conferenceSchema>;

export const yearSchema = z.string().regex(/^\d{4}$/);
export type Year = z.infer<typeof yearSchema>;

export const siteEntrySchema = conferenceSchema.extend({ year: yearSchema });
export type SiteEntry = z.infer<typeof siteEntrySchema>;

export const siteSchema = z.array(siteEntrySchema);
export type Site = z.infer<typeof siteSchema>;

export const trackSchema = z.object({
  slug: z.string(),
  letter: z.string(),
  name: z.string(),
  room: z.union([z.number(), z.string()]),
  order: z.number(),
  icon: z.enum(["network-wired", "wave-square", "desktop"]),
});
export type Track = z.infer<typeof trackSchema>;

export const topicsSchema = z.array(z.string());
export type Topics = z.infer<typeof topicsSchema>;
