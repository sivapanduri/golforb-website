import { defineCollection, z } from 'astro:content';

export const pages = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    hero: z.object({
      eyebrow: z.string().optional(),
      headline: z.string(),
      subhead: z.string(),
      ctaLabel: z.string().optional(),
      ctaHref: z.string().optional(),
    }),
    sections: z.array(z.object({
      type: z.enum(['features','screens','demo','testimonials','faq']),
      heading: z.string().optional(),
      items: z.array(z.record(z.any())).optional()
    })).optional()
  })
});

export const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    author: z.string(),
    tags: z.array(z.string()).default([]),
  })
});

export const collections = { pages, blog };
