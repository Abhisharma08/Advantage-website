import { timingSafeEqual } from 'node:crypto'

import { revalidateTag } from 'next/cache'

import { CONTENT_TAG, ROUTES_TAG, SITEMAP_TAG, globalTag } from '@/lib/cms/revalidate'

/**
 * Bulk cache purge after out-of-band writes (migration/seed scripts run outside Next.js).
 * POST with header `x-revalidate-secret: $REVALIDATE_SECRET`. Disabled when the secret is unset.
 */
export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_SECRET
  const given = req.headers.get('x-revalidate-secret') ?? ''
  if (!secret || given.length !== secret.length || !timingSafeEqual(Buffer.from(given), Buffer.from(secret))) {
    return new Response('Unauthorized', { status: 401, headers: { 'cache-control': 'no-store' } })
  }
  for (const tag of [CONTENT_TAG, ROUTES_TAG, SITEMAP_TAG, ...['header', 'footer', 'site-settings', 'seo-settings'].map(globalTag)]) {
    revalidateTag(tag, { expire: 0 })
  }
  return Response.json({ revalidated: true }, { headers: { 'cache-control': 'no-store' } })
}
