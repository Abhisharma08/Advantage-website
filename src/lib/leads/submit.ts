/**
 * Enquiry submission service:
 * validate against the form definition → anti-spam → persist the lead (durable) →
 * enqueue delivery jobs (outbox) → respond. Delivery never blocks persistence.
 */
import { randomUUID } from 'node:crypto'

import type { Payload } from 'payload'
import { z } from 'zod'

import { FIELD_SCHEMAS, submissionEnvelope, UTM_KEYS, type FormFieldName } from '@/lib/forms/schema'
import { hashIdentifier } from '@/lib/hash'
import { canonicalizePath } from '@/lib/routing/normalize'

export type SubmitResult =
  | { ok: true; leadId: string; duplicate: boolean; confirmation: unknown }
  | {
      ok: false
      status: number
      error: string
      fieldErrors?: Record<string, string>
      category: 'validation' | 'spam' | 'notFound' | 'server'
    }

const MIN_FILL_MS = 2500

export { hashIdentifier }

async function verifyTurnstile(token: string | undefined): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true // challenge not configured; honeypot + timing + rate limit still apply
  if (!token) return false
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(8000),
    })
    const json = (await res.json()) as { success?: boolean }
    return Boolean(json.success)
  } catch {
    return false
  }
}

export async function submitEnquiry(
  payload: Payload,
  raw: unknown,
  now = Date.now(),
): Promise<SubmitResult> {
  const envelope = submissionEnvelope.safeParse(raw)
  if (!envelope.success) {
    // Honeypot filled or malformed envelope: reject without detail.
    const honeypot =
      typeof raw === 'object' &&
      raw !== null &&
      'website' in raw &&
      (raw as { website?: unknown }).website
    return honeypot
      ? { ok: false, status: 400, error: 'Submission rejected.', category: 'spam' }
      : { ok: false, status: 400, error: 'Invalid submission.', category: 'validation' }
  }
  const input = envelope.data

  const forms = await payload.find({
    collection: 'forms',
    where: { key: { equals: input.formKey } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  const form = forms.docs[0]
  if (!form) return { ok: false, status: 404, error: 'Form not found.', category: 'notFound' }

  // Validate exactly the fields defined on the form; ignore anything else.
  const fieldErrors: Record<string, string> = {}
  const values: Partial<Record<FormFieldName, string | boolean>> = {}
  for (const def of form.fields ?? []) {
    const name = def.name as FormFieldName
    let value = input.data[name]
    if (name === 'consent') value = value === true || value === 'true' || value === 'on'
    if (typeof value === 'string') value = value.trim()
    const empty =
      value === undefined ||
      value === null ||
      value === '' ||
      (name === 'consent' && value === false)
    if (empty) {
      if (def.required)
        fieldErrors[name] =
          name === 'consent' ? 'Please confirm consent to be contacted' : `${def.label} is required`
      continue
    }
    const parsed = (FIELD_SCHEMAS[name] as z.ZodType<string | boolean>).safeParse(value)
    if (!parsed.success) {
      fieldErrors[name] = parsed.error.issues[0]?.message ?? 'Invalid value'
      continue
    }
    if ((name === 'budget' || name === 'timeline') && def.options?.length) {
      if (!def.options.some((o) => o.label === parsed.data)) {
        fieldErrors[name] = 'Choose one of the listed options'
        continue
      }
    }
    values[name] = parsed.data
  }

  // Service must be one of the offered, published services.
  let serviceId: number | null = null
  if (typeof values.service === 'string' && values.service) {
    const allowed = (form.services ?? []).map((s) => (typeof s === 'object' ? s.id : s))
    const svc = await payload.find({
      collection: 'services',
      where: {
        and: [
          { title: { equals: values.service } },
          { _status: { equals: 'published' } },
          ...(allowed.length ? [{ id: { in: allowed } }] : []),
        ],
      },
      limit: 1,
      depth: 0,
      overrideAccess: true,
      select: { title: true },
    })
    if (svc.docs[0]) serviceId = svc.docs[0].id as number
    else if (values.service !== 'Other / not sure')
      fieldErrors.service = 'Choose a service from the list'
  }

  if (Object.keys(fieldErrors).length) {
    return {
      ok: false,
      status: 422,
      error: 'Please correct the highlighted fields.',
      fieldErrors,
      category: 'validation',
    }
  }
  // Anti-spam checks run after field validation so people always see what to fix first.
  if (now - input.startedAt < MIN_FILL_MS) {
    return {
      ok: false,
      status: 400,
      error: 'This was sent too quickly to be checked. Wait a moment and send it again.',
      category: 'spam',
    }
  }
  if (!(await verifyTurnstile(input.turnstileToken))) {
    return {
      ok: false,
      status: 400,
      error: 'Complete the verification check, then send again.',
      category: 'spam',
    }
  }

  const dedupeKey = hashIdentifier(`${input.formKey}:${input.idempotencyKey}`)
  const existing = await payload.find({
    collection: 'form-submissions',
    where: { dedupeKey: { equals: dedupeKey } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
    select: { leadId: true },
  })
  if (existing.docs[0]) {
    return {
      ok: true,
      leadId: existing.docs[0].leadId as string,
      duplicate: true,
      confirmation: form.confirmationMessage,
    }
  }

  let sourcePath: string | undefined
  try {
    sourcePath = input.sourcePath ? canonicalizePath(input.sourcePath) : undefined
  } catch {
    sourcePath = undefined
  }
  let referrer: string | undefined
  try {
    referrer = input.referrer
      ? new URL(input.referrer).origin + new URL(input.referrer).pathname
      : undefined
  } catch {
    referrer = undefined
  }
  const utm = Object.fromEntries(
    UTM_KEYS.map((k) => [
      k.replace('utm_', ''),
      input.utm?.[k]?.replace(/[^\w\-. ]/g, '').slice(0, 100) || undefined,
    ]),
  )

  const leadId = `ADV-${new Date(now).toISOString().slice(0, 10).replace(/-/g, '')}-${randomUUID().slice(0, 8).toUpperCase()}`
  const channels: Array<'email' | 'webhook'> = []
  const routing = (
    form as { routing?: { emailRecipients?: Array<{ email: string }>; webhookEnabled?: boolean } }
  ).routing
  if (process.env.LEAD_EMAIL_ENABLED === 'true' && routing?.emailRecipients?.length)
    channels.push('email')
  if (routing?.webhookEnabled && process.env.LEAD_WEBHOOK_URL) channels.push('webhook')

  try {
    const lead = await payload.create({
      collection: 'form-submissions',
      overrideAccess: true,
      data: {
        leadId,
        dedupeKey,
        form: form.id,
        status: 'new',
        deliveryState: channels.length ? 'pending' : 'disabled',
        name: values.name as string | undefined,
        company: values.company as string | undefined,
        email: values.email as string | undefined,
        phone: values.phone as string | undefined,
        serviceLabel: values.service as string | undefined,
        service: serviceId ?? undefined,
        budget: values.budget as string | undefined,
        timeline: values.timeline as string | undefined,
        message: values.message as string | undefined,
        consentGiven: values.consent === true,
        consentVersion: values.consent === true ? (form.consentVersion ?? 'v1') : undefined,
        consentAt: values.consent === true ? new Date(now).toISOString() : undefined,
        sourcePath,
        referrer,
        ctaLocation: input.ctaLocation?.slice(0, 80),
        utm,
      },
    })
    for (const channel of channels) {
      await payload.create({
        collection: 'delivery-jobs',
        overrideAccess: true,
        data: {
          submission: lead.id,
          channel,
          status: 'pending',
          attempts: 0,
          nextAttemptAt: new Date(now).toISOString(),
          dedupeKey: `${lead.id}:${channel}`,
        },
      })
    }
  } catch (err) {
    // Unique-constraint race on dedupeKey: treat as duplicate submission.
    const again = await payload.find({
      collection: 'form-submissions',
      where: { dedupeKey: { equals: dedupeKey } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
      select: { leadId: true },
    })
    if (again.docs[0])
      return {
        ok: true,
        leadId: again.docs[0].leadId as string,
        duplicate: true,
        confirmation: form.confirmationMessage,
      }
    payload.logger.error({
      msg: 'Lead persistence failed',
      err: err instanceof Error ? err.message : 'unknown',
    })
    return {
      ok: false,
      status: 500,
      error: 'We could not save your enquiry. Please try again or contact us directly.',
      category: 'server',
    }
  }

  return { ok: true, leadId, duplicate: false, confirmation: form.confirmationMessage }
}
