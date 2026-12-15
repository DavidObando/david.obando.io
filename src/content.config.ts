import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const plate = z.object({ label: z.string(), src: z.string(), alt: z.string() });

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.enum(['essay', 'note']).default('essay'),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    coverCaption: z.string().optional(),
    frontPage: z.object({
      section: z.string(),
      headline: z.string().optional(),
      teaser: z.string(),
      opening: z.string().optional(),
      specimen: z.string().optional(),
      comparison: z.object({
        before: plate,
        after: plate,
        caption: z.string(),
      }).optional(),
    }).optional(),
    originallyPublishedUrl: z.url().optional(),
    originallyPublishedOn: z.string().optional(),
    interactive: z.boolean().default(false),
    series: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
