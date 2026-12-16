/**
 * Cache invalidation helpers (master prompt §13). Public data fetches are cached with
 * tags; hooks call these after published changes. Outside a Next.js request context
 * (migration scripts, tests) revalidation is skipped safely.
 */
import type { PayloadRequest } from 'payload'

export const CONTENT_TAG = 'content'
export const ROUTES_TAG = 'routes'
export const SITEMAP_TAG = 'sitemap'
export const docTag = (collection: string, id: string | number) => `doc:${collection}:${id}`
export const collectionTag = (collection: string) => `collection:${collection}`
export const globalTag = (slug: string) => `global:${slug}`

export async function revalidate(req: PayloadRequest | undefined, tags: string[]): Promise<void> {
  if (req?.context?.disableRevalidate || process.env.DISABLE_REVALIDATE === 'true') return
  let revalidateTag: ((tag: string, profile: { expire?: number }) => void) | undefined
  try {
    ;({ revalidateTag } = await import('next/cache'))
  } catch {
    return
  }
  for (const tag of new Set(tags)) {
    try {
      revalidateTag!(tag, { expire: 0 })
    } catch (err) {
      // Not inside a Next.js server context (e.g. CLI); nothing is cached there.
      if (process.env.NODE_ENV === 'development') req?.payload.logger.debug({ msg: 'revalidate skipped', tag, err: String(err) })
    }
  }
}
