import { default as matter } from "gray-matter";
import { z } from "zod";
import { readData, lookup } from "./conference";
import { speakers } from "./people";
export const talk = (slug: string) => {
  const file = matter(readData(`plenary/${slug}.md`));
  return { title: z.string().parse(file.data["title"]), abstract: file.content };
};
export const keynote = (slug: string) => {
  const speaker = lookup(speakers(), slug);
  return {
    ...talk(speaker.slug),
    speaker,
    bio: matter(readData(`speakers/${speaker.slug}.md`)).content,
  };
};
