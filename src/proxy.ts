import { NextResponse, type NextRequest } from 'next/server'

import { canonicalizePath, encodePathForUrl, safeDecode } from '@/lib/routing/normalize'

/**
 * Canonical-case enforcement before any cache layer. Legacy URLs keep their published case
 * (e.g. /blog/best-fos-agency-in-India), so variants cannot simply be lower-cased: paths that
 * contain capitals are checked against the route registry and redirected (308) to the
 * canonical form when they differ. All-lowercase paths go straight through.
 */
const TTL_MS = 60_000
const cache = new Map<string, { path: string | null; at: number }>()

/** Plain URL (NextURL.clone() would re-apply the original trailing slash). */
function redirectUrl(request: NextRequest, path: string): URL {
  return new URL(`${encodePathForUrl(path)}${request.nextUrl.search}`, request.nextUrl.origin)
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const decoded = safeDecode(pathname)
  const hasTrailingSlash = decoded.length > 1 && decoded.endsWith('/')
  if (decoded === decoded.toLowerCase() && !hasTrailingSlash) return NextResponse.next()
  if (decoded === decoded.toLowerCase() && hasTrailingSlash) {
    // Lower-case path with trailing slash: one hop to the slash-less form.
    return NextResponse.redirect(redirectUrl(request, canonicalizePath(decoded)), 308)
  }

  let canonical: string | null
  const hit = cache.get(decoded)
  if (hit && Date.now() - hit.at < TTL_MS) {
    canonical = hit.path
  } else {
    try {
      const url = new URL('/next/route-lookup', request.nextUrl.origin)
      url.searchParams.set('path', canonicalizePath(decoded))
      const res = await fetch(url, { headers: { 'x-proxy-lookup': '1' }, signal: AbortSignal.timeout(3000) })
      canonical = res.ok ? ((await res.json()) as { path: string | null }).path : null
    } catch {
      return NextResponse.next() // fail open: the page resolver still handles variants
    }
    cache.set(decoded, { path: canonical, at: Date.now() })
    if (cache.size > 5000) cache.clear()
  }
  // One hop to the canonical form (fixes case and trailing slash together).
  const destination = canonical ?? (hasTrailingSlash ? canonicalizePath(decoded) : null)
  if (destination && destination !== decoded) {
    return NextResponse.redirect(redirectUrl(request, destination), 308)
  }
  return NextResponse.next()
}

export const config = {
  // Skip framework, admin, API and static asset paths.
  matcher: ['/((?!_next/|api/|admin|next/|favicon\\.ico|.*\\.[a-zA-Z0-9]{2,5}$).*)'],
}
