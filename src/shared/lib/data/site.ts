import path from "node:path";
import { readFileSync } from "node:fs";
import { z } from "zod";
import { load, root } from "./io";
import { type Site, siteSchema, trackSchema } from "../schema";

let cached: Site | null = null;

const readSite = () => {
  if (cached) {
    return cached;
  }

  const sitePath = path.join(root, "site.json");
  cached = siteSchema.parse(JSON.parse(readFileSync(sitePath, "utf8")));

  return cached;
};

export const getYears = () => readSite().map((entry) => entry.year);

export const getYearsWithPage = (page: string) => {
  return readSite()
    .filter((entry) => entry.pages.includes(page))
    .map((entry) => entry.year);
};

export const getConference = (year: string) => {
  const settings = readSite().find((entry) => entry.year === year);
  if (!settings) throw new Error(`Unknown year: ${year}`);
  const tracks = load(year, "tracks.json", z.array(trackSchema)).sort((a, b) => a.order - b.order);

  return { ...settings, year, tracks };
};

export type Conference = ReturnType<typeof getConference>;
