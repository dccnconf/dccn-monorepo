import type { HTMLAttributes } from "react";

const variants = {
  body: "md:text-lg",
  lead: "md:leading-7 md:text-xl",
  heading: "h2",
  subheading: "h3",
  title: "h4",
} as const;

export type TypographyProps = HTMLAttributes<HTMLElement> & {
  as?: "p" | "div" | "span" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  variant?: keyof typeof variants;
};

export const Typography = ({
  as: Tag = "p",
  variant = "body",
  className,
  children,
  ...props
}: TypographyProps) => (
  <Tag className={[variants[variant], className].filter(Boolean).join(" ")} {...props}>
    {children}
  </Tag>
);
