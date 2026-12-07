import { z } from 'zod';
import { PUBLIC_REGISTERABLE_ROLES } from '../config/roles.js';

export const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').max(120),
  email: z.string().email('Please enter a valid email address'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(72),
  phone: z.string().optional().default(''),
  role: z
    .enum(PUBLIC_REGISTERABLE_ROLES)
    .optional()
    .default('user'),
  preferredLanguage: z.enum(['en', 'ne', 'hi', 'sa']).optional().default('en'),
});

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const updateProfileSchema = z.object({
  fullName: z.string().min(2).max(120).optional(),
  phone: z.string().optional(),
  preferredLanguage: z.enum(['en', 'ne', 'hi', 'sa']).optional(),
  birthDetails: z
    .object({
      dateOfBirth: z.string().optional(),
      timeOfBirth: z.string().optional(),
      placeOfBirth: z.string().optional(),
      timezone: z.string().optional(),
      rashi: z.string().optional(),
      nakshatra: z.string().optional(),
      gotra: z.string().optional(),
    })
    .optional(),
});
