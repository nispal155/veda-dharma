import { z } from 'zod';

export const askAIAssistantSchema = z.object({
  question: z.string().min(3, 'Please enter a spiritual question').max(1500),
  language: z.enum(['en', 'ne', 'hi', 'sa']).optional().default('en'),
  sessionId: z.string().optional(),
  topicCategory: z
    .enum(['scripture', 'mantra', 'jyotisha', 'puja', 'tantra', 'yoga', 'general'])
    .optional()
    .default('general'),
});
