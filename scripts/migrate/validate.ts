/**
 * Post-import validation & reconciliation (master prompt §3, §10, §16).
 *
 *   pnpm migrate:validate                                  → database checks only
 *   pnpm migrate:validate -- --base-url=http://localhost:3000 → + live HTTP checks
 *
 * Writes data/reports/migration-report.md and migration-report.json.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import config from '@payload-config'
import * as cheerio from 'cheerio'
import { getPayload } from 'payload'

import { encodePathForUrl, normalizedKey } from '../../src/lib/routing/normalize'
import type { ExtractedPage } from './extract'
import { KNOWN_ARTICLE_PATHS, KNOWN_NAV_PATHS } from './lib/known-urls'

const DATA = path.resolve(process.cwd(), 'data/source')
const REPORTS = path.resolve(process.cwd(), 'data/reports')
const baseArg = process.argv.find((a) => a.startsWith('--base-url='))
const BASE = baseArg ? baseArg.split('=')[1]!.replace(/\/$/, '') : null

type Check = { path: string; ok: boolean; detail: string }

async function http(pathname: string) {
  const res = await fetch(`${BASE}${encodePathForUrl(pathname)}`, { redirect: 'manual', signal: AbortSignal.timeout(60_000) })
  return res
}

const payload = await getPayload({ config })
const extracted = JSON.parse(await readFile(path.join(DATA, 'extracted.json'), 'utf8')) as { pages: ExtractedPage[]; variants: Array<{ requested: string; canonical: string; via: string }> }
const crawl = JSON.parse(await readFile(path.join(DATA, 'crawl-manifest.json'), 'utf8')) as { totals: Record<string, number>; sitemap: { entries: Array<{ loc: string }> }; records: Array<{ requestedPath: string; status: number | null; error: string | null }> }
const media = JSON.parse(await readFile(path.join(DATA, 'media-manifest.json'), 'utf8')) as { totals: Record<string, number>; entries: Record<string, { status: string; url: string; error?: string }> }

const routes = await payload.find({ collection: 'route-registry', limit: 5000, depth: 0, overrideAccess: true })
const routeByKey = new Map(routes.docs.map((r) => [r.normalizedKey, r]))
const migrations = await payload.find({ collection: 'migration-records', limit: 5000, depth: 0, overrideAccess: true })
const redirects = await payload.find({ collection: 'redirects', limit: 5000, depth: 0, overrideAccess: true })

const db: Check[] = []
// 1. every extracted (legacy) page owns its exact legacy path
for (const p of extracted.pages) {
  const r = routeByKey.get(normalizedKey(p.path))
  db.push({
    path: p.path,
    ok: Boolean(r && r.published && r.path === p.path),
    detail: !r ? 'missing from route registry' : !r.published ? 'not published' : r.path !== p.path ? `path differs (${r.path})` : `${r.ownerCollection}#${r.ownerId}`,
  })
}
// 2. article dates preserved
const posts = await payload.find({ collection: 'posts', limit: 500, depth: 0, overrideAccess: true })
const dateChecks: Check[] = []
for (const p of extracted.pages.filter((x) => x.type === 'post')) {
  const post = posts.docs.find((d) => d.path === p.path)
  const ok = Boolean(post && p.post?.publishedAt && post.publishedAt && new Date(post.publishedAt).toISOString().slice(0, 10) === p.post.publishedAt.slice(0, 10))
  dateChecks.push({ path: p.path, ok, detail: post ? `${post.publishedAt?.slice(0, 10)} vs source ${p.post?.publishedAt?.slice(0, 10)}` : 'post missing' })
}
const coverMissing = posts.docs.filter((d) => !d.coverImage).map((d) => d.path)
// 3. old sitemap reconciliation
const sitemapPaths = crawl.sitemap.entries.map((e) => new URL(e.loc).pathname || '/').filter((p) => !p.endsWith('.pdf'))
const sitemapMissing = sitemapPaths.filter((p) => !routeByKey.get(normalizedKey(decodeURIComponent(p)))?.published)
const newNotInOldSitemap = routes.docs.filter((r) => r.published && !sitemapPaths.some((p) => normalizedKey(decodeURIComponent(p)) === r.normalizedKey)).map((r) => r.path)
// 4. appendix checklist
const appendix = [...KNOWN_NAV_PATHS, ...KNOWN_ARTICLE_PATHS]
const appendixUnresolved = appendix.filter((p) => {
  const key = normalizedKey(p)
  return !routeByKey.get(key)?.published && !redirects.docs.some((r) => r.fromKey === key && r.active)
})

// 5. live HTTP checks
const httpChecks: Check[] = []
const variantChecks: Check[] = []
let sitemapCheck: Check | null = null
if (BASE) {
  for (const r of routes.docs.filter((x) => x.published)) {
    try {
      const res = await http(r.path)
      const html = await res.text()
      const $ = cheerio.load(html)
      const h1 = $('h1').length
      const title = $('title').text().trim()
      const canonical = $('link[rel="canonical"]').attr('href') ?? ''
      const robots = $('meta[name="robots"]').attr('content') ?? ''
      const canonicalOk = canonical ? normalizedKey(new URL(canonical).pathname) === r.normalizedKey || r.noindex : false
      const problems = [
        res.status !== 200 && `status ${res.status}`,
        h1 !== 1 && `${h1} h1`,
        !title && 'no title',
        !canonicalOk && `canonical ${canonical || 'missing'}`,
        !$('meta[name="description"]').attr('content') && 'no meta description',
      ].filter(Boolean)
      httpChecks.push({ path: r.path, ok: problems.length === 0, detail: problems.join('; ') || `${res.status} · “${title.slice(0, 70)}” · robots=${robots || 'default'}` })
    } catch (err) {
      httpChecks.push({ path: r.path, ok: false, detail: err instanceof Error ? err.message : String(err) })
    }
  }
  const variants = [...extracted.variants.map((v) => ({ from: v.requested, to: v.canonical })), { from: '/Contact', to: '/contact' }, { from: '/mall-activation-services/', to: '/mall-activation-services' }, { from: '/METRO-ADVERTISING', to: '/metro-advertising' }]
  const seen = new Set<string>()
  for (const v of variants) {
    if (seen.has(v.from)) continue
    seen.add(v.from)
    try {
      const res = await fetch(`${BASE}${v.from.includes('%') ? v.from : encodeURI(v.from)}`, { redirect: 'manual' })
      if (res.status === 200) {
        // Encoded/literal variants of the same path are the same URL to the server.
        variantChecks.push({ path: v.from, ok: decodeURIComponent(v.from) === v.to, detail: `200 (same resource as ${v.to})` })
        continue
      }
      const loc = res.headers.get('location') ?? ''
      const target = loc ? decodeURIComponent(new URL(loc, BASE).pathname) : ''
      let hops = 1
      let finalStatus = 0
      if (loc) {
        const second = await fetch(new URL(loc, BASE), { redirect: 'manual' })
        finalStatus = second.status
        if (second.status >= 300 && second.status < 400) hops = 2
      }
      const ok = [301, 308].includes(res.status) && target === v.to && hops === 1 && finalStatus === 200
      variantChecks.push({ path: v.from, ok, detail: `${res.status} → ${target} (${hops} hop, final ${finalStatus})` })
    } catch (err) {
      variantChecks.push({ path: v.from, ok: false, detail: String(err) })
    }
  }
  for (const r of redirects.docs.filter((x) => x.active)) {
    const res = await fetch(`${BASE}${encodePathForUrl(r.from)}`, { redirect: 'manual' })
    variantChecks.push({ path: `${r.from} (redirect record)`, ok: [301, 308].includes(res.status), detail: `${res.status} → ${res.headers.get('location')}` })
  }
  const nf = await fetch(`${BASE}/this-page-does-not-exist-${Date.now()}`, { redirect: 'manual' })
  variantChecks.push({ path: '/unknown-path', ok: nf.status === 404, detail: `status ${nf.status} (must be a real 404, not a redirect to home)` })
  const sm = await fetch(`${BASE}/sitemap.xml`)
  const xml = await sm.text()
  const locs = cheerio.load(xml, { xml: true })('loc').map((_, el) => cheerio.load(el, { xml: true }).text()).get()
  const expected = routes.docs.filter((r) => r.published && !r.noindex).length
  const pageLocs = locs.filter((l) => !l.endsWith('.pdf'))
  sitemapCheck = { path: '/sitemap.xml', ok: sm.status === 200 && pageLocs.length === expected, detail: `${pageLocs.length} page URLs (expected ${expected}), ${locs.length - pageLocs.length} file URLs` }
}

const counts = {
  crawlRequested: crawl.totals.requested,
  crawlHtml200: crawl.totals.html200,
  discoveredUniquePages: extracted.pages.length,
  variantsNormalised: extracted.variants.length,
  publishedRoutes: routes.docs.filter((r) => r.published).length,
  redirects: redirects.docs.length,
  migrationRecords: migrations.totalDocs,
  reviewNeeded: migrations.docs.filter((m) => m.status === 'review').length,
  editorModifiedSkipped: migrations.docs.filter((m) => m.status === 'editorModified').length,
  errors: migrations.docs.filter((m) => m.status === 'error').length,
  mediaDownloaded: media.totals.ok,
  mediaFailed: media.totals.errors + media.totals.rejected,
  unresolvedCrawl: crawl.records.filter((r) => r.error || (r.status ?? 0) >= 400).map((r) => `${r.requestedPath} (${r.status ?? r.error})`),
}

const fail = (list: Check[]) => list.filter((c) => !c.ok)
const sections: string[] = []
sections.push(`# Migration validation report\n\nGenerated: ${new Date().toISOString()}${BASE ? ` · HTTP checks against ${BASE}` : ' · database checks only'}\n`)
sections.push(`## Reconciliation\n\n| Measure | Count |\n|---|---|\n${Object.entries(counts)
  .filter(([, v]) => !Array.isArray(v))
  .map(([k, v]) => `| ${k} | ${v} |`)
  .join('\n')}\n\nUnresolved source URLs: ${counts.unresolvedCrawl.join(', ') || 'none'}\n`)
sections.push(`## Legacy routes owned in the new site\n\n${fail(db).length === 0 ? `All ${db.length} legacy pages resolve to a published document at their exact legacy path.` : fail(db).map((c) => `- ❌ ${c.path}: ${c.detail}`).join('\n')}\n`)
sections.push(`## Appendix checklist (${appendix.length} URLs)\n\n${appendixUnresolved.length ? appendixUnresolved.map((p) => `- ❌ ${p}`).join('\n') : 'Every appendix URL resolves (directly, via case/slash/encoding normalisation, or via redirect).'}\n`)
sections.push(`## Article dates\n\n${fail(dateChecks).length ? fail(dateChecks).map((c) => `- ❌ ${c.path}: ${c.detail}`).join('\n') : `All ${dateChecks.length} publication dates preserved.`}\n\nArticles without cover image: ${coverMissing.length ? coverMissing.join(', ') : 'none'}\n`)
sections.push(`## Old sitemap vs new routes\n\n- Old sitemap pages missing in new site: ${sitemapMissing.length ? sitemapMissing.join(', ') : 'none'}\n- New published routes not in old sitemap (${newNotInOldSitemap.length}): ${newNotInOldSitemap.join(', ') || 'none'}\n`)
sections.push(`## Media\n\n${Object.entries(media.totals).map(([k, v]) => `- ${k}: ${v}`).join('\n')}\n\nFailed source files:\n${Object.values(media.entries).filter((e) => e.status !== 'ok').map((e) => `- ${e.url} — ${e.error}`).join('\n') || '- none'}\n`)
if (BASE) {
  sections.push(`## HTTP: published pages (${httpChecks.length})\n\n${fail(httpChecks).length ? fail(httpChecks).map((c) => `- ❌ ${c.path}: ${c.detail}`).join('\n') : `All ${httpChecks.length} published pages return 200 with exactly one H1, a title, a meta description and a self-canonical.`}\n`)
  sections.push(`## HTTP: variants & redirects\n\n${variantChecks.map((c) => `- ${c.ok ? '✅' : '❌'} ${c.path}: ${c.detail}`).join('\n')}\n`)
  sections.push(`## HTTP: sitemap\n\n- ${sitemapCheck?.ok ? '✅' : '❌'} ${sitemapCheck?.detail}\n`)
}
const reviewRows = migrations.docs.filter((m) => Array.isArray(m.editorialFlags) && (m.editorialFlags as string[]).length)
sections.push(`## Editorial review queue (${reviewRows.length} records)\n\n${reviewRows
  .map((m) => `- **${m.destinationPath ?? m.sourceKey}** (${m.destinationCollection}): ${(m.editorialFlags as string[]).join(' · ')}`)
  .join('\n')}\n`)

await mkdir(REPORTS, { recursive: true })
await writeFile(path.join(REPORTS, 'migration-report.md'), sections.join('\n'))
await writeFile(path.join(REPORTS, 'migration-report.json'), JSON.stringify({ counts, db, dateChecks, sitemapMissing, newNotInOldSitemap, appendixUnresolved, httpChecks, variantChecks, sitemapCheck }, null, 2))
const failures = fail(db).length + fail(dateChecks).length + appendixUnresolved.length + fail(httpChecks).length + fail(variantChecks).length + (sitemapCheck && !sitemapCheck.ok ? 1 : 0)
console.log(`[validate] ${failures === 0 ? 'PASS' : `FAIL (${failures} problems)`} — see data/reports/migration-report.md`)
console.log('[validate] counts', JSON.stringify({ ...counts, unresolvedCrawl: counts.unresolvedCrawl.length }))
process.exit(failures === 0 ? 0 : 1)
