/** Responsive QA screenshots (360 / 768 / 1440) for key templates. Usage: tsx scripts/qa/screenshots.ts [baseUrl] */
import { mkdir } from 'node:fs/promises'
import { chromium } from '@playwright/test'

const BASE = process.argv[2] ?? 'http://localhost:3000'
const PAGES = ['/', '/services', '/metro-advertising', '/brand-activation-services', '/our-work', '/blog', '/blog/metro-branding-bengaluru', '/contact', '/about']
const WIDTHS = [360, 768, 1440]
const OUT = process.env.SCREENSHOT_DIR ?? 'data/reports/screenshots'

await mkdir(OUT, { recursive: true })
const browser = await chromium.launch()
const overflow: string[] = []
for (const width of WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
  for (const p of PAGES) {
    await page.goto(`${BASE}${p}`, { waitUntil: 'networkidle', timeout: 120_000 })
    const scrollW = await page.evaluate(() => document.documentElement.scrollWidth)
    if (scrollW > width + 1) overflow.push(`${p} @${width}: scrollWidth ${scrollW}`)
    const name = `${p === '/' ? 'home' : p.slice(1).replace(/\//g, '_')}-${width}.png`
    await page.screenshot({ path: `${OUT}/${name}`, fullPage: process.env.FULL === '1' })
  }
  await page.close()
}
await browser.close()
console.log(overflow.length ? `Horizontal overflow:\n${overflow.join('\n')}` : 'No horizontal overflow at 360/768/1440.')
