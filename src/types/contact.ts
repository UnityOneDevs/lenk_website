import { z } from 'zod'

export const audienceOptions = [
  { value: 'agency', label: 'An agency' },
  { value: 'founder', label: 'A founder or company' },
] as const

export const needOptions = [
  { value: 'build', label: 'Build something new' },
  { value: 'audit', label: 'Audit existing software' },
  { value: 'fix', label: 'Fix or rescue an app' },
  { value: 'ai', label: 'AI feature' },
  { value: 'unsure', label: 'Not sure yet' },
] as const

export const timelineOptions = [
  { value: 'asap', label: 'As soon as possible' },
  { value: 'month', label: 'Within a month' },
  { value: 'quarter', label: '1 to 3 months' },
  { value: 'flexible', label: 'Flexible' },
] as const

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(80, 'Please keep your name under 80 characters.'),
  email: z
    .string()
    .trim()
    .max(160, 'Please use a shorter email address.')
    .email('Please enter a valid work email.'),
  company: z.string().trim().max(120, 'Please keep this under 120 characters.').optional(),
  audience: z.enum(['agency', 'founder'], { error: 'Please choose one.' }),
  needs: z.array(z.enum(['build', 'audit', 'fix', 'ai', 'unsure'])).max(5),
  brief: z
    .string()
    .trim()
    .min(10, 'A sentence or two is enough, at least 10 characters.')
    .max(4000, 'Please keep the brief under 4,000 characters, or email the rest.'),
  timeline: z.enum(['asap', 'month', 'quarter', 'flexible']).optional(),
})

export type ContactFormInput = z.input<typeof contactFormSchema>
export type ContactFormData = z.output<typeof contactFormSchema>

export interface ContactSubmission extends ContactFormData {
  createdAt: Date
  status: 'new' | 'contacted' | 'in-progress' | 'completed'
  source: 'website'
}

export type ContactApiResponse =
  | { success: true; message: string }
  | { success: false; message: string; fieldErrors?: Record<string, string[] | undefined> }
