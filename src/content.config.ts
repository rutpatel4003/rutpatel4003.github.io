import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const media = z.object({
  type: z.enum(['video', 'image']),
  src: z.string(),
  poster: z.string().optional(),
  alt: z.string(),
  /** Plots with white backgrounds read better on a light card in dark mode. */
  light: z.boolean().default(false),
  /** Short credit line displayed right below the media (e.g. CC BY-NC-SA 3.0). */
  credit: z.string().optional(),
  creditHref: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    /** First-person paragraph shown on the home page. Falls back to summary. */
    blurb: z.string().optional(),
    order: z.number(),
    tier: z.enum(['featured', 'more']),
    status: z.enum(['complete', 'in-progress']).default('complete'),
    context: z.string(),
    period: z.coerce.string(),
    role: z.string(),
    tags: z.array(z.string()),
    cover: media.optional(),
    /** Optional override for Open Graph preview image (keeps link previews free of third-party frames). */
    ogImage: z.string().optional(),
    metrics: z
      .array(z.object({ value: z.coerce.string(), label: z.string() }))
      .default([]),
    links: z
      .array(z.object({ label: z.string(), href: z.string() }))
      .default([]),
    /** Shown where a code link would go, e.g. when a repo is still private. */
    codeNote: z.string().optional(),
    /** Cards with an external URL link out instead of to a case-study page. */
    external: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
