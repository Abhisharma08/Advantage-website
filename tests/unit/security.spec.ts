import { afterEach, describe, expect, it } from 'vitest'

import { safeHref } from '@/components/ui/CMSLink'
import { clientIp } from '@/lib/clientIp'
import { createNonce, pageCsp } from '@/lib/security/csp'

const h = (init: Record<string, string>) => new Headers(init)

describe('client address for rate limiting', () => {
  afterEach(() => {
    delete process.env.TRUST_PROXY
    delete process.env.TRUST_PROXY_HOPS
  })

  it('ignores client-supplied headers unless a trusted proxy is configured', () => {
    expect(clientIp(h({ 'x-real-ip': '1.2.3.4', 'x-forwarded-for': '1.2.3.4' }))).toBeNull()
  })

  it('takes the address appended by the trusted proxy, not a spoofed first entry', () => {
    process.env.TRUST_PROXY = 'true'
    expect(clientIp(h({ 'x-forwarded-for': '6.6.6.6, 203.0.113.7' }))).toBe('203.0.113.7')
    process.env.TRUST_PROXY_HOPS = '2'
    expect(clientIp(h({ 'x-forwarded-for': '6.6.6.6, 203.0.113.7, 10.0.0.2' }))).toBe('203.0.113.7')
  })

  it('rejects malformed addresses', () => {
    process.env.TRUST_PROXY = 'true'
    expect(clientIp(h({ 'x-forwarded-for': '<script>' }))).toBeNull()
    expect(clientIp(h({}))).toBeNull()
  })
})

describe('link URLs', () => {
  it('allows site paths, anchors and web/mail/phone links', () => {
    for (const ok of [
      '/services',
      '#enquiry',
      '?page=2',
      'https://example.com',
      'mailto:a@b.co',
      'tel:+919980168193',
    ])
      expect(safeHref(ok)).toBe(ok)
  })
  it('drops script and protocol-relative URLs', () => {
    for (const bad of [
      'javascript:alert(1)',
      ' JavaScript:alert(1)',
      'data:text/html,x',
      'vbscript:x',
      '//evil.example',
    ])
      expect(safeHref(bad)).toBeNull()
  })
})

describe('content security policy', () => {
  it('binds scripts to a fresh nonce and never allows inline scripts on pages', () => {
    const a = createNonce()
    const b = createNonce()
    expect(a).not.toBe(b)
    const policy = pageCsp(a)
    expect(policy).toContain(`'nonce-${a}'`)
    expect(policy).toContain("'strict-dynamic'")
    expect(policy.split(';').find((d) => d.trim().startsWith('script-src'))).not.toContain(
      "'unsafe-inline'",
    )
  })
})
