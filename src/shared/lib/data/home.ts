import type { Deadline } from "../schema";
import { load } from "./conference";
import { z } from "zod";
import { committees, speakers } from "./people";
import { deadlineSchema, feeSchema, topicsSchema } from "../schema";

export type { Fee } from "../schema";
export const home = () => {
  const dates = load("deadlines.json", z.array(deadlineSchema)).sort((a, b) =>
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
    topics: load("topics.json", topicsSchema).sort(),
    fees: load("fees.json", z.array(feeSchema)).sort((a, b) => a.order - b.order),
    deadlines,
    today: new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Moscow" }),
  };
};
export type Home = ReturnType<typeof home>;
