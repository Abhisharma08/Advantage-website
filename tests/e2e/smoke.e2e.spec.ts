import { expect, test } from '@playwright/test'

/** CI smoke checks against a production build seeded with `pnpm seed:bootstrap` (no media binaries). */
test('core routes, redirects, sitemap and health', async ({ request, page }) => {
  expect((await request.get('/healthz')).status()).toBe(200)
  for (const p of [
    '/',
    '/services',
    '/metro-advertising',
    '/blog',
    '/blog/metro-branding-bengaluru',
    '/contact',
  ]) {
    const r = await request.get(p)
    expect(r.status(), p).toBe(200)
  }
  const variant = await request.get('/Metro-Advertising/', { maxRedirects: 0 })
  expect(variant.status()).toBe(308)
  expect(variant.headers().location).toMatch(/\/metro-advertising$/)
  expect((await request.get('/no-such-page', { maxRedirects: 0 })).status()).toBe(404)
  expect(await (await request.get('/sitemap.xml')).text()).toContain(
    '/blog/best-fos-agency-in-India</loc>',
  )
  await page.goto('/')
  await expect(page.locator('h1')).toHaveCount(1)
  expect(
    (
      await request.post('/api/enquiry', {
        headers: { 'content-type': 'application/json' },
        data: { formKey: 'enquiry' },
      })
    ).status(),
  ).toBe(400)
})

test('security headers and hostile requests', async ({ request, baseURL }) => {
  const res = await request.get('/')
  const csp = res.headers()['content-security-policy'] ?? ''
  expect(csp).toMatch(/script-src [^;]*'nonce-[^']+'/)
  expect(csp.split(';').find((d) => d.trim().startsWith('script-src'))).not.toContain(
    "'unsafe-inline'",
  )
  expect(res.headers()['content-security-policy-report-only']).toBeUndefined()
  // Malformed or hostile paths are rejected, never a server error.
  for (const p of ['/%5Cevil.example/', '/x/%5C/', '/%E0%A4%A', '/..%2f..%2fetc%2fpasswd']) {
    const r = await request.get(p, { maxRedirects: 0 })
    expect([400, 404], p).toContain(r.status())
  }
  // Redirects never leave the site.
  for (const p of ['//evil.example/', '/%5Cevil.example']) {
    // Prefix the origin so '//evil.example/' stays a path on this site, not another host.
    const r = await request.get(`${baseURL}${p}`, { maxRedirects: 0 })
    const location = r.headers().location
    if (location) expect(new URL(location, 'http://site.test').host, p).not.toContain('evil.example')
  }
})
