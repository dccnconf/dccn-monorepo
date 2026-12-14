import { z } from "zod";

export const talkFrontmatterSchema = z.object({
  title: z.string(),
});
export type TalkFrontmatter = z.infer<typeof talkFrontmatterSchema>;
