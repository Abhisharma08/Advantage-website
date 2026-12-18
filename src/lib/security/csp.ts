/**
 * Content-Security-Policy.
 *
 * Public pages get a strict per-request policy: scripts run only with the request's nonce, and
 * 'strict-dynamic' lets those trusted scripts load what they need (analytics, Turnstile). The
 * CMS admin, API and internal routes use a fixed policy that still allows inline scripts, which
 * the admin UI requires; only signed-in staff use it.
 */
const mediaOrigin = (() => {
  try {
    return process.env.S3_PUBLIC_URL ? new URL(process.env.S3_PUBLIC_URL).origin : ''
  } catch {
    return ''
  }
})()

const SCRIPT_HOSTS = 'https://www.googletagmanager.com https://challenges.cloudflare.com'

function shared(): string[] {
  return [
    "default-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com ${mediaOrigin}`.trim(),
    `media-src 'self' ${mediaOrigin}`.trim(),
    "font-src 'self' data:",
    "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://challenges.cloudflare.com",
    'frame-src https://www.youtube-nocookie.com https://player.vimeo.com https://challenges.cloudflare.com https://www.google.com',
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ]
}

const devEval = process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''

/** Policy for public pages, bound to one request's nonce. */
export function pageCsp(nonce: string): string {
  return [
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' ${SCRIPT_HOSTS}${devEval}`,
    ...shared(),
  ].join('; ')
}

/** Policy for the CMS admin, API and internal routes. */
export function adminCsp(): string {
  return [`script-src 'self' 'unsafe-inline' ${SCRIPT_HOSTS}${devEval}`, ...shared()].join('; ')
}

/** Random per-request nonce (base64, 128 bits). */
export function createNonce(): string {
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  return btoa(String.fromCharCode(...bytes))
}
