import { getRouteEntry } from '@/lib/cms/queries'
import { InvalidPathError, normalizedKey } from '@/lib/routing/normalize'

export const dynamic = 'force-dynamic'

/**
 * Internal lookup used by the proxy: returns the canonical published path for a
 * case/encoding variant. Exposes only public information (published URLs).
 */
export async function GET(req: Request) {
  const raw = new URL(req.url).searchParams.get('path') ?? ''
  let key: string
  try {
    key = normalizedKey(raw)
  } catch (e) {
    if (e instanceof InvalidPathError) return Response.json({ path: null }, { status: 400 })
    throw e
  }
  const entry = await getRouteEntry(key)
  return Response.json({ path: entry?.path ?? null }, { headers: { 'cache-control': 'no-store' } })
}
