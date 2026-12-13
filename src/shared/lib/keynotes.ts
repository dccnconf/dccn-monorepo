import { default as matter } from "gray-matter";
import { speakers } from "./people";
import { z } from "zod";
import { lookup, readData } from "./conference";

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
