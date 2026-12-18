/**
 * Web versions of an oversized source video (the home showreel): H.264, no audio, two-pass, fast start.
 * - desktop: 1280×720, 30 fps, ~800 kbit/s (about 9 MB for 96 s), recorded under the source URL;
 * - phone (--phone): centre crop to the tall phone hero, 412×640, ~380 kbit/s (about 4 MB),
 *   recorded under `<source-url>#phone`.
 * `pnpm migrate:content` then imports them like any other source file.
 *
 *   FFMPEG=/path/to/ffmpeg pnpm migrate:media:video [--phone] <source-url> <downloaded-original.mp4>
 */
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

import type { MediaManifestEntry } from './media-download'

const DATA = path.resolve('data/source')
const phone = process.argv.includes('--phone')
const [url, original] = process.argv.slice(2).filter((a) => a !== '--phone')
const ffmpeg = process.env.FFMPEG ?? 'ffmpeg'
if (!url || !original) {
  console.error(
    'Usage: FFMPEG=/path/to/ffmpeg pnpm migrate:media:video [--phone] <source-url> <original.mp4>',
  )
  process.exit(1)
}

const key = phone ? `${url}#phone` : url
const rel = `media${new URL(url).pathname.replace(/\.mp4$/i, phone ? '.phone.mp4' : '.720p.mp4')}`
const out = path.join(DATA, rel)
mkdirSync(path.dirname(out), { recursive: true })

const shape = phone
  ? [
      '-vf',
      'crop=ih*9/14:ih,scale=412:640:flags=lanczos,fps=30',
      '-b:v',
      '380k',
      '-maxrate',
      '700k',
      '-bufsize',
      '1400k',
    ]
  : [
      '-vf',
      'scale=1280:-2:flags=lanczos,fps=30',
      '-b:v',
      '800k',
      '-maxrate',
      '1400k',
      '-bufsize',
      '2800k',
    ]
const args = [
  '-an',
  ...shape,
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
  '-g',
  '60',
]
const passlog = path.join(tmpdir(), `video-pass-${process.pid}`)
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
manifest.entries[key] = {
  url: key,
  file: rel,
  sha256: createHash('sha256').update(buf).digest('hex'),
  bytes: buf.length,
  mime: 'video/mp4',
  status: 'ok',
  alt:
    manifest.entries[key]?.alt ||
    `AD Vantage showreel: metro branding across Bengaluru${phone ? ' (phone version)' : ''}`,
}
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
console.log(`${rel}: ${(buf.length / 1048576).toFixed(1)} MB`)
