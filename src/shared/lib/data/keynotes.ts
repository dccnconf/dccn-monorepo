import { getSpeakers } from "./people";
import { lookup } from "./lookup";
import { default as matter } from "gray-matter";
import { readData } from "./io";
import type { TalkFrontmatter } from "../schema";
import { talkFrontmatterSchema } from "../schema";

export const getTalk = (year: string, slug: string) => {
  const file = matter(readData(year, `plenary/${slug}.md`));
  const { title }: TalkFrontmatter = talkFrontmatterSchema.parse(file.data);

  return { title, abstract: file.content };
};

export const getKeynote = (year: string, slug: string) => {
  const speaker = lookup(getSpeakers(year), slug);

  return {
    ...getTalk(year, speaker.slug),
    speaker,
    bio: matter(readData(year, `speakers/${speaker.slug}.md`)).content,
  };
};
