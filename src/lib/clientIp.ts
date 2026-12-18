/**
 * Client address for rate limiting.
 *
 * Request headers are attacker-controlled unless a reverse proxy we operate rewrites them, so they
 * are only trusted when TRUST_PROXY=true. Proxies append the address they saw to X-Forwarded-For,
 * so the trustworthy entry is counted from the right: TRUST_PROXY_HOPS is the number of proxies in
 * front of the app (default 1). Returns null when no trustworthy address is available — callers then
 * fall back to a site-wide limit instead of trusting spoofable headers.
 */
export function clientIp(headers: Headers): string | null {
  if (process.env.TRUST_PROXY !== 'true') return null
  const hops = Math.max(1, Number(process.env.TRUST_PROXY_HOPS ?? 1) || 1)
  const chain = (headers.get('x-forwarded-for') ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  const ip = chain.length >= hops ? chain[chain.length - hops] : null
  return ip && /^[0-9a-fA-F:.]{2,45}$/.test(ip) ? ip : null
}
