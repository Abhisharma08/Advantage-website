import { NextResponse, type NextRequest } from 'next/server'

import {
  canonicalizePath,
  encodePathForUrl,
  InvalidPathError,
  safeDecode,
} from '@/lib/routing/normalize'
import { createNonce, pageCsp } from '@/lib/security/csp'

/**
 * Runs before every public page request:
 * 1. Issues the page's Content-Security-Policy with a fresh nonce. Next.js reads the request's
 *    policy to add the nonce to its own scripts; the layout passes it to our inline scripts.
 * 2. Canonical-case enforcement before any cache layer. Legacy URLs keep their published case
 * (e.g. /blog/best-fos-agency-in-India), so variants cannot simply be lower-cased: paths that
 * contain capitals are checked against the route registry and redirected (308) to the
 * canonical form when they differ. All-lowercase paths go straight through.
 */
const TTL_MS = 60_000
const cache = new Map<string, { path: string | null; at: number }>()

/**
 * The lookup goes to this server directly, never to the origin named by the request's Host header
 * (which a client controls).
 */
const LOOKUP_ORIGIN = process.env.INTERNAL_URL ?? `http://127.0.0.1:${process.env.PORT ?? 3000}`

/** Canonical form of a path, or null when the path is not valid (the page resolver answers 404). */
function canonicalOrNull(path: string): string | null {
  try {
    return canonicalizePath(path)
  } catch (e) {
    if (e instanceof InvalidPathError) return null
    throw e
  }
}

/** Malformed percent-encoding would otherwise fail inside the router with a 500. */
function isDecodable(pathname: string): boolean {
  try {
    decodeURIComponent(pathname)
    return true
  } catch {
    return false
  }
}

/** Continues to the page with a per-request nonce and CSP. */
function pass(request: NextRequest): NextResponse {
  const nonce = createNonce()
  const policy = pageCsp(nonce)
  const headers = new Headers(request.headers)
  headers.set('x-nonce', nonce)
  headers.set('content-security-policy', policy)
  const response = NextResponse.next({ request: { headers } })
  response.headers.set('Content-Security-Policy', policy)
  return response
}

/** Plain URL (NextURL.clone() would re-apply the original trailing slash). */
function redirectUrl(request: NextRequest, path: string): URL {
  return new URL(`${encodePathForUrl(path)}${request.nextUrl.search}`, request.nextUrl.origin)
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (!isDecodable(pathname))
    return new NextResponse('Bad request', {
      status: 400,
      headers: { 'cache-control': 'no-store' },
    })
  const decoded = safeDecode(pathname)
  const hasTrailingSlash = decoded.length > 1 && decoded.endsWith('/')
  if (decoded === decoded.toLowerCase() && !hasTrailingSlash) return pass(request)
  const canonicalForm = canonicalOrNull(decoded)
  if (canonicalForm === null) return pass(request)
  if (decoded === decoded.toLowerCase() && hasTrailingSlash) {
    // Lower-case path with trailing slash: one hop to the slash-less form.
    return NextResponse.redirect(redirectUrl(request, canonicalForm), 308)
  }

  let canonical: string | null
  const hit = cache.get(decoded)
  if (hit && Date.now() - hit.at < TTL_MS) {
    canonical = hit.path
  } else {
    try {
      const url = new URL('/next/route-lookup', LOOKUP_ORIGIN)
      url.searchParams.set('path', canonicalForm)
      const res = await fetch(url, {
        headers: { 'x-proxy-lookup': '1' },
        signal: AbortSignal.timeout(3000),
      })
      canonical = res.ok ? ((await res.json()) as { path: string | null }).path : null
    } catch {
      return pass(request) // fail open: the page resolver still handles variants
    }
    cache.set(decoded, { path: canonical, at: Date.now() })
    if (cache.size > 5000) cache.clear()
  }
  // One hop to the canonical form (fixes case and trailing slash together).
  const destination = canonical ?? (hasTrailingSlash ? canonicalForm : null)
  if (destination && destination !== decoded) {
    return NextResponse.redirect(redirectUrl(request, destination), 308)
  }
  return pass(request)
}

export const config = {
  // Skip framework, admin, API and static asset paths.
  matcher: ['/((?!_next/|api/|admin|next/|favicon\\.ico|.*\\.[a-zA-Z0-9]{2,5}$).*)'],
}
