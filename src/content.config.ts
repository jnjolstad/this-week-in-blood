import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const issues = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/issues" }),
  schema: z.object({
    title: z.string(),
    issue: z.number().int().positive(),
    pubDate: z.coerce.date(),
    period: z.string(),
    description: z.string(),
  }),
});

export const collections = { issues };
