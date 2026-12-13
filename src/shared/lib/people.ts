import { z } from "zod";
import { load, lookup } from "./conference";

const organization = z.object({
  slug: z.string(),
  name: z.string(),
  country: z.string(),
  shortName: z.string().optional(),
  logotype: z.string().optional(),
  url: z.string().optional(),
  member: z.object({ order: z.number() }).optional(),
});
const person = z.object({
  name: z.string(),
  affiliations: z.array(z.object({ slug: z.string() })),
});
const committee = person.extend({
  avatar: z.string(),
  order: z.number(),
  chair: z.boolean().optional(),
});
const openingChair = person.extend({
  slug: z.string(),
  avatar: z.string(),
  position: z.string().optional(),
});
const tpc = person.extend({
  ieee: z.string().optional(),
  chair: z
    .object({
      order: z.number(),
      publication: z.boolean().optional(),
      publicity: z.boolean().optional(),
    })
    .optional(),
});
const speaker = z.object({
  name: z.string(),
  country: z.string(),
  appeal: z.string(),
  avatar: z.string(),
});
const keynoteSpeaker = speaker.extend({
  slug: z.string().regex(/^[\w-]+$/),
  tba: z.boolean().optional(),
  presentation: z.string().optional(),
  coauthor: speaker.optional(),
  affiliations: z.array(
    z.object({
      name: z.string(),
      department: z.string().nullish(),
      position: z.string().nullish(),
    }),
  ),
});
export type Speaker = z.infer<typeof speaker>;
export type KeynoteSpeaker = z.infer<typeof keynoteSpeaker>;
export const speakers = () => {
  return load("speakers.json", z.array(keynoteSpeaker));
};
const organizations = () => {
  return load("organizations.json", z.array(organization));
};
export const openingChairs = () => {
  const orgs = organizations();
  return load("conference_opening_chairs.json", z.array(openingChair)).map((chair) => ({
    ...chair,
    affiliations: chair.affiliations.map((ref) => lookup(orgs, ref.slug).name),
  }));
};
export type OpeningChair = ReturnType<typeof openingChairs>[number];
const sortName = (name: string) => {
  const index = name.includes(".") ? name.lastIndexOf(".") : name.lastIndexOf(" ");
  return name.slice(index + 1).trim() + " " + name.slice(0, index);
};
export const committees = () => {
  const orgs = organizations();
  const sponsors = orgs
    .flatMap((org) =>
      org.member && org.logotype
        ? [{ ...org, logotype: org.logotype, order: org.member.order }]
        : [],
    )
    .sort((a, b) => a.order - b.order);
  const members = load("committee.json", z.array(committee))
    .sort((a, b) => a.order - b.order)
    .map((member) => ({
      ...member,
      affiliations: member.affiliations.map((ref) => lookup(orgs, ref.slug)),
    }));
  const tpcMembers = load("tpc.json", z.array(tpc))
    .map((member) => ({
      ...member,
      affiliations: member.affiliations.map((ref) => lookup(orgs, ref.slug)),
    }))
    .sort((a, b) => {
      if (a.chair || b.chair) return (a.chair?.order ?? Infinity) - (b.chair?.order ?? Infinity);
      return sortName(a.name).localeCompare(sortName(b.name), "en");
    });
  return { sponsors, members, tpcMembers };
};
export type Committees = ReturnType<typeof committees>;
