export const lookup = <
  T extends {
    slug: string;
  },
>(
  items: T[],
  slug: string,
): T => {
  const item = items.find((entry) => entry.slug === slug);
  if (!item) throw new Error(`Missing reference: ${slug}`);

  return item;
};
