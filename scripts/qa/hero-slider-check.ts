/** Hero slider QA: screenshots of each slide (desktop + mobile), controls, a11y semantics, reduced motion. */
import { chromium, devices } from '@playwright/test'

const BASE = process.argv[2] ?? 'http://localhost:3000'
const OUT = process.argv[3] ?? 'data/reports/hero'
const b = await chromium.launch()
const problems: string[] = []
const check = (cond: boolean, msg: string) => !cond && problems.push(msg)

for (const [name, ctxOpts] of [
  ['desktop', { viewport: { width: 1440, height: 900 } }],
  ['mobile', { ...devices['Pixel 5'] }],
] as const) {
  const ctx = await b.newContext(ctxOpts)
  const p = await ctx.newPage()
  await p.goto(BASE + '/', { waitUntil: 'networkidle' })
  const carousel = p.locator('[aria-roledescription="carousel"]')
  check((await carousel.count()) === 1, `${name}: carousel missing`)
  check((await p.locator('h1').count()) === 1, `${name}: expected exactly one h1`)
  const slides = carousel.locator('[aria-roledescription="slide"]')
  const n = await slides.count()
  check(n === 4, `${name}: expected 4 slides, got ${n}`)
  check((await p.locator('[id$="-slides"]').getAttribute('aria-live')) === 'off', `${name}: live region should be off while rotating`)
  for (let i = 0; i < n; i++) {
    const visible = slides.nth(i)
    check((await visible.getAttribute('aria-hidden')) === 'false', `${name}: slide ${i + 1} not active when expected`)
    await p.mouse.move(5, 5) // keep hover from pausing screenshots unrealistically
    await p.waitForTimeout(800)
    await p.screenshot({ path: `${OUT}-${name}-${i + 1}.png` })
    if (i < n - 1) await p.getByRole('button', { name: 'Next slide' }).click()
  }
  check((await p.locator('[id$="-slides"]').getAttribute('aria-live')) === 'polite', `${name}: live region should be polite after manual control`)
  await p.getByRole('button', { name: 'Next slide' }).click()
  check((await slides.nth(0).getAttribute('aria-hidden')) === 'false', `${name}: next should wrap to slide 1`)
  await p.getByRole('button', { name: 'Previous slide' }).click()
  check((await slides.nth(n - 1).getAttribute('aria-hidden')) === 'false', `${name}: previous should wrap to last slide`)
  await p.getByRole('button', { name: /^Slide 2:/ }).click()
  check((await slides.nth(1).getAttribute('aria-hidden')) === 'false', `${name}: picker should select slide 2`)
  // Inactive slide links must not be focusable.
  const focusableHidden = await slides.nth(0).locator('a').evaluateAll((els) => els.filter((e) => (e as HTMLElement).closest('[inert]')).length)
  check(focusableHidden > 0, `${name}: inactive slides should be inert`)
  await p.getByRole('button', { name: 'Stop automatic slide show' }).click()
  check((await p.getByRole('button', { name: 'Start automatic slide show' }).count()) === 1, `${name}: pause toggle failed`)
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  check(overflow <= 1, `${name}: horizontal overflow ${overflow}`)
  await ctx.close()
}

// Reduced motion: never auto-rotates, no rotation control.
const rm = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
const rp = await rm.newPage()
await rp.goto(BASE + '/', { waitUntil: 'networkidle' })
check((await rp.getByRole('button', { name: /automatic slide show/ }).count()) === 0, 'reduced motion: rotation control should be hidden')
await rp.waitForTimeout(8000)
check((await rp.locator('[aria-roledescription="slide"]').nth(0).getAttribute('aria-hidden')) === 'false', 'reduced motion: slide changed automatically')
await rm.close()

// Autoplay advances when not hovered/focused.
const ap = await b.newContext({ viewport: { width: 1440, height: 900 } })
const app = await ap.newPage()
await app.goto(BASE + '/', { waitUntil: 'networkidle' })
await app.mouse.move(5, 880)
await app.waitForTimeout(7600)
check((await app.locator('[aria-roledescription="slide"]').nth(1).getAttribute('aria-hidden')) === 'false', 'autoplay: did not advance after the interval')
await ap.close()

await b.close()
console.log(problems.length ? `PROBLEMS:\n${problems.join('\n')}` : 'Hero slider OK (desktop + mobile, controls, inert slides, live region, reduced motion, autoplay)')
