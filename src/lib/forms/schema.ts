import { z } from 'zod'

/** Safe, pre-defined enquiry fields. Editors choose from these only. */
export const ALLOWED_FORM_FIELDS = [
  'name',
  'company',
  'email',
  'phone',
  'service',
  'budget',
  'timeline',
  'message',
  'consent',
] as const
export type FormFieldName = (typeof ALLOWED_FORM_FIELDS)[number]

const text = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Must be at most ${max} characters`)
    // strip control characters
    .transform((v) => v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ''))

export const FIELD_SCHEMAS: Record<FormFieldName, z.ZodType<string | boolean | undefined>> = {
  name: text(120),
  company: text(160),
  email: z.string().trim().max(254).email('Enter a valid email address'),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^\+?[0-9\s\-()]{7,20}$/, 'Enter a valid phone number'),
  service: text(160),
  budget: text(80),
  timeline: text(80),
  message: text(4000),
  consent: z.boolean(),
}

export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
] as const

export const submissionEnvelope = z.object({
  formKey: z.string().trim().min(1).max(80),
  idempotencyKey: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9-]{16,64}$/),
  data: z.record(z.string(), z.unknown()),
  // anti-spam
  website: z.string().max(0).optional().or(z.literal('')), // honeypot — must stay empty
  startedAt: z.number().int().positive(), // set when the form is shown; fast or missing = automated
  // attribution (no PII)
  sourcePath: z.string().max(300).optional(),
  referrer: z.string().max(500).optional(),
  utm: z.record(z.string(), z.string().max(200)).optional(),
  ctaLocation: z.string().max(80).optional(),
  turnstileToken: z.string().max(4096).optional(),
})

export type SubmissionEnvelope = z.infer<typeof submissionEnvelope>
