/** Full-page visual audit screenshots at 1440 and 390 px. Usage: tsx scripts/qa/visual-audit.ts <outDir> [comma-separated paths] */
import { chromium } from '@playwright/test'
const out = process.argv[2]; const base = 'http://localhost:3000'
const pages = (process.argv[3] ?? '/,/services,/metro-advertising,/brand-activation-services,/our-work,/blog,/blog/metro-branding-bengaluru,/contact,/about,/client').split(',')
const b = await chromium.launch()
for (const w of [1440, 390]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 })
  for (const u of pages) {
    await p.goto(base + u, { waitUntil: 'networkidle' })
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)) } window.scrollTo(0, 0) })
    await p.waitForTimeout(400)
    await p.screenshot({ path: `${out}/${(u === '/' ? 'home' : u.slice(1).replace(/\//g, '_'))}-${w}.png`, fullPage: true })
  }
  await p.close()
}
await b.close()
