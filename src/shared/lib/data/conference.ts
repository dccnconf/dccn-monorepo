import { join } from "node:path";
import { readFileSync } from "node:fs";
import { z } from "zod";
import { conferenceSchema, trackSchema } from "../schema";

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
export type { Track } from "../schema";
export const conference = () => {
  const settings = load("conference.json", conferenceSchema);
  const tracks = load("tracks.json", z.array(trackSchema)).sort((a, b) => a.order - b.order);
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
