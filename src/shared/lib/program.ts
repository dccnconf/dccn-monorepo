import type { Conference } from "./conference";
import { talk } from "./keynotes";
import { z } from "zod";
import { load, lookup } from "./conference";
import { openingChairs, speakers } from "./people";

const ref = z.object({ slug: z.string() });
const time = z.iso.datetime({ offset: true, precision: -1 });
const videoLink = z.object({
  text: z.string(),
  url: z.url(),
  type: z.string(),
  disabled: z.boolean().optional(),
  track: ref.optional(),
});
export type VideoLink = z.infer<typeof videoLink>;
const links = z.array(videoLink).transform((items) => items.filter((link) => !link.disabled));
const part = z.object({
  type: z.enum(["registration", "opening", "welcomeSpeech", "session", "break", "closing"]),
  startTime: time,
  endTime: time.optional(),
  name: z.string(),
  chairs: z.array(z.string()).default([]),
  lectures: z.array(z.object({ speaker: ref, startTime: time, duration: z.string() })).default([]),
});
export const plenaries = () => {
  const chairs = openingChairs();
  const people = speakers();
  const schedule = load(
    "plenary.json",
    z.array(z.object({ date: z.iso.date(), links, parts: z.array(part) })),
  );
  return schedule.map((day) => ({
    ...day,
    parts: day.parts.map((item) => ({
      ...item,
      chairs: item.chairs.map((slug) => lookup(chairs, slug)),
      lectures: item.lectures.map((lecture) => {
        const speaker = lookup(people, lecture.speaker.slug);
        return { ...lecture, speaker, title: talk(speaker.slug).title };
      }),
    })),
  }));
};
export type Plenary = ReturnType<typeof plenaries>[number];
const interval = z.object({
  startTime: time,
  endTime: time,
  type: z.string(),
  label: z.string().optional(),
  sessions: z.array(ref).default([]),
});
const day = z.object({
  date: z.iso.date(),
  description: z.string().optional(),
  plenary: z.boolean().optional(),
  closing: z.boolean().optional(),
  tableTitle: z.string().optional(),
  online: z.object({ links }).optional(),
  intervals: z.array(interval),
});
const lecture = z.object({
  paperId: z.number(),
  startTime: time,
  duration: z
    .string()
    .regex(/^\d+m$/)
    .optional(),
});
const session = ref.extend({
  name: z.string().optional(),
  label: z.string().optional(),
  track: ref.optional(),
  chairs: z.array(ref).default([]),
  lectures: z.array(lecture).default([]),
});
const schedule = z.object({
  common: z.object({ lecture: z.object({ duration: z.object({ minutes: z.number() }) }) }),
  chairs: z.array(ref.extend({ name: z.string(), appeal: z.string() })),
  days: z.array(day),
  sessions: z.array(session),
});
const paper = z.object({
  id: z.number(),
  slug: z.string().optional(),
  title: z.string(),
  authors: z.array(z.string()),
  abstract: z.string().optional(),
  type: z.string().optional(),
});
const papers = () => {
  const cached = load("papers_cached.json", z.array(paper));
  const changes = load("papers_update.json", z.array(paper.partial().required({ id: true })));
  return new Map(
    cached.map((entry) => [
      entry.id,
      paper.parse({ ...entry, ...changes.find((change) => change.id === entry.id) }),
    ]),
  );
};
const readSchedule = () => {
  return load("program.json", schedule);
};
export const paperIds = () => {
  return readSchedule().sessions.flatMap((item) =>
    item.lectures.map((entry) => String(entry.paperId)),
  );
};
export const paperDetail = ({ year, tracks }: Conference, id: number) => {
  const raw = readSchedule();
  const session = raw.sessions.find((s) => s.lectures.some((l) => l.paperId === id));
  const lecture = session?.lectures.find((l) => l.paperId === id);
  const paper = papers().get(id);
  if (!paper || !session?.track || !lecture)
    throw new Error(`Missing paper or session ${year}/${String(id)}`);
  return {
    paper,
    session: session.slug,
    track: lookup(tracks, session.track.slug),
    start: lecture.startTime,
    duration: lecture.duration ?? `${String(raw.common.lecture.duration.minutes)}m`,
  };
};
export const program = ({ year, tracks }: Conference) => {
  const raw = readSchedule();
  const allPapers = papers();
  const days = raw.days.map((day) => ({
    ...day,
    intervals: day.intervals.map((interval) => {
      if (!interval.startTime.startsWith(day.date) || interval.endTime <= interval.startTime)
        throw new Error(`Invalid interval ${interval.startTime} on ${day.date}`);
      return {
        ...interval,
        sessions: interval.sessions.map((ref) => {
          const { slug, label, track } = lookup(raw.sessions, ref.slug);
          return { slug, label: label ?? slug, track: track?.slug ?? null };
        }),
      };
    }),
  }));
  const sessions = raw.sessions.flatMap((item) => {
    if (!item.track) return [];
    const track = lookup(tracks, item.track.slug);
    const day = days.find((day) =>
      day.intervals.some((i) => i.sessions.some((ref) => ref.slug === item.slug)),
    );
    if (!day) throw new Error(`Unscheduled session ${item.slug}`);
    const lectures = item.lectures.map((lecture) => {
      const paper = allPapers.get(lecture.paperId);
      if (!paper || !lecture.startTime.startsWith(day.date))
        throw new Error(`Invalid lecture ${String(lecture.paperId)} in ${item.slug}`);
      const minutes = lecture.duration
        ? parseInt(lecture.duration, 10)
        : raw.common.lecture.duration.minutes;
      return {
        startTime: lecture.startTime,
        minutes,
        title: paper.title,
        authors: paper.authors,
        href:
          paper.type === "plenary" && paper.slug
            ? `/${year}/keynotes/${paper.slug}`
            : `/${year}/papers/${String(paper.id)}`,
      };
    });
    const first = lectures[0];
    const last = lectures.at(-1);
    if (!first || !last) throw new Error(`Empty session ${item.slug}`);
    return [
      {
        slug: item.slug,
        name: item.name ?? item.slug,
        track: track.slug,
        date: day.date,
        start: first.startTime,
        end: new Date(Date.parse(last.startTime) + last.minutes * 60000).toISOString(),
        chairs: item.chairs.map((ref) => lookup(raw.chairs, ref.slug)),
        links: day.online?.links.filter((link) => link.track?.slug === track.slug) ?? [],
        lectures,
      },
    ];
  });
  return { days, sessions };
};
export type Program = ReturnType<typeof program>;
export type Day = Program["days"][number];
export type Interval = Day["intervals"][number];
