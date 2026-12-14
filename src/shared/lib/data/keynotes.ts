import { default as matter } from "gray-matter";
import { speakers } from "./people";
import type { TalkFrontmatter } from "../schema";
import { talkFrontmatterSchema } from "../schema";
import { lookup, readData } from "./conference";

export const talk = (slug: string) => {
  const file = matter(readData(`plenary/${slug}.md`));
  const { title }: TalkFrontmatter = talkFrontmatterSchema.parse(file.data);
  return { title, abstract: file.content };
};
export const keynote = (slug: string) => {
  const speaker = lookup(speakers(), slug);
  return {
    ...talk(speaker.slug),
    speaker,
    bio: matter(readData(`speakers/${speaker.slug}.md`)).content,
  };
};
