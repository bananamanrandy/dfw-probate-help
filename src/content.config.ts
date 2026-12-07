import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const guides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string().min(8),
    description: z.string().min(40).max(170),
    category: z.enum([
      "first-steps",
      "probate",
      "counties",
      "the-house",
      "who-to-call",
    ]),
    published: z.coerce.date(),
    lastVerified: z.coerce.date(),
    /** Shows the not-legal-advice note. Use on probate and legal guides. */
    legal: z.boolean().default(false),
    /** When true, the estate-sale company line renders if site.config names one. */
    mentionsEstateSale: z.boolean().default(false),
    draft: z.boolean().default(false),
    sources: z
      .array(
        z.object({
          title: z.string(),
          url: z.string().url(),
          publisher: z.string(),
        }),
      )
      .min(1),
    faq: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        }),
      )
      .optional(),
  }),
});

export const collections = { guides };
