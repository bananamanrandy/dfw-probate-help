export const categories = [
  {
    slug: "first-steps",
    name: "First steps",
    description:
      "What to handle in the first weeks after a death in Texas when a house is part of what was left.",
  },
  {
    slug: "probate",
    name: "Probate paths",
    description:
      "The Texas court paths families use for a will, heirship, or a small estate, in the words of the Estates Code.",
  },
  {
    slug: "counties",
    name: "DFW counties",
    description:
      "Which court and clerk handle probate in Dallas, Collin, Tarrant, and Denton counties, and the fees they publish.",
  },
  {
    slug: "the-house",
    name: "The house",
    description:
      "Selling an inherited Texas house, and how an estate sale, a cleanout, and a donation differ.",
  },
  {
    slug: "who-to-call",
    name: "Who to call",
    description:
      "The roles a Dallas-Fort Worth family may need after a death, with official directories instead of a business list.",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export function categoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}
