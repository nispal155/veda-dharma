import { z } from 'zod';

const localizedTextSchema = z.object({
  en: z.string().min(1, 'English text is required'),
  ne: z.string().optional().default(''),
  hi: z.string().optional().default(''),
  sa: z.string().optional().default(''),
});

export const createArticleSchema = z.object({
  slug: z.string().min(3),
  title: localizedTextSchema,
  summary: localizedTextSchema.optional(),
  body: localizedTextSchema,
  moduleType: z
    .enum(['vedic_knowledge', 'blog', 'tantra_agama', 'yoga_meditation'])
    .default('blog'),
  categoryLabel: z.string().optional().default('Sanatana Dharma'),
  tags: z.array(z.string()).optional().default([]),
  readingTimeMinutes: z.number().int().positive().optional().default(6),
});
