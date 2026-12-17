/** Screenshots + geometry checks for the services mega menu (desktop widths) and the mobile menu. */
import { chromium, devices } from '@playwright/test'

const BASE = process.argv[2] ?? 'http://localhost:3000'
const OUT = process.argv[3] ?? 'data/reports/menu'
const b = await chromium.launch()
const problems: string[] = []
for (const width of [1024, 1280, 1440, 1920]) {
  const p = await b.newPage({ viewport: { width, height: 900 } })
  await p.goto(`${BASE}/metro-advertising`, { waitUntil: 'networkidle' })
  const btn = p.getByRole('button', { name: 'Services' })
  await btn.click()
  const panel = p.locator(`#${await btn.getAttribute('aria-controls')}`.replace(/:/g, '\\:'))
  await panel.waitFor({ state: 'visible' })
  const box = await panel.boundingBox()
  const header = await p.locator('header').first().boundingBox()
  if (!box || box.x < -1 || box.x + box.width > width + 1) problems.push(`${width}: panel outside viewport (${JSON.stringify(box)})`)
  const scrollW = await p.evaluate(() => document.documentElement.scrollWidth)
  if (scrollW > width + 1) problems.push(`${width}: horizontal overflow ${scrollW}`)
  const headerOverflow = await p.evaluate(() => {
    const h = document.querySelector('header > div') as HTMLElement
    return h.scrollWidth - h.clientWidth
  })
  if (headerOverflow > 1) problems.push(`${width}: header content overflows by ${headerOverflow}px`)
  await p.screenshot({ path: `${OUT}-${width}.png` })
  await p.keyboard.press('Escape')
  if (await panel.isVisible()) problems.push(`${width}: Escape did not close`)
  if (!(await btn.evaluate((el) => el === document.activeElement))) problems.push(`${width}: focus not returned to button`)
  void header
  await p.close()
}
for (const device of ['iPhone SE', 'Pixel 5', 'iPad Mini'] as const) {
  const ctx = await b.newContext({ ...devices[device] })
  const p = await ctx.newPage()
  await p.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  const menu = p.getByRole('button', { name: 'Menu' })
  if (!(await menu.isVisible())) {
    problems.push(`${device}: no mobile menu button (desktop nav at ${p.viewportSize()?.width}px)`)
  } else {
    await menu.click()
    const mnav = p.getByRole('navigation', { name: 'Main (mobile)' })
    await mnav.locator('summary', { hasText: 'Services' }).first().click()
    await mnav.locator('summary', { hasText: 'Outdoor Ads' }).click()
    await p.waitForTimeout(300)
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (overflow > 1) problems.push(`${device}: overflow ${overflow}px with menu open`)
    await p.screenshot({ path: `${OUT}-${device.replace(/\s/g, '-')}.png` })
  }
  await ctx.close()
}
await b.close()
console.log(problems.length ? `PROBLEMS:\n${problems.join('\n')}` : 'Menu OK at 1024/1280/1440/1920 and iPhone SE/Pixel 5/iPad Mini')
