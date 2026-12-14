import { z } from "zod";
import {
  committeeSchema,
  keynoteSpeakerSchema,
  openingChairSchema,
  organizationSchema,
  tpcSchema,
} from "../schema";
import { load, lookup } from "./conference";

export type { KeynoteSpeaker, Speaker } from "../schema";
export const speakers = () => {
  return load("speakers.json", z.array(keynoteSpeakerSchema));
};
const organizations = () => {
  return load("organizations.json", z.array(organizationSchema));
};
export const openingChairs = () => {
  const orgs = organizations();
  return load("conference_opening_chairs.json", z.array(openingChairSchema)).map((chair) => ({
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
  const members = load("committee.json", z.array(committeeSchema))
    .sort((a, b) => a.order - b.order)
    .map((member) => ({
      ...member,
      affiliations: member.affiliations.map((ref) => lookup(orgs, ref.slug)),
    }));
  const tpcMembers = load("tpc.json", z.array(tpcSchema))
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
