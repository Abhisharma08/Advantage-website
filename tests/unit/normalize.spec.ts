import { describe, expect, it } from 'vitest'

import { canonicalizePath, encodePathForUrl, InvalidPathError, isReservedPath, joinPath, normalizedKey } from '@/lib/routing/normalize'

describe('path normalisation', () => {
  it('removes trailing slashes, duplicate slashes, query and fragment', () => {
    expect(canonicalizePath('/mall-activation-services/')).toBe('/mall-activation-services')
    expect(canonicalizePath('//blog//x/?a=1#top')).toBe('/blog/x')
    expect(canonicalizePath('/')).toBe('/')
    expect(canonicalizePath('https://advanintegrated.in/Contact')).toBe('/Contact')
  })

  it('preserves legacy case but keys are case-insensitive', () => {
    expect(canonicalizePath('/blog/best-fos-agency-in-India')).toBe('/blog/best-fos-agency-in-India')
    expect(normalizedKey('/Contact')).toBe('/contact')
  })

  it('treats encoded and literal unicode variants as the same path', () => {
    const literal = '/blog/two-brands-two-strategies-how-in-store-branding-can-make—or-break—your-retail-success'
    const encoded = '/blog/two-brands-two-strategies-how-in-store-branding-can-make%E2%80%94or-break%E2%80%94your-retail-success'
    expect(normalizedKey(encoded)).toBe(normalizedKey(literal))
    expect(encodePathForUrl(literal)).toBe(encoded)
  })

  it('rejects traversal and unsafe characters', () => {
    expect(() => canonicalizePath('/a/../admin')).toThrow(InvalidPathError)
    expect(() => canonicalizePath('/a<script>')).toThrow(InvalidPathError)
    expect(() => canonicalizePath('/a\u0000b')).toThrow(InvalidPathError)
  })

  it('identifies reserved system routes', () => {
    for (const p of ['/admin', '/admin/x', '/api/users', '/API', '/sitemap.xml', '/robots.txt', '/next/preview', '/healthz']) expect(isReservedPath(p)).toBe(true)
    for (const p of ['/about', '/apis-guide', '/administration-services']) expect(isReservedPath(p)).toBe(false)
  })

  it('joins segments', () => {
    expect(joinPath('/blog', 'x')).toBe('/blog/x')
    expect(joinPath('', 'about')).toBe('/about')
  })
})
