/**
 * Fixed-window in-memory rate limiter. Suitable for a single Node instance.
 * For multiple instances, replace with a shared store (Redis) — documented in the runbook.
 */
type Bucket = { count: number; resetAt: number }
const buckets = new Map<string, Bucket>()

export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()): { ok: boolean; retryAfter: number } {
  const bucket = buckets.get(key)
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs })
    if (buckets.size > 10_000) {
      for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k)
    }
    return { ok: true, retryAfter: 0 }
  }
  bucket.count++
  return bucket.count <= limit ? { ok: true, retryAfter: 0 } : { ok: false, retryAfter: Math.ceil((bucket.resetAt - now) / 1000) }
}

export function resetRateLimits() {
  buckets.clear()
}
