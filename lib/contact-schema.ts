import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().regex(/^[0-9]{8,15}$/),
  company: z.string().trim().max(120).optional().or(z.literal('')),
  need: z.array(z.string().max(40)).min(1).max(4),
  budget: z.string().max(60).optional().or(z.literal('')),
  timeline: z.string().max(60).optional().or(z.literal('')),
  message: z.string().trim().min(10).max(5000),
  consent: z.literal(true),
  locale: z.enum(['ar', 'en']),
  token: z.string().max(4096).optional().or(z.literal('')),
  // honeypot: must stay empty
  website: z.string().max(0).optional().or(z.literal('')),
});

export type ContactInput = z.infer<typeof contactSchema>;
