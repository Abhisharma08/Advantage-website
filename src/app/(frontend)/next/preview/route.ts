import config from '@payload-config'
import { draftMode } from 'next/headers'
import { NextResponse, type NextRequest } from 'next/server'
import { getPayload } from 'payload'

import { isContentStaff } from '@/access'
import { encodePathForUrl } from '@/lib/routing/normalize'

const COLLECTIONS = ['pages', 'services', 'posts', 'case-studies'] as const

/**
 * Protected preview entry: requires a logged-in CMS user (Payload session cookie, same site).
 * Takes a collection + id (never a free-form URL), so it cannot be used as an open redirect.
 */
export async function GET(req: NextRequest) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })
  if (!user || !isContentStaff(user)) {
    return new NextResponse('Preview requires an authenticated editor session.', { status: 401, headers: { 'cache-control': 'no-store' } })
  }
  const collection = req.nextUrl.searchParams.get('collection') as (typeof COLLECTIONS)[number] | null
  const id = req.nextUrl.searchParams.get('id')
  if (!collection || !COLLECTIONS.includes(collection) || !id || !/^\d+$/.test(id)) {
    return new NextResponse('Invalid preview request.', { status: 400, headers: { 'cache-control': 'no-store' } })
  }
  const doc = await payload.findByID({ collection, id, draft: true, depth: 0, overrideAccess: false, user }).catch(() => null)
  if (!doc?.path) return new NextResponse('Document not found or has no path yet. Save it first.', { status: 404, headers: { 'cache-control': 'no-store' } })
  ;(await draftMode()).enable()
  const res = NextResponse.redirect(new URL(encodePathForUrl(doc.path), req.nextUrl.origin))
  res.headers.set('cache-control', 'no-store')
  res.headers.set('x-robots-tag', 'noindex, nofollow')
  return res
}
