import { getPayloadClient } from '@/lib/cms/queries'

export const dynamic = 'force-dynamic'

/** Origin the previous website served its files from; media records keep that address as sourceUrl. */
const LEGACY_ORIGIN = 'https://advanintegrated.in'

/**
 * Files of the previous website (/images/...: photos, the promo video, the corporate profile PDF)
 * redirect permanently to the same file in the media library, so image-search results and links
 * from other sites keep working. Unknown paths are a plain 404.
 */
export async function GET(req: Request) {
  const raw = new URL(req.url).pathname
  let decoded = raw
  try {
    decoded = decodeURIComponent(raw)
  } catch {
    // malformed percent-encoding: match on the raw form only
  }
  const candidates = [...new Set([raw, decoded, encodeURI(decoded)])].map((p) => LEGACY_ORIGIN + p)

  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'media',
    where: { sourceUrl: { in: candidates } },
    limit: 1,
    depth: 0,
    overrideAccess: false,
  })
  const url = docs[0]?.url
  if (!url) {
    return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } })
  }
  return new Response(null, {
    status: 301,
    headers: { location: url, 'cache-control': 'public, max-age=86400' },
  })
}
