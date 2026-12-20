import { join } from "node:path";
import { readFileSync } from "node:fs";
import type { z } from "zod";

export const root = join(process.cwd(), "data");

export const readData = (year: string, file: string) =>
  readFileSync(join(root, year, file), "utf8");

export const load = <T>(year: string, file: string, schema: z.ZodType<T>): T => {
  try {
    return schema.parse(JSON.parse(readData(year, file)));
  } catch (cause) {
    throw new Error(`Invalid data/${year}/${file}`, { cause });
  }
};
