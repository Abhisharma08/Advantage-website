import { describe, expect, it } from 'vitest'

import { rateLimit, resetRateLimits } from '@/lib/rateLimit'
import { validateUrl } from '@/fields/link'
import { validateVideoUrl } from '@/blocks/media'

describe('rate limiter', () => {
  it('allows up to the limit within a window then blocks', () => {
    resetRateLimits()
    const t = 1_000_000
    expect(rateLimit('k', 2, 1000, t).ok).toBe(true)
    expect(rateLimit('k', 2, 1000, t + 1).ok).toBe(true)
    const blocked = rateLimit('k', 2, 1000, t + 2)
    expect(blocked.ok).toBe(false)
    expect(blocked.retryAfter).toBeGreaterThan(0)
    expect(rateLimit('k', 2, 1000, t + 1001).ok).toBe(true)
  })
})

describe('URL validation', () => {
  it('accepts safe link types', () => {
    for (const v of ['https://example.com', '/contact', 'mailto:a@b.co', 'tel:+919980168193', '#section-a']) expect(validateUrl(v)).toBe(true)
  })
  it('rejects unsafe schemes', () => {
    for (const v of ['javascript:alert(1)', 'data:text/html,x', 'ftp://x', '/a/../b']) expect(validateUrl(v)).not.toBe(true)
  })
  it('allowlists video providers', () => {
    expect(validateVideoUrl('https://www.youtube.com/watch?v=x')).toBe(true)
    expect(validateVideoUrl('https://evil.example/embed')).not.toBe(true)
    expect(validateVideoUrl('http://youtube.com/x')).not.toBe(true)
  })
})
