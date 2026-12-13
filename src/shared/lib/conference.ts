import { join } from "node:path";
import { readFileSync } from "node:fs";
import { z } from "zod";

const year = "2026";
const root = join(process.cwd(), "data", year);
export const readData = (file: string) => {
  return readFileSync(join(root, file), "utf8");
};
export const load = <T>(file: string, schema: z.ZodType<T>): T => {
  try {
    return schema.parse(JSON.parse(readData(file)));
  } catch (cause) {
    throw new Error(`Invalid data/${year}/${file}`, { cause });
  }
};
const track = z.object({
  slug: z.string(),
  letter: z.string(),
  name: z.string(),
  room: z.union([z.number(), z.string()]),
  order: z.number(),
  icon: z.enum(["network-wired", "wave-square", "desktop"]),
});
export type Track = z.infer<typeof track>;
export const conference = () => {
  const settings = load(
    "conference.json",
    z.object({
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
    }),
  );
  const tracks = load("tracks.json", z.array(track)).sort((a, b) => a.order - b.order);
  return { ...settings, year, tracks };
};
export type Conference = ReturnType<typeof conference>;
export const lookup = <
  T extends {
    slug: string;
  },
>(
  items: T[],
  slug: string,
): T => {
  const item = items.find((entry) => entry.slug === slug);
  if (!item) throw new Error(`Missing reference: ${slug}`);
  return item;
};
