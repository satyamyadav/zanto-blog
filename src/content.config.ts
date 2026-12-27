import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // Link-preview image, 1200x630, in public/. Falls back to the site card.
    image: z.object({ src: z.string().startsWith('/'), alt: z.string() }).optional(),
  }),
});

export const collections = { posts };
