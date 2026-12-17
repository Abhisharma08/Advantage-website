/** Captures admin screenshots for docs/EDITOR-GUIDE.md using a temporary account (deleted afterwards). */
import { randomBytes } from 'node:crypto'

import config from '@payload-config'
import { chromium } from '@playwright/test'
import { getPayload } from 'payload'

const BASE = process.argv[2] ?? 'http://localhost:3000'
const OUT = 'docs/images'
const payload = await getPayload({ config })
const email = `docs-${Date.now()}@test.local`
const password = randomBytes(18).toString('base64url')
const user = await payload.create({ collection: 'users', data: { email, password, name: 'Docs capture', roles: ['admin'], active: true }, overrideAccess: true })
const home = (await payload.find({ collection: 'pages', where: { isHome: { equals: true } }, limit: 1, overrideAccess: true })).docs[0]
const metro = (await payload.find({ collection: 'services', where: { slug: { equals: 'metro-advertising' } }, limit: 1, overrideAccess: true })).docs[0]
try {
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await page.goto(`${BASE}/admin/login`)
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password').fill(password)
  await page.getByRole('button', { name: /login/i }).click()
  await page.waitForURL(/\/admin$/)
  await page.waitForTimeout(1500)
  const shots: Array<[string, string]> = [
    ['dashboard', '/admin'],
    ['pages-list', '/admin/collections/pages'],
    ['home-sections', `/admin/collections/pages/${home?.id}`],
    ['service-edit', `/admin/collections/services/${metro?.id}`],
    ['redirects', '/admin/collections/redirects'],
    ['site-settings', '/admin/globals/site-settings'],
    ['header-navigation', '/admin/globals/header'],
    ['leads', '/admin/collections/form-submissions'],
  ]
  for (const [name, url] of shots) {
    await page.goto(`${BASE}${url}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1200)
    await page.screenshot({ path: `${OUT}/admin-${name}.png` })
  }
  // Live preview: toggled from the edit view; the iframe loads /next/preview (session-checked).
  await page.goto(`${BASE}/admin/collections/services/${metro?.id}`, { waitUntil: 'networkidle' })
  const toggle = page.locator('button[aria-label*="preview" i], button[title*="preview" i], .live-preview-toggler, [id*="live-preview" i]').first()
  await toggle.click()
  const frame = page.frameLocator('iframe').first()
  await frame.locator('h1').first().waitFor({ timeout: 60_000 })
  const banner = await frame.getByText('Preview mode').count()
  console.log(`live preview iframe rendered; draft banner present: ${banner > 0}`)
  await page.waitForTimeout(1500)
  await page.screenshot({ path: `${OUT}/admin-live-preview.png` })
  await browser.close()
} finally {
  await payload.delete({ collection: 'users', id: user.id, overrideAccess: true })
}
console.log('saved admin screenshots to', OUT)
process.exit(0)
