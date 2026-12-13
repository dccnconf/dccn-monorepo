import { clsx } from "clsx";
import type { HTMLAttributes } from "react";
import { alignments, directions, gaps, justifications } from "./const";

export type FlexProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "section" | "li";
  direction?: keyof typeof directions;
  gap?: keyof typeof gaps;
  align?: keyof typeof alignments;
  justify?: keyof typeof justifications;
};

export const Flex = ({
  as: Tag = "div",
  direction = "row",
  gap,
  align,
  justify,
  className,
  ...props
}: FlexProps) => (
  <Tag
    {...props}
    className={clsx(
      "flex",
      directions[direction],
      gap && gaps[gap],
      align && alignments[align],
      justify && justifications[justify],
      className,
    )}
  />
);
