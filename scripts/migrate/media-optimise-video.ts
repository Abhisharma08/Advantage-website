/**
 * Web version of an oversized source video (the home showreel): 1280×720, 30 fps, H.264, no audio,
 * two-pass ~800 kbit/s, fast start. Records the result in media-manifest.json under the original
 * URL, so `pnpm migrate:content` imports it like any other source file.
 *
 *   FFMPEG=/path/to/ffmpeg pnpm migrate:media:video <source-url> <downloaded-original.mp4>
 */
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

import type { MediaManifestEntry } from './media-download'

const DATA = path.resolve('data/source')
const [url, original] = process.argv.slice(2)
const ffmpeg = process.env.FFMPEG ?? 'ffmpeg'
if (!url || !original) {
  console.error(
    'Usage: FFMPEG=/path/to/ffmpeg pnpm migrate:media:video <source-url> <original.mp4>',
  )
  process.exit(1)
}

const rel = `media${new URL(url).pathname.replace(/\.mp4$/i, '.720p.mp4')}`
const out = path.join(DATA, rel)
mkdirSync(path.dirname(out), { recursive: true })
const passlog = path.join(tmpdir(), `video-pass-${process.pid}`)
const args = [
  '-an',
  '-vf',
  'scale=1280:-2:flags=lanczos,fps=30',
  '-c:v',
  'libx264',
  '-profile:v',
  'high',
  '-level',
  '4.0',
  '-pix_fmt',
  'yuv420p',
  '-preset',
  'slower',
  '-b:v',
  '800k',
  '-maxrate',
  '1400k',
  '-bufsize',
  '2800k',
  '-g',
  '60',
]
const run = (extra: string[]) => {
  const r = spawnSync(ffmpeg, ['-v', 'error', '-y', '-i', original, ...args, ...extra], {
    stdio: 'inherit',
  })
  if (r.status !== 0) throw new Error(`ffmpeg failed (${r.status ?? r.error?.message})`)
}
run([
  '-pass',
  '1',
  '-passlogfile',
  passlog,
  '-f',
  'mp4',
  process.platform === 'win32' ? 'NUL' : '/dev/null',
])
run(['-pass', '2', '-passlogfile', passlog, '-movflags', '+faststart', out])
for (const suffix of ['-0.log', '-0.log.mbtree']) rmSync(passlog + suffix, { force: true })

const buf = readFileSync(out)
const manifestPath = path.join(DATA, 'media-manifest.json')
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as {
  entries: Record<string, MediaManifestEntry>
}
const before = manifest.entries[url]
manifest.entries[url] = {
  url,
  file: rel,
  sha256: createHash('sha256').update(buf).digest('hex'),
  bytes: buf.length,
  mime: 'video/mp4',
  status: 'ok',
  alt: before?.alt || 'AD Vantage showreel: metro branding across Bengaluru',
}
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
console.log(`${rel}: ${(buf.length / 1048576).toFixed(1)} MB`)
