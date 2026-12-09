import { z } from 'zod';
export const waitlistSchema = z.object({
  firstName: z.string().trim().min(1, 'Enter your first name.').max(80, 'Use fewer than 80 characters.'),
  email: z.string().trim().toLowerCase().email('Enter a valid email address.').max(254),
  phone: z.string().trim().max(25).transform(value => value.replace(/[\s()-]/g, '').replace(/^\+91/, '')).refine(value => value === '' || /^[6-9]\d{9}$/.test(value), 'Enter a valid 10-digit Indian mobile number.'),
  consent: z.boolean().refine(value => value, 'Please agree to receive updates to join.'),
  website: z.string().max(0, 'Unable to accept this request.').default(''),
  startedAt: z.number().finite().positive(),
});
