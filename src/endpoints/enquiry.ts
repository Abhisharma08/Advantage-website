import type { Endpoint } from 'payload'

import { hashIdentifier } from '@/lib/hash'
import { submitEnquiry } from '@/lib/leads/submit'
import { processDeliveryQueue } from '@/lib/leads/delivery'
import { clientIp } from '@/lib/clientIp'
import { rateLimit } from '@/lib/rateLimit'

const MAX_BODY_BYTES = 32 * 1024

/** POST /api/enquiry — the only public write path for leads. */
export const enquiryEndpoint: Endpoint = {
  path: '/enquiry',
  method: 'post',
  handler: async (req) => {
    const headers = req.headers
    const origin = headers.get('origin')
    const allowed = (process.env.NEXT_PUBLIC_SERVER_URL ?? '').replace(/\/+$/, '')
    if (origin && allowed && origin !== allowed) {
      return Response.json(
        { ok: false, error: 'Cross-origin submissions are not allowed.' },
        { status: 403 },
      )
    }
    if (!headers.get('content-type')?.includes('application/json')) {
      return Response.json({ ok: false, error: 'Unsupported content type.' }, { status: 415 })
    }
    // Per-visitor limit when the address is trustworthy, plus a site-wide ceiling that also caps
    // floods from rotating addresses.
    const ip = clientIp(headers)
    const window = 10 * 60 * 1000
    const perVisitor = ip
      ? rateLimit(
          `enquiry:${hashIdentifier(ip)}`,
          Number(process.env.ENQUIRY_RATE_LIMIT ?? 5),
          window,
        )
      : { ok: true, retryAfter: 0 }
    const siteWide = rateLimit(
      'enquiry:site',
      Number(process.env.ENQUIRY_GLOBAL_RATE_LIMIT ?? 60),
      window,
    )
    const limited = !perVisitor.ok ? perVisitor : siteWide
    if (!limited.ok) {
      return Response.json(
        {
          ok: false,
          error: 'Too many submissions. Please try again later.',
          category: 'rateLimit',
        },
        { status: 429, headers: { 'retry-after': String(limited.retryAfter) } },
      )
    }
    let body: unknown
    try {
      const text = await req.text!()
      if (text.length > MAX_BODY_BYTES)
        return Response.json({ ok: false, error: 'Submission too large.' }, { status: 413 })
      body = JSON.parse(text)
    } catch {
      return Response.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
    }
    const result = await submitEnquiry(req.payload, body)
    if (!result.ok) {
      return Response.json(
        {
          ok: false,
          error: result.error,
          fieldErrors: result.fieldErrors ?? {},
          category: result.category,
        },
        { status: result.status, headers: { 'cache-control': 'no-store' } },
      )
    }
    if (!result.duplicate) {
      // Fire-and-forget delivery; the scheduled job retries anything that fails.
      void processDeliveryQueue(req.payload, { limit: 5 }).catch(() => undefined)
    }
    return Response.json(
      {
        ok: true,
        leadId: result.leadId,
        duplicate: result.duplicate,
        confirmation: result.confirmation,
      },
      { status: result.duplicate ? 200 : 201, headers: { 'cache-control': 'no-store' } },
    )
  },
}
