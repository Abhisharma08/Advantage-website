/**
 * Lead delivery outbox processor: bounded retries with exponential backoff,
 * per-job dedupe, sanitised errors (no PII in logs or job records).
 */
import type { Payload } from 'payload'

export const MAX_ATTEMPTS = 6
const BASE_DELAY_MS = 60_000

type Lead = {
  id: number
  leadId: string
  name?: string | null
  company?: string | null
  email?: string | null
  phone?: string | null
  serviceLabel?: string | null
  budget?: string | null
  timeline?: string | null
  message?: string | null
  sourcePath?: string | null
  utm?: Record<string, string | null | undefined> | null
  createdAt: string
  form?: { routing?: { emailRecipients?: Array<{ email: string }> | null } | null } | number | null
}

export type DeliveryAdapter = (lead: Lead, payload: Payload) => Promise<void>

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

export const adapters: Record<'email' | 'webhook', DeliveryAdapter> = {
  async email(lead, payload) {
    if (process.env.LEAD_EMAIL_ENABLED !== 'true' || !process.env.SMTP_HOST) throw new Error('EMAIL_DISABLED')
    const recipients = typeof lead.form === 'object' ? (lead.form?.routing?.emailRecipients ?? []).map((r) => r.email) : []
    if (!recipients.length) throw new Error('NO_RECIPIENTS')
    const rows: Array<[string, string | null | undefined]> = [
      ['Lead ID', lead.leadId],
      ['Name', lead.name],
      ['Company', lead.company],
      ['Email', lead.email],
      ['Phone', lead.phone],
      ['Service', lead.serviceLabel],
      ['Budget', lead.budget],
      ['Timeline', lead.timeline],
      ['Page', lead.sourcePath],
      ['Message', lead.message],
    ]
    await payload.sendEmail({
      to: recipients,
      subject: `New enquiry ${lead.leadId}${lead.serviceLabel ? ` — ${lead.serviceLabel}` : ''}`,
      html: `<table>${rows.filter(([, v]) => v).map(([k, v]) => `<tr><th align="left">${k}</th><td>${escapeHtml(String(v))}</td></tr>`).join('')}</table>`,
      ...(lead.email ? { replyTo: lead.email } : {}),
    })
  },
  async webhook(lead) {
    const url = process.env.LEAD_WEBHOOK_URL
    if (!url) throw new Error('WEBHOOK_DISABLED')
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'idempotency-key': lead.leadId,
        ...(process.env.LEAD_WEBHOOK_SECRET ? { authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` } : {}),
      },
      body: JSON.stringify({
        leadId: lead.leadId,
        createdAt: lead.createdAt,
        name: lead.name,
        company: lead.company,
        email: lead.email,
        phone: lead.phone,
        service: lead.serviceLabel,
        budget: lead.budget,
        timeline: lead.timeline,
        message: lead.message,
        sourcePath: lead.sourcePath,
        utm: lead.utm,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) throw new Error(`HTTP_${res.status}`)
  },
}

function sanitiseError(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err)
  // Keep only short machine-readable codes; drop anything that could echo personal data.
  return /^[A-Z_0-9]{3,40}$/.test(msg) ? msg : (msg.match(/HTTP_\d{3}|ECONNREFUSED|ETIMEDOUT|ENOTFOUND|TimeoutError/)?.[0] ?? 'DELIVERY_ERROR')
}

export async function refreshLeadDeliveryState(payload: Payload, submissionId: number) {
  const jobs = await payload.find({
    collection: 'delivery-jobs',
    where: { submission: { equals: submissionId } },
    depth: 0,
    limit: 10,
    overrideAccess: true,
  })
  const statuses = jobs.docs.map((j) => j.status)
  const state = !statuses.length
    ? 'disabled'
    : statuses.every((s) => s === 'delivered')
      ? 'delivered'
      : statuses.some((s) => s === 'delivered')
        ? 'partial'
        : statuses.some((s) => s === 'failed' || s === 'dead')
          ? 'failed'
          : 'pending'
  await payload.update({ collection: 'form-submissions', id: submissionId, data: { deliveryState: state }, overrideAccess: true })
}

export async function processDeliveryQueue(payload: Payload, { limit = 20, now = new Date(), adapterOverrides }: { limit?: number; now?: Date; adapterOverrides?: Partial<typeof adapters> } = {}) {
  const due = await payload.find({
    collection: 'delivery-jobs',
    where: { and: [{ status: { in: ['pending', 'failed'] } }, { nextAttemptAt: { less_than_equal: now.toISOString() } }] },
    limit,
    depth: 0,
    sort: 'nextAttemptAt',
    overrideAccess: true,
  })
  const results = { processed: 0, delivered: 0, failed: 0, dead: 0 }
  for (const job of due.docs) {
    // Claim the job (optimistic: only if still pending/failed).
    const claimed = await payload.update({
      collection: 'delivery-jobs',
      where: { and: [{ id: { equals: job.id } }, { status: { in: ['pending', 'failed'] } }] },
      data: { status: 'processing' },
      overrideAccess: true,
    })
    if (!claimed.docs.length) continue
    results.processed++
    const submissionId = typeof job.submission === 'object' ? job.submission.id : job.submission
    const lead = (await payload.findByID({ collection: 'form-submissions', id: submissionId, depth: 1, overrideAccess: true })) as unknown as Lead
    const adapter = adapterOverrides?.[job.channel] ?? adapters[job.channel]
    const attempts = (job.attempts ?? 0) + 1
    try {
      await adapter(lead, payload)
      await payload.update({
        collection: 'delivery-jobs',
        id: job.id,
        data: { status: 'delivered', attempts, deliveredAt: now.toISOString(), lastError: null },
        overrideAccess: true,
      })
      results.delivered++
    } catch (err) {
      const dead = attempts >= MAX_ATTEMPTS
      const delay = BASE_DELAY_MS * 2 ** (attempts - 1)
      await payload.update({
        collection: 'delivery-jobs',
        id: job.id,
        data: {
          status: dead ? 'dead' : 'failed',
          attempts,
          lastError: sanitiseError(err),
          nextAttemptAt: new Date(now.getTime() + delay).toISOString(),
        },
        overrideAccess: true,
      })
      if (dead) results.dead++
      else results.failed++
      payload.logger.warn({ msg: 'Lead delivery attempt failed', jobId: job.id, channel: job.channel, attempts, code: sanitiseError(err) })
    }
    await refreshLeadDeliveryState(payload, submissionId)
  }
  return results
}
