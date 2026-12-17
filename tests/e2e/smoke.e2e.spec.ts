import { expect, test } from '@playwright/test'

/** CI smoke checks against a production build seeded with `pnpm seed:bootstrap` (no media binaries). */
test('core routes, redirects, sitemap and health', async ({ request, page }) => {
  expect((await request.get('/healthz')).status()).toBe(200)
  for (const p of ['/', '/services', '/metro-advertising', '/blog', '/blog/metro-branding-bengaluru', '/contact']) {
    const r = await request.get(p)
    expect(r.status(), p).toBe(200)
  }
  const variant = await request.get('/Metro-Advertising/', { maxRedirects: 0 })
  expect(variant.status()).toBe(308)
  expect(variant.headers().location).toMatch(/\/metro-advertising$/)
  expect((await request.get('/no-such-page', { maxRedirects: 0 })).status()).toBe(404)
  expect(await (await request.get('/sitemap.xml')).text()).toContain('/blog/best-fos-agency-in-India</loc>')
  await page.goto('/')
  await expect(page.locator('h1')).toHaveCount(1)
  expect((await request.post('/api/enquiry', { headers: { 'content-type': 'application/json' }, data: { formKey: 'enquiry' } })).status()).toBe(400)
})
