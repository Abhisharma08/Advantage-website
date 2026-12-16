import type { Endpoint } from 'payload'

import { hashIdentifier, submitEnquiry } from '@/lib/leads/submit'
import { processDeliveryQueue } from '@/lib/leads/delivery'
import { rateLimit } from '@/lib/rateLimit'

const MAX_BODY_BYTES = 32 * 1024

function clientIp(headers: Headers): string {
  // Trust the first X-Forwarded-For hop only behind a known reverse proxy (TRUST_PROXY=true).
  if (process.env.TRUST_PROXY === 'true') {
    const fwd = headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    if (fwd) return fwd
  }
  return headers.get('x-real-ip') ?? 'unknown'
}

/** POST /api/enquiry — the only public write path for leads. */
export const enquiryEndpoint: Endpoint = {
  path: '/enquiry',
  method: 'post',
  handler: async (req) => {
    const headers = req.headers
    const origin = headers.get('origin')
    const allowed = (process.env.NEXT_PUBLIC_SERVER_URL ?? '').replace(/\/+$/, '')
    if (origin && allowed && origin !== allowed) {
      return Response.json({ ok: false, error: 'Cross-origin submissions are not allowed.' }, { status: 403 })
    }
    if (!headers.get('content-type')?.includes('application/json')) {
      return Response.json({ ok: false, error: 'Unsupported content type.' }, { status: 415 })
    }
    const ipKey = hashIdentifier(clientIp(headers))
    const limited = rateLimit(`enquiry:${ipKey}`, Number(process.env.ENQUIRY_RATE_LIMIT ?? 5), 10 * 60 * 1000)
    if (!limited.ok) {
      return Response.json(
        { ok: false, error: 'Too many submissions. Please try again later.', category: 'rateLimit' },
        { status: 429, headers: { 'retry-after': String(limited.retryAfter) } },
      )
    }
    let body: unknown
    try {
      const text = await req.text!()
      if (text.length > MAX_BODY_BYTES) return Response.json({ ok: false, error: 'Submission too large.' }, { status: 413 })
      body = JSON.parse(text)
    } catch {
      return Response.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
    }
    const result = await submitEnquiry(req.payload, body)
    if (!result.ok) {
      return Response.json(
        { ok: false, error: result.error, fieldErrors: result.fieldErrors ?? {}, category: result.category },
        { status: result.status, headers: { 'cache-control': 'no-store' } },
      )
    }
    if (!result.duplicate) {
      // Fire-and-forget delivery; the scheduled job retries anything that fails.
      void processDeliveryQueue(req.payload, { limit: 5 }).catch(() => undefined)
    }
    return Response.json(
      { ok: true, leadId: result.leadId, duplicate: result.duplicate, confirmation: result.confirmation },
      { status: result.duplicate ? 200 : 201, headers: { 'cache-control': 'no-store' } },
    )
  },
}
