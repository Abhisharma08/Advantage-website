/**
 * Repeatable Lighthouse lab runs (mobile + desktop) for each template type.
 * Usage: pnpm test:lighthouse [baseUrl]   (run against a production build: pnpm build && pnpm start)
 * Lab results only — field data (CrUX/RUM) must be monitored separately in production.
 */
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { chromium } from '@playwright/test'

const BASE = process.argv[2] ?? 'http://localhost:3000'
const TEMPLATES: Array<[string, string]> = [
  ['home', '/'],
  ['hub', '/services'],
  ['service', '/metro-advertising'],
  ['case/work', '/our-work'],
  ['blog index', '/blog'],
  ['article', '/blog/metro-branding-bengaluru'],
  ['contact', '/contact'],
]
const OUT = path.resolve('data/reports/lighthouse')
const chromePath = chromium.executablePath()

await mkdir(OUT, { recursive: true })
type Row = { template: string; path: string; form: string; perf: number; a11y: number; bp: number; seo: number; lcp: number; cls: number; tbt: number }
const rows: Row[] = []
for (const form of ['mobile', 'desktop'] as const) {
  for (const [template, p] of TEMPLATES) {
    const file = path.join(OUT, `${template.replace(/\W+/g, '-')}-${form}.json`)
    const args = [
      'lighthouse',
      `${BASE}${p}`,
      '--quiet',
      '--output=json',
      `--output-path=${file}`,
      '--only-categories=performance,accessibility,best-practices,seo',
      '--chrome-flags=--headless=new --no-sandbox',
      ...(form === 'desktop' ? ['--preset=desktop'] : []),
    ]
    execFileSync('npx', args, { stdio: 'inherit', env: { ...process.env, CHROME_PATH: chromePath } })
    const r = JSON.parse(await readFile(file, 'utf8'))
    rows.push({
      template,
      path: p,
      form,
      perf: Math.round(r.categories.performance.score * 100),
      a11y: Math.round(r.categories.accessibility.score * 100),
      bp: Math.round(r.categories['best-practices'].score * 100),
      seo: Math.round(r.categories.seo.score * 100),
      lcp: r.audits['largest-contentful-paint'].numericValue,
      cls: r.audits['cumulative-layout-shift'].numericValue,
      tbt: r.audits['total-blocking-time'].numericValue,
    })
  }
}
const md = [
  `# Lighthouse lab results\n\nRun: ${new Date().toISOString()} · Target: ${BASE} (local production build) · Lighthouse ${JSON.parse(await readFile('node_modules/lighthouse/package.json', 'utf8')).version}\n`,
  'Lab measurements on a developer machine (simulated throttling for mobile). They are not field data and not a ranking guarantee.\n',
  '| Template | Path | Form | Perf | A11y | Best pr. | SEO | LCP (s) | CLS | TBT (ms) |',
  '|---|---|---|---|---|---|---|---|---|---|',
  ...rows.map((r) => `| ${r.template} | ${r.path} | ${r.form} | ${r.perf} | ${r.a11y} | ${r.bp} | ${r.seo} | ${(r.lcp / 1000).toFixed(2)} | ${r.cls.toFixed(3)} | ${Math.round(r.tbt)} |`),
  '\nNote: SEO scores reflect `noindex` on non-production environments (SITE_ALLOW_INDEXING=false), which Lighthouse penalises by design.',
].join('\n')
await writeFile(path.resolve('data/reports/lighthouse.md'), md)
console.log(md)
