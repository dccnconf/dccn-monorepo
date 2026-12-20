import { load } from "./io";
import { lookup } from "./lookup";
import { z } from "zod";
import {
  committeeSchema,
  keynoteSpeakerSchema,
  openingChairSchema,
  organizationSchema,
  tpcSchema,
} from "../schema";

export type { KeynoteSpeaker, Speaker } from "../schema";

export const getSpeakers = (year: string) =>
  load(year, "speakers.json", z.array(keynoteSpeakerSchema));

const getOrganizations = (year: string) =>
  load(year, "organizations.json", z.array(organizationSchema));

export const getOpeningChairs = (year: string) => {
  const organizations = getOrganizations(year);

  return load(year, "conference_opening_chairs.json", z.array(openingChairSchema)).map((chair) => ({
    ...chair,
    affiliations: chair.affiliations.map((ref) => lookup(organizations, ref.slug).name),
  }));
};
export type OpeningChair = ReturnType<typeof getOpeningChairs>[number];

const sortName = (name: string) => {
  const index = name.includes(".") ? name.lastIndexOf(".") : name.lastIndexOf(" ");

  return name.slice(index + 1).trim() + " " + name.slice(0, index);
};

export const getCommittees = (year: string) => {
  const organizations = getOrganizations(year);
  const sponsors = organizations
    .flatMap((org) =>
      org.member && org.logotype
        ? [{ ...org, logotype: org.logotype, order: org.member.order }]
        : [],
    )
    .sort((a, b) => a.order - b.order);
  const members = load(year, "committee.json", z.array(committeeSchema))
    .sort((a, b) => a.order - b.order)
    .map((member) => ({
      ...member,
      affiliations: member.affiliations.map((ref) => lookup(organizations, ref.slug)),
    }));
  const tpcMembers = load(year, "tpc.json", z.array(tpcSchema))
    .map((member) => ({
      ...member,
      affiliations: member.affiliations.map((ref) => lookup(organizations, ref.slug)),
    }))
    .sort((a, b) => {
      if (a.chair || b.chair) return (a.chair?.order ?? Infinity) - (b.chair?.order ?? Infinity);

      return sortName(a.name).localeCompare(sortName(b.name), "en");
    });

  return { sponsors, members, tpcMembers };
};
export type Committees = ReturnType<typeof getCommittees>;
