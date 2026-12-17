import { chromium } from '@playwright/test'
import sharp from 'sharp'
const out = '/private/tmp/claude-501/s/468702663044/scratchpad/ours/'
const b = await chromium.launch()
for (const [vw, tag] of [[1440, 'd'], [390, 'm']]) {
  const p = await b.newPage({ viewport: { width: vw, height: 900 } })
  for (const u of process.argv.slice(2)) {
    await p.goto('http://localhost:3000' + u, { waitUntil: 'networkidle' })
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)) } window.scrollTo(0, 0) })
    await p.waitForTimeout(400)
    const name = tag + u.replace(/\//g, '_')
    await sharp(await p.screenshot({ fullPage: true })).resize({ width: tag === 'd' ? 720 : 390 }).toFile(out + name + '.png')
    console.log(name, await p.evaluate(() => document.body.scrollHeight))
  }
  await p.close()
}
await b.close()
