import { clsx } from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import { default as NextLink } from "next/link";

const variants = {
  text: "text-blue-500 hover:underline",
  indigo: "text-indigo-700 hover:underline",
} as const;

type SharedLinkProps = { variant?: keyof typeof variants };

type ExternalLinkProps = SharedLinkProps &
  Omit<ComponentPropsWithoutRef<"a">, "href" | "download"> & {
    isExternal: true;
    href: string;
    download?: boolean | string;
  };

type InternalLinkProps = SharedLinkProps &
  ComponentPropsWithoutRef<typeof NextLink> & {
    isExternal?: false;
  };

export type LinkProps = ExternalLinkProps | InternalLinkProps;

export const Link = (props: LinkProps) => {
  const styles = clsx(props.variant && variants[props.variant], props.className) || undefined;

  if (props.isExternal) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- Keep component props off the anchor.
    const { isExternal, variant, rel, ...anchorProps } = props;

    return (
      <a
        {...anchorProps}
        className={styles}
        rel={rel ?? (anchorProps.target === "_blank" ? "noopener" : undefined)}
      />
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- Pass only Next.js link props.
  const { isExternal, variant, ...nextProps } = props;

  return <NextLink {...nextProps} className={styles} />;
};
