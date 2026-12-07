import { z } from 'zod';

export const createPujaBookingSchema = z.object({
  panditId: z.string().min(1, 'Pandit selection is required'),
  ritualName: z.string().min(2, 'Ritual name is required'),
  scheduledDate: z.string().min(4, 'Scheduled date is required'),
  timeSlot: z.string().optional().default('08:00 AM - 10:00 AM'),
  mode: z.enum(['online', 'in_person']).optional().default('online'),
  venueAddress: z.string().optional().default(''),
  sankalpaDetails: z
    .object({
      gotra: z.string().optional().default(''),
      nakshatra: z.string().optional().default(''),
      rashi: z.string().optional().default(''),
      familyNames: z.string().optional().default(''),
    })
    .optional(),
  amount: z.number().positive().optional().default(51),
  notes: z.string().optional().default(''),
});

export const createConsultationSchema = z.object({
  practitionerId: z.string().min(1, 'Practitioner selection is required'),
  domain: z
    .enum(['jyotisha', 'numerology', 'vastu', 'kundali_matching'])
    .optional()
    .default('jyotisha'),
  birthData: z.object({
    fullName: z.string().min(2, 'Full name is required'),
    dateOfBirth: z.string().min(4, 'Date of birth is required'),
    timeOfBirth: z.string().optional().default(''),
    placeOfBirth: z.string().min(2, 'Place of birth is required'),
    timezone: z.string().optional().default('Asia/Kathmandu'),
    questionFocus: z.string().optional().default(''),
  }),
  scheduledAt: z.string().min(4, 'Preferred date/time is required'),
  durationMinutes: z.number().int().positive().optional().default(45),
  amount: z.number().positive().optional().default(55),
});

export const numerologyCalcSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD format'),
});
