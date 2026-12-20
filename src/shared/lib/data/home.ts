import type { Deadline } from "../schema";
import { load } from "./io";
import { z } from "zod";
import { deadlineSchema, feeSchema, topicsSchema } from "../schema";
import { getCommittees, getSpeakers } from "./people";

export type { Fee } from "../schema";

type DeadlineGroup = { date: string; oldDate: string | null; events: Deadline[] };

const groupDeadlines = (entries: Deadline[]): DeadlineGroup[] => {
  const groups: DeadlineGroup[] = [];
  for (const entry of entries) {
    const last = groups.at(-1);
    if (last?.date === entry.date) {
      last.events.push(entry);
      last.oldDate ??= entry.oldDate ?? null;
    } else {
      groups.push({ date: entry.date, oldDate: entry.oldDate ?? null, events: [entry] });
    }
  }

  return groups;
};

export const getHome = (year: string) => {
  const dates = load(year, "deadlines.json", z.array(deadlineSchema)).sort((a, b) =>
    a.date.localeCompare(b.date),
  );

  return {
    ...getCommittees(year),
    speakers: getSpeakers(year),
    topics: load(year, "topics.json", topicsSchema).sort(),
    fees: load(year, "fees.json", z.array(feeSchema)).sort((a, b) => a.order - b.order),
    deadlines: groupDeadlines(dates),
    today: new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Moscow" }),
  };
};

export type Home = ReturnType<typeof getHome>;
