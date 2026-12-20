import { clsx } from "clsx";
import type { HTMLAttributes } from "react";

const variants = {
  body: "md:text-lg",
  heading: "h2",
  subheading: "h3",
  title: "h4",
} as const;

export type TypographyProps = HTMLAttributes<HTMLElement> & {
  as?: "p" | "span" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  variant?: keyof typeof variants;
};

export const Typography = (props: TypographyProps) => {
  const { as: Tag = "p", variant, className, children, ...rest } = props;

  return (
    <Tag className={clsx(variant && variants[variant], className)} {...rest}>
      {children}
    </Tag>
  );
};
