import type { Payload } from 'payload'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'

import { MAX_ATTEMPTS, processDeliveryQueue } from '@/lib/leads/delivery'
import { submitEnquiry } from '@/lib/leads/submit'
import { lexicalText, resetContent, testPayload } from '../helpers'

let payload: Payload
const CTX = { disableRevalidate: true }
const NOW = Date.now()

const valid = (over: Record<string, unknown> = {}) => ({
  formKey: 'enquiry',
  idempotencyKey: `idem-${Math.random().toString(36).slice(2, 14)}-abcdef`,
  startedAt: NOW - 10_000,
  sourcePath: '/metro-advertising',
  utm: { utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'metro<script>' },
  data: { name: 'Asha Rao', company: 'Acme', email: 'asha@acme.example', service: 'Metro Branding in India', message: 'Need metro wraps', consent: true },
  ...over,
})

describe('enquiry submission & delivery outbox (PostgreSQL)', () => {
  beforeAll(async () => {
    payload = await testPayload()
    await resetContent(payload)
    await payload.create({ collection: 'services', data: { title: 'Metro Branding in India', slug: 'metro-advertising', summary: 's', _status: 'published' }, overrideAccess: true, context: CTX })
    await payload.create({
      collection: 'forms',
      overrideAccess: true,
      data: {
        title: 'Request a quote',
        key: 'enquiry',
        fields: [
          { name: 'name', label: 'Name', required: true },
          { name: 'company', label: 'Company', required: true },
          { name: 'email', label: 'Work email', required: true },
          { name: 'phone', label: 'Phone', required: false },
          { name: 'service', label: 'Service', required: true },
          { name: 'message', label: 'Campaign details', required: true },
          { name: 'consent', label: 'Consent', required: true },
        ],
        confirmationMessage: lexicalText('Thanks'),
        consentVersion: 'v1-test',
        routing: { emailRecipients: [{ email: 'sales@example.com' }], webhookEnabled: true },
      },
    })
  })
  beforeEach(() => {
    delete process.env.LEAD_WEBHOOK_URL
    process.env.LEAD_EMAIL_ENABLED = 'false'
  })
  afterAll(async () => resetContent(payload))

  it('persists a valid lead once with consent, attribution and sanitised UTM', async () => {
    const input = valid()
    const res = await submitEnquiry(payload, input, NOW)
    expect(res.ok).toBe(true)
    if (!res.ok) return
    expect(res.duplicate).toBe(false)
    const lead = (await payload.find({ collection: 'form-submissions', where: { leadId: { equals: res.leadId } }, overrideAccess: true, depth: 0 })).docs[0]!
    expect(lead).toMatchObject({ name: 'Asha Rao', email: 'asha@acme.example', consentGiven: true, consentVersion: 'v1-test', sourcePath: '/metro-advertising', deliveryState: 'disabled' })
    expect(lead.utm?.campaign).toBe('metroscript')
    expect(typeof lead.service).toBe('number')
    // Retry with the same idempotency key → deduplicated.
    const again = await submitEnquiry(payload, input, NOW)
    expect(again).toMatchObject({ ok: true, duplicate: true, leadId: res.leadId })
    expect((await payload.count({ collection: 'form-submissions', overrideAccess: true })).totalDocs).toBe(1)
  })

  it('rejects invalid input with field-level errors and stores nothing', async () => {
    const before = (await payload.count({ collection: 'form-submissions', overrideAccess: true })).totalDocs
    const res = await submitEnquiry(payload, valid({ data: { name: '', company: 'Acme', email: 'not-an-email', service: 'Unknown', message: 'x', consent: false } }), NOW)
    expect(res.ok).toBe(false)
    if (res.ok) return
    expect(res.status).toBe(422)
    expect(Object.keys(res.fieldErrors ?? {}).sort()).toEqual(['consent', 'email', 'name', 'service'])
    expect((await payload.count({ collection: 'form-submissions', overrideAccess: true })).totalDocs).toBe(before)
  })

  it('rejects honeypot, too-fast and unknown-form submissions', async () => {
    expect(await submitEnquiry(payload, valid({ website: 'http://spam' }), NOW)).toMatchObject({ ok: false, category: 'spam' })
    expect(await submitEnquiry(payload, valid({ startedAt: NOW - 500 }), NOW)).toMatchObject({ ok: false, category: 'spam' })
    expect(await submitEnquiry(payload, valid({ formKey: 'nope' }), NOW)).toMatchObject({ ok: false, status: 404 })
    expect(await submitEnquiry(payload, { formKey: 'enquiry' }, NOW)).toMatchObject({ ok: false, status: 400 })
  })

  it('queues delivery when a channel is enabled, retries with backoff, then delivers', async () => {
    process.env.LEAD_WEBHOOK_URL = 'https://crm.example.invalid/hook'
    const res = await submitEnquiry(payload, valid(), NOW)
    expect(res.ok).toBe(true)
    if (!res.ok) return
    const lead = (await payload.find({ collection: 'form-submissions', where: { leadId: { equals: res.leadId } }, overrideAccess: true })).docs[0]!
    expect(lead.deliveryState).toBe('pending')

    let calls = 0
    const flaky = async () => {
      calls++
      if (calls === 1) throw new Error('HTTP_503')
    }
    const t0 = new Date()
    const first = await processDeliveryQueue(payload, { now: t0, adapterOverrides: { webhook: flaky } })
    expect(first).toMatchObject({ processed: 1, failed: 1 })
    let job = (await payload.find({ collection: 'delivery-jobs', where: { submission: { equals: lead.id } }, overrideAccess: true })).docs[0]!
    expect(job).toMatchObject({ status: 'failed', attempts: 1, lastError: 'HTTP_503' })
    expect(new Date(job.nextAttemptAt!).getTime()).toBeGreaterThan(t0.getTime())
    // Not due yet → nothing processed.
    expect((await processDeliveryQueue(payload, { now: t0, adapterOverrides: { webhook: flaky } })).processed).toBe(0)
    const later = new Date(t0.getTime() + 10 * 60_000)
    await processDeliveryQueue(payload, { now: later, adapterOverrides: { webhook: flaky } })
    job = (await payload.find({ collection: 'delivery-jobs', where: { submission: { equals: lead.id } }, overrideAccess: true })).docs[0]!
    expect(job).toMatchObject({ status: 'delivered', attempts: 2 })
    expect((await payload.findByID({ collection: 'form-submissions', id: lead.id, overrideAccess: true })).deliveryState).toBe('delivered')
  })

  it('stops retrying after the maximum attempts and never logs personal data in errors', async () => {
    process.env.LEAD_WEBHOOK_URL = 'https://crm.example.invalid/hook'
    const res = await submitEnquiry(payload, valid(), NOW)
    if (!res.ok) throw new Error('submit failed')
    const failing = async () => {
      throw new Error('Request failed for asha@acme.example')
    }
    let when = new Date()
    for (let i = 0; i < MAX_ATTEMPTS + 1; i++) {
      await processDeliveryQueue(payload, { now: when, adapterOverrides: { webhook: failing } })
      when = new Date(when.getTime() + 24 * 60 * 60_000)
    }
    const lead = (await payload.find({ collection: 'form-submissions', where: { leadId: { equals: res.leadId } }, overrideAccess: true })).docs[0]!
    const job = (await payload.find({ collection: 'delivery-jobs', where: { submission: { equals: lead.id } }, overrideAccess: true })).docs[0]!
    expect(job.status).toBe('dead')
    expect(job.attempts).toBe(MAX_ATTEMPTS)
    expect(job.lastError).toBe('DELIVERY_ERROR')
    expect(lead.deliveryState).toBe('failed')
  })
})
