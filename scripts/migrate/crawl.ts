/**
 * Source crawler for https://advanintegrated.in/
 *
 * - Respects robots.txt (checked before crawling; disallowed paths are skipped).
 * - Seeds: homepage, XML sitemap, known navigation/article URLs (master prompt appendix).
 * - Follows same-host HTML links breadth-first with conservative concurrency.
 * - Records redirect chains manually, status, content type, hash and raw HTML.
 * - Retries with bounded exponential backoff; unresolved items are reported.
 *
 * Usage: pnpm migrate:crawl [--max=400]
 * Output: data/source/crawl-manifest.json and data/source/raw/*.html
 */
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import * as cheerio from 'cheerio'

import { canonicalizePath, normalizedKey } from '../../src/lib/routing/normalize'
import { KNOWN_ARTICLE_PATHS, KNOWN_NAV_PATHS } from './lib/known-urls'

const ORIGIN = 'https://advanintegrated.in'
const USER_AGENT = 'Mozilla/5.0 (compatible; ADVantageSiteMigration/1.0; authorised content migration)'
const CONCURRENCY = 2
const DELAY_MS = 400
const TIMEOUT_MS = 30_000
const MAX_RETRIES = 3
const OUT_DIR = path.resolve(process.cwd(), 'data/source')
const RAW_DIR = path.join(OUT_DIR, 'raw')

const maxArg = process.argv.find((a) => a.startsWith('--max='))
const MAX_URLS = maxArg ? Number(maxArg.split('=')[1]) : 400

export type CrawlRecord = {
  requestedUrl: string
  requestedPath: string
  normalizedKey: string
  discoveredFrom: string[]
  status: number | null
  redirectChain: Array<{ from: string; to: string; status: number }>
  finalUrl: string | null
  contentType: string | null
  bytes: number
  sha256: string | null
  rawFile: string | null
  fetchedAt: string
  error: string | null
  kind: 'html' | 'asset' | 'external' | 'skipped'
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

function rawFileName(p: string): string {
  const base = p === '/' ? 'home' : p.replace(/^\//, '').replace(/[^\p{L}\p{N}._-]+/gu, '_')
  const hash = createHash('sha1').update(p).digest('hex').slice(0, 8)
  return `${base.slice(0, 150)}.${hash}.html`
}

async function fetchManual(url: string): Promise<Response> {
  let lastErr: unknown
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const res = await fetch(url, {
        redirect: 'manual',
        headers: { 'user-agent': USER_AGENT, accept: 'text/html,application/xhtml+xml,*/*;q=0.8' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      if (res.status >= 500 || res.status === 429) {
        lastErr = new Error(`HTTP ${res.status}`)
      } else {
        return res
      }
    } catch (err) {
      lastErr = err
    }
    await sleep(1000 * 2 ** attempt)
  }
  throw lastErr instanceof Error ? lastErr : new Error(String(lastErr))
}

function parseRobots(text: string): string[] {
  const disallow: string[] = []
  let applies = false
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, '').trim()
    const [k, ...rest] = line.split(':')
    const v = rest.join(':').trim()
    if (!k) continue
    if (/^user-agent$/i.test(k)) applies = v === '*'
    else if (applies && /^disallow$/i.test(k) && v) disallow.push(v)
  }
  return disallow
}

function isAssetPath(p: string): boolean {
  return /\.(pdf|jpe?g|png|gif|webp|svg|mp4|webm|css|js|ico|zip|docx?|xlsx?)$/i.test(p)
}

async function main() {
  await mkdir(RAW_DIR, { recursive: true })

  const robotsRes = await fetchManual(`${ORIGIN}/robots.txt`)
  const robotsText = robotsRes.ok ? await robotsRes.text() : ''
  const disallow = parseRobots(robotsText)
  const allowed = (p: string) => !disallow.some((d) => p.startsWith(d))
  console.log(`[crawl] robots.txt disallow rules: ${disallow.length ? disallow.join(', ') : 'none'}`)

  const sitemapRes = await fetchManual(`${ORIGIN}/sitemap.xml`)
  const sitemapXml = await sitemapRes.text()
  await writeFile(path.join(OUT_DIR, 'sitemap.xml'), sitemapXml)
  const $sm = cheerio.load(sitemapXml, { xml: true })
  const sitemapEntries = $sm('url')
    .map((_, el) => ({
      loc: $sm(el).find('loc').text().trim(),
      lastmod: $sm(el).find('lastmod').text().trim() || null,
    }))
    .get()
  console.log(`[crawl] sitemap entries: ${sitemapEntries.length}`)

  // Queue keyed by the exact requested path (variants such as /Contact are kept
  // distinct so their behaviour is recorded), deduplicated by exact string.
  const queue: Array<{ path: string; from: string }> = []
  const seen = new Set<string>()
  const records = new Map<string, CrawlRecord>()
  const enqueue = (rawPath: string, from: string) => {
    let p = rawPath
    if (!p.startsWith('/')) return
    p = p.split('#')[0]!
    if (p.includes('?')) return // query variants are not separate content
    const existing = records.get(p)
    if (existing) {
      if (!existing.discoveredFrom.includes(from) && existing.discoveredFrom.length < 5) existing.discoveredFrom.push(from)
      return
    }
    if (seen.has(p)) return
    seen.add(p)
    queue.push({ path: p, from })
  }

  enqueue('/', 'seed:home')
  for (const e of sitemapEntries) {
    try {
      const u = new URL(e.loc)
      enqueue(u.pathname === '' ? '/' : u.pathname, 'seed:sitemap')
    } catch {
      /* ignore malformed */
    }
  }
  for (const p of KNOWN_NAV_PATHS) enqueue(p, 'seed:appendix-nav')
  for (const p of KNOWN_ARTICLE_PATHS) enqueue(p, 'seed:appendix-article')

  const crawlOne = async (item: { path: string; from: string }) => {
    const rec: CrawlRecord = {
      requestedUrl: `${ORIGIN}${item.path}`,
      requestedPath: item.path,
      normalizedKey: (() => {
        try {
          return normalizedKey(item.path)
        } catch {
          return item.path.toLowerCase()
        }
      })(),
      discoveredFrom: [item.from],
      status: null,
      redirectChain: [],
      finalUrl: null,
      contentType: null,
      bytes: 0,
      sha256: null,
      rawFile: null,
      fetchedAt: new Date().toISOString(),
      error: null,
      kind: isAssetPath(item.path) ? 'asset' : 'html',
    }
    records.set(item.path, rec)

    if (!allowed(item.path)) {
      rec.kind = 'skipped'
      rec.error = 'Disallowed by robots.txt'
      return
    }

    try {
      let url = rec.requestedUrl
      for (let hop = 0; hop < 6; hop++) {
        const res = await fetchManual(url)
        if (res.status >= 300 && res.status < 400 && res.headers.get('location')) {
          const to = new URL(res.headers.get('location')!, url).toString()
          rec.redirectChain.push({ from: url, to, status: res.status })
          await res.body?.cancel()
          if (new URL(to).host !== new URL(ORIGIN).host) {
            rec.status = res.status
            rec.finalUrl = to
            rec.kind = 'external'
            return
          }
          url = to
          continue
        }
        rec.status = res.status
        rec.finalUrl = url
        rec.contentType = res.headers.get('content-type')
        if (rec.kind === 'asset' || !rec.contentType?.includes('text/html')) {
          // Assets are only probed here; media/download handles the bytes.
          rec.kind = 'asset'
          rec.bytes = Number(res.headers.get('content-length') ?? 0)
          await res.body?.cancel()
          return
        }
        const html = await res.text()
        rec.bytes = Buffer.byteLength(html)
        rec.sha256 = createHash('sha256').update(html).digest('hex')
        const file = rawFileName(item.path)
        await writeFile(path.join(RAW_DIR, file), html)
        rec.rawFile = `raw/${file}`

        if (res.status === 200) {
          const $ = cheerio.load(html)
          $('a[href]').each((_, a) => {
            const href = ($(a).attr('href') ?? '').trim()
            if (!href || href.startsWith('#') || /^(mailto|tel|javascript|whatsapp):/i.test(href)) return
            try {
              const u = new URL(href, url)
              if (u.host !== new URL(ORIGIN).host) return
              if (isAssetPath(u.pathname) && !/\.pdf$/i.test(u.pathname)) return
              enqueue(u.pathname, item.path)
            } catch {
              /* ignore */
            }
          })
        }
        return
      }
      rec.error = 'Too many redirects'
    } catch (err) {
      rec.error = err instanceof Error ? err.message : String(err)
    }
  }

  let active = 0
  let processed = 0
  await new Promise<void>((resolve) => {
    const pump = () => {
      if (queue.length === 0 && active === 0) return resolve()
      while (active < CONCURRENCY && queue.length > 0 && processed < MAX_URLS) {
        const item = queue.shift()!
        active++
        processed++
        crawlOne(item)
          .catch((e) => console.error('[crawl] unexpected', e))
          .finally(async () => {
            active--
            const r = records.get(item.path)
            console.log(`[crawl] ${String(processed).padStart(3)} ${r?.status ?? 'ERR'} ${item.path}${r?.error ? ` (${r.error})` : ''}`)
            await sleep(DELAY_MS)
            pump()
          })
      }
      if (processed >= MAX_URLS && active === 0) resolve()
    }
    pump()
  })

  const all = [...records.values()].sort((a, b) => a.requestedPath.localeCompare(b.requestedPath))
  const unresolved = all.filter((r) => r.error || (r.status !== null && r.status >= 400))
  const manifest = {
    origin: ORIGIN,
    crawledAt: new Date().toISOString(),
    robots: { disallow },
    sitemap: { count: sitemapEntries.length, entries: sitemapEntries },
    totals: {
      requested: all.length,
      html200: all.filter((r) => r.kind === 'html' && r.status === 200).length,
      redirects: all.filter((r) => r.redirectChain.length > 0).length,
      assets: all.filter((r) => r.kind === 'asset').length,
      unresolved: unresolved.length,
      uniqueNormalizedHtml: new Set(all.filter((r) => r.kind === 'html').map((r) => r.normalizedKey)).size,
    },
    records: all,
  }
  await writeFile(path.join(OUT_DIR, 'crawl-manifest.json'), JSON.stringify(manifest, null, 2))
  console.log('[crawl] totals', manifest.totals)
  if (unresolved.length) {
    console.log('[crawl] unresolved:')
    for (const r of unresolved) console.log(`  ${r.status ?? 'ERR'} ${r.requestedPath} ${r.error ?? ''}`)
  }
}

main().catch((err) => {
    console.error(err)
    process.exit(1)
  })
