import { load } from "./conference";
import { z } from "zod";
import { committees, speakers } from "./people";

const price = z.object({
  ieeeMember: z.boolean(),
  price: z.union([z.number(), z.string()]),
  currency: z.string().optional(),
  vat: z.number().optional(),
});
const fee = z.object({ category: z.string(), order: z.number(), prices: z.tuple([price, price]) });
export type Fee = z.infer<typeof fee>;
const localDate = z
  .string()
  .transform((date) => date.split(".").reverse().join("-"))
  .pipe(z.iso.date());
const deadline = z.object({
  date: localDate,
  oldDate: localDate.optional(),
  event: z.string(),
  important: z.boolean().default(false),
});
type Deadline = z.infer<typeof deadline>;
export const home = () => {
  const dates = load("deadlines.json", z.array(deadline)).sort((a, b) =>
    a.date.localeCompare(b.date),
  );
  const deadlines: {
    date: string;
    oldDate: string | null;
    events: Deadline[];
  }[] = [];
  for (const entry of dates) {
    const last = deadlines.at(-1);
    if (last?.date === entry.date) {
      last.events.push(entry);
      last.oldDate ??= entry.oldDate ?? null;
    } else {
      deadlines.push({ date: entry.date, oldDate: entry.oldDate ?? null, events: [entry] });
    }
  }
  return {
    ...committees(),
    speakers: speakers(),
    topics: load("topics.json", z.array(z.string())).sort(),
    fees: load("fees.json", z.array(fee)).sort((a, b) => a.order - b.order),
    deadlines,
    today: new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Moscow" }),
  };
};
export type Home = ReturnType<typeof home>;
