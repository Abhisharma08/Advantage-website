/**
 * Screenshots of every unique page on the live source site (reference for design alignment).
 * Usage: SOURCE_RESOLVE_IP=180.149.242.86 tsx scripts/qa/source-screenshots.ts
 * Output: data/source/screenshots/{desktop,mobile}/*.png (git-ignored)
 */
import { existsSync } from 'node:fs'
import { mkdir, readFile } from 'node:fs/promises'
import path from 'node:path'

import { chromium, devices } from '@playwright/test'

const ORIGIN = 'https://advanintegrated.in'
const OUT = path.resolve('data/source/screenshots')
const ip = process.env.SOURCE_RESOLVE_IP
const MOBILE_PATHS = ['/', '/about', '/services', '/metro-advertising', '/brand-activation-services', '/our-work', '/client', '/contact', '/blog', '/blog/metro-branding-bengaluru']

const extracted = JSON.parse(await readFile('data/source/extracted.json', 'utf8')) as { pages: Array<{ path: string }> }
const paths = extracted.pages.map((p) => p.path)
await mkdir(path.join(OUT, 'desktop'), { recursive: true })
await mkdir(path.join(OUT, 'mobile'), { recursive: true })

const browser = await chromium.launch({ args: ip ? [`--host-resolver-rules=MAP advanintegrated.in ${ip}`] : [] })
const name = (p: string) => (p === '/' ? 'home' : decodeURIComponent(p).slice(1).replace(/[^\w-]+/g, '_')).slice(0, 120)

async function shoot(ctxOpts: Parameters<typeof browser.newContext>[0], list: string[], dir: string) {
  const ctx = await browser.newContext({ ...ctxOpts, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  let ok = 0
  for (const p of list) {
    const file = path.join(OUT, dir, `${name(p)}.png`)
    if (existsSync(file)) {
      ok++
      continue // resumable
    }
    try {
      await page.goto(ORIGIN + encodeURI(p), { waitUntil: 'load', timeout: 120_000 })
      await page.waitForTimeout(2500)
      // Hide the loading overlay and force lazy/animated content visible.
      await page.addStyleTag({ content: '#page_loader,.onloadpage,.modal,.modal-backdrop,.grecaptcha-badge{display:none!important}body{overflow:auto!important}.wow{visibility:visible!important;animation:none!important}' })
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 700) {
          window.scrollTo(0, y)
          await new Promise((r) => setTimeout(r, 120))
        }
        window.scrollTo(0, 0)
      })
      await page.waitForTimeout(800)
      await page.screenshot({ path: file, fullPage: true })
      ok++
    } catch (err) {
      console.log(`[shots] ${dir} ${p}: ${err instanceof Error ? err.message.split('\n')[0] : err}`)
    }
  }
  await ctx.close()
  console.log(`[shots] ${dir}: ${ok}/${list.length}`)
}

await shoot({ viewport: { width: 1440, height: 900 } }, paths, 'desktop')
await shoot({ ...devices['Pixel 5'] }, MOBILE_PATHS, 'mobile')
await browser.close()
