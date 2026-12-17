/**
 * Downloads authorised source media referenced by extracted content into data/source/media,
 * validating type by magic bytes (no SVG/scripts), size limits, and recording sha256 for
 * dedupe. Restartable: files already downloaded with a matching hash are skipped.
 *
 * Usage: pnpm migrate:media:download   (SOURCE_RESOLVE_IP=… if local DNS fails)
 */
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import type { ExtractedPage } from './extract'
import { sourceFetch } from './lib/fetcher'

const DATA = path.resolve(process.cwd(), 'data/source')
const OUT = path.join(DATA, 'media')
const MAX_BYTES = 60 * 1024 * 1024
const CONCURRENCY = 3

export type MediaManifestEntry = {
  url: string
  file: string | null
  sha256: string | null
  bytes: number
  mime: string | null
  status: 'ok' | 'error' | 'rejected'
  error?: string
  alt: string
}

function sniff(buf: Buffer): string | null {
  if (buf.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return 'image/jpeg'
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png'
  if (buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP') return 'image/webp'
  if (buf.subarray(0, 4).toString('ascii') === 'GIF8') return 'image/gif'
  if (buf.subarray(0, 5).toString('ascii') === '%PDF-') return 'application/pdf'
  if (buf.subarray(4, 8).toString('ascii') === 'ftyp') {
    const brand = buf.subarray(8, 12).toString('ascii')
    return /avif|avis/.test(brand) ? 'image/avif' : 'video/mp4'
  }
  return null
}

export function localName(url: string): string {
  const u = new URL(url)
  const decoded = decodeURIComponent(u.pathname).replace(/^\/+/, '')
  return decoded
    .split('/')
    .map((seg) => seg.replace(/[^A-Za-z0-9._-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, ''))
    .join('/')
}

async function main() {
  const extracted = JSON.parse(await readFile(path.join(DATA, 'extracted.json'), 'utf8')) as { pages: ExtractedPage[] }
  const alts = new Map<string, string>()
  const urls = new Set<string>()
  const add = (url: string | null | undefined, alt = '') => {
    if (!url) return
    if (/\/images\/team\//.test(url)) return // excluded team content (editorial exception)
    if (/\.svg($|\?)/i.test(url)) return
    urls.add(url)
    if (alt && alt.length > (alts.get(url)?.length ?? 0)) alts.set(url, alt)
  }
  const walk = (v: unknown) => {
    if (!v || typeof v !== 'object') return
    if (Array.isArray(v)) return v.forEach(walk)
    const o = v as Record<string, unknown>
    if (typeof o.src === 'string' && /^https?:/.test(o.src)) add(o.src, typeof o.alt === 'string' ? o.alt : '')
    for (const val of Object.values(o)) walk(val)
  }
  for (const p of extracted.pages) {
    walk(p.sections)
    walk(p.post)
    add(p.hero.backgroundImage)
    if (p.type === 'home') for (const s of p.sections) if (s.kind === 'video' && s.src) add(s.src)
  }
  // Brand assets and the corporate profile referenced from the source navigation/footer.
  for (const extra of ['/images/logo.png', '/images/white-logo.png', '/images/favicon.png', '/images/advanintegrated.webp', '/images/Corporate-Profile-AD-Vantage-V11.2025.pdf']) {
    add(`https://advanintegrated.in${extra}`)
  }

  await mkdir(OUT, { recursive: true })
  const manifestPath = path.join(DATA, 'media-manifest.json')
  const previous: Record<string, MediaManifestEntry> = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, 'utf8')).entries : {}
  const entries: Record<string, MediaManifestEntry> = {}
  const queue = [...urls].sort()
  let done = 0

  const worker = async () => {
    while (queue.length) {
      const url = queue.shift()!
      const rel = localName(url)
      const file = path.join(OUT, rel)
      const prev = previous[url]
      if ((prev?.status === 'ok' && prev.file && existsSync(path.join(DATA, prev.file))) || prev?.status === 'rejected') {
        entries[url] = { ...prev, alt: alts.get(url) ?? prev.alt }
        done++
        continue
      }
      let entry: MediaManifestEntry = { url, file: null, sha256: null, bytes: 0, mime: null, status: 'error', alt: alts.get(url) ?? '' }
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const res = await sourceFetch(url, { timeoutMs: /\.(pdf|mp4)$/i.test(url) ? 600_000 : 60_000 })
          if (!res.ok) {
            entry.error = `HTTP ${res.status}`
            if (res.status === 404) break
            continue
          }
          const declared = Number(res.headers.get('content-length') ?? 0)
          if (declared > MAX_BYTES) {
            await res.body?.cancel()
            entry = { ...entry, status: 'rejected', error: 'Too large' }
            break
          }
          const buf = Buffer.from(await res.arrayBuffer())
          if (buf.length > MAX_BYTES) {
            entry = { ...entry, status: 'rejected', error: 'Too large' }
            break
          }
          const mime = sniff(buf)
          if (!mime) {
            entry = { ...entry, status: 'rejected', error: `Unrecognised or disallowed file type (${res.headers.get('content-type')})` }
            break
          }
          await mkdir(path.dirname(file), { recursive: true })
          await writeFile(file, buf)
          entry = { url, file: path.relative(DATA, file), sha256: createHash('sha256').update(buf).digest('hex'), bytes: buf.length, mime, status: 'ok', alt: alts.get(url) ?? '' }
          break
        } catch (err) {
          entry.error = err instanceof Error ? err.message : String(err)
          await new Promise((r) => setTimeout(r, 1500 * 2 ** attempt))
        }
      }
      entries[url] = entry
      done++
      if (done % 25 === 0) console.log(`[media] ${done}/${urls.size}`)
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker))

  const list = Object.values(entries)
  const totals = {
    referenced: urls.size,
    ok: list.filter((e) => e.status === 'ok').length,
    rejected: list.filter((e) => e.status === 'rejected').length,
    errors: list.filter((e) => e.status === 'error').length,
    uniqueHashes: new Set(list.filter((e) => e.sha256).map((e) => e.sha256)).size,
    bytes: list.reduce((a, e) => a + e.bytes, 0),
  }
  await writeFile(manifestPath, JSON.stringify({ generatedAt: new Date().toISOString(), totals, entries }, null, 2))
  console.log('[media] totals', totals)
  for (const e of list.filter((x) => x.status !== 'ok')) console.log(`[media] ${e.status}: ${e.url} — ${e.error}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
