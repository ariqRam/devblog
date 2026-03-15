import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const localeSchema = z.enum(['en', 'ja', 'id']);

const posts = defineCollection({
  loader: glob({
    pattern: '*/posts/*.md',
    base: './content'
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    description: z.string().optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().optional(),
    slug: z.string().optional(),
    lang: localeSchema.optional(),
    translationKey: z.string().optional()
  })
});

const homePages = defineCollection({
  loader: glob({
    pattern: '*/_index.md',
    base: './content'
  }),
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    lang: localeSchema.optional()
  })
});

export const collections = {
  posts,
  homePages
};
