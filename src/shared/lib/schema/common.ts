import { z } from "zod";

export const refSchema = z.object({ slug: z.string() });
export type Ref = z.infer<typeof refSchema>;

export const timeSchema = z.iso.datetime({ offset: true, precision: -1 });
export type Time = z.infer<typeof timeSchema>;
