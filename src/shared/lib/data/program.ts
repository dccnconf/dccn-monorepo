import type { Conference } from "./site";
import { getTalk } from "./keynotes";
import { load } from "./io";
import { lookup } from "./lookup";
import { z } from "zod";
import { getOpeningChairs, getSpeakers } from "./people";
import type { Paper, Schedule } from "../schema";
import { paperSchema, plenaryScheduleSchema, scheduleSchema } from "../schema";

export type { VideoLink } from "../schema";

export const getPlenaries = (year: string) => {
  const chairs = getOpeningChairs(year);
  const people = getSpeakers(year);

  return load(year, "plenary.json", plenaryScheduleSchema).map((day) => ({
    ...day,
    parts: day.parts.map((part) => ({
      ...part,
      chairs: part.chairs.map((slug) => lookup(chairs, slug)),
      lectures: part.lectures.map((lecture) => {
        const speaker = lookup(people, lecture.speaker.slug);

        return { ...lecture, speaker, title: getTalk(year, speaker.slug).title };
      }),
    })),
  }));
};

const loadPapers = (year: string): Map<number, Paper> => {
  const cached = load(year, "papers_cached.json", z.array(paperSchema));
  const changes = load(
    year,
    "papers_update.json",
    z.array(paperSchema.partial().required({ id: true })),
  );

  return new Map(
    cached.map((paper) => [
      paper.id,
      paperSchema.parse({ ...paper, ...changes.find((change) => change.id === paper.id) }),
    ]),
  );
};

const loadSchedule = (year: string): Schedule => load(year, "program.json", scheduleSchema);

const buildDays = (schedule: Schedule) => {
  return schedule.days.map((day) => ({
    ...day,
    intervals: day.intervals.map((interval) => {
      if (!interval.startTime.startsWith(day.date) || interval.endTime <= interval.startTime)
        throw new Error(`Invalid interval ${interval.startTime} on ${day.date}`);

      return {
        ...interval,
        sessions: interval.sessions.map((ref) => {
          const { slug, label, track } = lookup(schedule.sessions, ref.slug);

          return { slug, label: label ?? slug, track: track?.slug ?? null };
        }),
      };
    }),
  }));
};

const buildLecture = (
  lecture: Schedule["sessions"][number]["lectures"][number],
  schedule: Schedule,
  papers: Map<number, Paper>,
  year: string,
) => {
  const paper = papers.get(lecture.paperId);
  if (!paper) throw new Error(`Unknown paper ${String(lecture.paperId)}`);
  const minutes = lecture.duration
    ? parseInt(lecture.duration, 10)
    : schedule.common.lecture.duration.minutes;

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
};

const buildSession = (
  item: Schedule["sessions"][number],
  schedule: Schedule,
  papers: Map<number, Paper>,
  tracks: Conference["tracks"],
  days: ReturnType<typeof buildDays>,
  year: string,
) => {
  if (!item.track) return [];
  const track = lookup(tracks, item.track.slug);
  const day = days.find((d) =>
    d.intervals.some((i) => i.sessions.some((ref) => ref.slug === item.slug)),
  );
  if (!day) throw new Error(`Unscheduled session ${item.slug}`);
  const lectures = item.lectures.map((lecture) => {
    if (!lecture.startTime.startsWith(day.date))
      throw new Error(`Invalid lecture ${String(lecture.paperId)} in ${item.slug}`);

    return buildLecture(lecture, schedule, papers, year);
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
      chairs: item.chairs.map((ref) => lookup(schedule.chairs, ref.slug)),
      links: day.online?.links.filter((link) => link.track?.slug === track.slug) ?? [],
      lectures,
    },
  ];
};

export const getPaperIds = (year: string) => {
  return loadSchedule(year).sessions.flatMap((session) =>
    session.lectures.map((lecture) => String(lecture.paperId)),
  );
};

export const getPaperDetail = ({ year, tracks }: Conference, id: number) => {
  const schedule = loadSchedule(year);
  const session = schedule.sessions.find((s) => s.lectures.some((l) => l.paperId === id));
  const lecture = session?.lectures.find((l) => l.paperId === id);
  const paper = loadPapers(year).get(id);
  if (!paper || !session?.track || !lecture)
    throw new Error(`Missing paper or session ${year}/${String(id)}`);

  return {
    paper,
    session: session.slug,
    track: lookup(tracks, session.track.slug),
    start: lecture.startTime,
    duration: lecture.duration ?? `${String(schedule.common.lecture.duration.minutes)}m`,
  };
};

export const getProgram = ({ year, tracks }: Conference) => {
  const schedule = loadSchedule(year);
  const papers = loadPapers(year);
  const days = buildDays(schedule);
  const sessions = schedule.sessions.flatMap((item) =>
    buildSession(item, schedule, papers, tracks, days, year),
  );

  return { days, sessions };
};

export type Plenary = ReturnType<typeof getPlenaries>[number];
export type Program = ReturnType<typeof getProgram>;
export type Day = Program["days"][number];
export type Interval = Day["intervals"][number];
