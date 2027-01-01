import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const realisations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/realisations' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    location: z.string(),
    category: z.enum(['Couverture', 'Charpente', 'Rénovation', 'Réparation']).optional(),
    cover: z.string(),
    gallery: z.array(z.string()).default([]),
    featured: z.boolean().default(false)
  })
});
export const collections = { realisations };
