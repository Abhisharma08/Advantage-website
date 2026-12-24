/**
 * Idempotent, restartable content importer (master prompt §3, appendix).
 *
 *   pnpm migrate:content:dry-run     → plan + report, no writes
 *   pnpm migrate:content             → upsert into Payload
 *   pnpm migrate:content -- --force  → also overwrite records edited in the CMS since import
 *
 * - Upserts by source key; skips unchanged records (import checksum); never overwrites
 *   editor-modified records without --force.
 * - Media deduplicated by SHA-256; documents written one per transaction with their
 *   migration record; internal links re-pointed to documents in a final relink pass.
 */
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import config from '@payload-config'
import { getPayload, type CollectionSlug, type Payload, type PayloadRequest } from 'payload'

import { normalizedKey } from '../../src/lib/routing/normalize'
import type { BlockNode, SectionDraft } from './lib/ast'
import { blockText } from './lib/ast'
import { blocksToLexical, plainParagraphs, relinkLexical, type LexicalDoc } from './lib/lexical'
import type { MediaManifestEntry } from './media-download'
import type { ExtractedPage } from './extract'
import {
  CAMPAIGN_STORIES,
  CLIENT_LOGOS,
  GENERIC_SOURCE_TITLES,
  INSIGHT_SERVICES,
  SERVICE_GROUPS,
  TITLE_OVERRIDES,
} from './mapping'

const DRY = process.argv.includes('--dry-run')
const FORCE = process.argv.includes('--force')
const DATA = path.resolve(process.cwd(), 'data/source')
const REPORT_DIR = path.resolve(process.cwd(), 'data/reports')
const CTX = { disableRevalidate: true, skipAutoRedirect: true, migration: true }

type Outcome =
  'imported' | 'updated' | 'unchanged' | 'skipped' | 'review' | 'error' | 'editorModified'
type LogRow = {
  sourceKey: string
  collection: string
  path?: string
  outcome: Outcome
  flags: string[]
  error?: string
}

const log: LogRow[] = []
const missingMedia = new Set<string>()
let payload: Payload

const sha = (v: unknown) =>
  createHash('sha256')
    .update(typeof v === 'string' ? v : JSON.stringify(v))
    .digest('hex')

/* ------------------------------------------------------------------ media */

const mediaBySrc = new Map<string, number>()
const mediaManifest: Record<string, MediaManifestEntry> = {}

function humanise(url: string): string {
  const base = decodeURIComponent(url.split('/').pop() ?? '').replace(/\.[a-z0-9]+$/i, '')
  return base
    .replace(/-\d+x\d+$/, '')
    .replace(/-e\d{10,}$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b(\d+)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function isDecorativeIcon(url: string) {
  return /\.png$/i.test(url) && !/\/(client|portfolio|blog)\//.test(url) && !/logo/i.test(url)
}

async function importMedia() {
  const manifest = JSON.parse(await readFile(path.join(DATA, 'media-manifest.json'), 'utf8')) as {
    entries: Record<string, MediaManifestEntry>
  }
  Object.assign(mediaManifest, manifest.entries)
  const stats = { created: 0, existing: 0, failed: 0, skippedMissingFile: 0 }
  for (const entry of Object.values(manifest.entries)) {
    if (entry.status !== 'ok' || !entry.file || !entry.sha256) continue
    if (!existsSync(path.join(DATA, entry.file))) {
      // Binary not present in this checkout (e.g. CI). Content imports without it; re-run after downloading media.
      stats.skippedMissingFile++
      continue
    }
    const existing = await payload.find({
      collection: 'media',
      where: { sha256: { equals: entry.sha256 } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    if (existing.docs[0]) {
      mediaBySrc.set(entry.url, existing.docs[0].id)
      stats.existing++
      const override = ALT_OVERRIDES[entry.url]
      if (override && existing.docs[0].alt !== override && !DRY) {
        await payload.update({
          collection: 'media',
          id: existing.docs[0].id,
          data: { alt: override },
          overrideAccess: true,
          context: CTX,
        })
      }
      continue
    }
    if (DRY) {
      stats.created++
      continue
    }
    const decorative = isDecorativeIcon(entry.url)
    const clientKey = entry.url.match(/\/client\/([^/.]+)\./)?.[1]
    const alt =
      ALT_OVERRIDES[entry.url] ??
      (clientKey && CLIENT_LOGOS[clientKey]
        ? `${CLIENT_LOGOS[clientKey]} logo`
        : entry.alt || humanise(entry.url))
    try {
      const doc = await payload.create({
        collection: 'media',
        filePath: path.join(DATA, entry.file),
        overrideAccess: true,
        context: CTX,
        data: {
          alt: decorative ? '' : alt,
          decorative,
          rights: 'unverified',
          rightsNotes:
            'Migrated from advanintegrated.in. Confirm ownership/consent before production.',
          sourceUrl: entry.url,
          sha256: entry.sha256,
        },
      })
      mediaBySrc.set(entry.url, doc.id)
      stats.created++
    } catch (err) {
      stats.failed++
      log.push({
        sourceKey: entry.url,
        collection: 'media',
        outcome: 'error',
        flags: [],
        error: err instanceof Error ? err.message : String(err),
      })
    }
  }
  console.log('[import] media', stats)
  return stats
}

const mediaId = (src: string | null | undefined): number | null => {
  if (!src) return null
  const id = mediaBySrc.get(src)
  if (!id) missingMedia.add(src)
  return id ?? null
}

/* ------------------------------------------------------------- upsert core */

type UpsertArgs = {
  collection: CollectionSlug
  sourceKey: string
  sourceUrl?: string
  sourceHash?: string
  data: Record<string, unknown>
  flags?: string[]
  where?: Record<string, unknown>
  draftable?: boolean
  contentType?: string
}

async function upsert({
  collection,
  sourceKey,
  sourceUrl,
  sourceHash,
  data,
  flags = [],
  where,
  draftable,
  contentType,
}: UpsertArgs) {
  const checksum = sha({ collection, data })
  const query = where ?? { 'source.sourceKey': { equals: sourceKey } }
  const existing = await payload.find({
    collection,
    where: query as never,
    limit: 1,
    depth: 0,
    overrideAccess: true,
    ...(draftable ? { draft: true } : {}),
  })
  const doc = existing.docs[0] as
    | { id: number; updatedAt?: string; source?: { importChecksum?: string; importedAt?: string } }
    | undefined
  const row: LogRow = {
    sourceKey,
    collection,
    path: data.path as string | undefined,
    outcome: 'imported',
    flags,
  }

  const source = {
    sourceUrl,
    sourceKey,
    sourceHash,
    importChecksum: checksum,
    importedAt: new Date().toISOString(),
    editorialStatus: flags.length ? 'needsReview' : 'migrated',
    reviewNotes: flags.join('\n') || undefined,
  }
  const hasSource = !['clients-no-source'].includes(collection)
  const payloadData = {
    ...data,
    ...(hasSource && !where ? { source } : {}),
    ...(draftable ? { _status: 'published' } : {}),
  }

  if (doc) {
    if (doc.source?.importChecksum === checksum) {
      row.outcome = 'unchanged'
      log.push(row)
      await recordMigration(row, sourceUrl, sourceHash, checksum, doc.id, contentType)
      return doc.id
    }
    const importedAt = doc.source?.importedAt ? Date.parse(doc.source.importedAt) : 0
    const updatedAt = doc.updatedAt ? Date.parse(doc.updatedAt) : 0
    if (importedAt && updatedAt - importedAt > 120_000 && !FORCE) {
      row.outcome = 'editorModified'
      row.flags = [
        ...flags,
        'Edited in the CMS after import — not overwritten (use --force after review).',
      ]
      log.push(row)
      await recordMigration(row, sourceUrl, sourceHash, checksum, doc.id, contentType)
      return doc.id
    }
  }
  if (DRY) {
    row.outcome = doc ? 'updated' : 'imported'
    log.push(row)
    return doc?.id ?? -1
  }

  const transactionID = await payload.db.beginTransaction()
  const req = { transactionID, context: CTX } as unknown as PayloadRequest
  try {
    const result = doc
      ? await payload.update({
          collection,
          id: doc.id,
          data: payloadData as never,
          overrideAccess: true,
          req,
          context: CTX,
          depth: 0,
        })
      : await payload.create({
          collection,
          data: payloadData as never,
          overrideAccess: true,
          req,
          context: CTX,
          depth: 0,
        })
    row.outcome = doc ? 'updated' : 'imported'
    if (flags.length) row.outcome = doc ? 'updated' : 'imported'
    await recordMigration(
      row,
      sourceUrl,
      sourceHash,
      checksum,
      result.id as number,
      contentType,
      req,
    )
    if (transactionID) await payload.db.commitTransaction(transactionID)
    log.push(row)
    return result.id as number
  } catch (err) {
    if (transactionID) await payload.db.rollbackTransaction(transactionID)
    row.outcome = 'error'
    row.error = err instanceof Error ? err.message : String(err)
    const details = (err as { data?: { errors?: unknown } }).data?.errors
    if (details) row.error += ` ${JSON.stringify(details)}`
    log.push(row)
    console.error(`[import] ERROR ${collection} ${sourceKey}: ${row.error}`)
    return null
  }
}

async function recordMigration(
  row: LogRow,
  sourceUrl: string | undefined,
  sourceHash: string | undefined,
  checksum: string,
  id: number,
  contentType?: string,
  req?: PayloadRequest,
) {
  if (DRY) return
  const data = {
    sourceKey: `${row.collection}:${row.sourceKey}`,
    sourceUrl,
    contentType: contentType ?? row.collection,
    destinationCollection: row.collection,
    destinationId: String(id),
    destinationPath: row.path,
    status: row.flags.length && row.outcome !== 'editorModified' ? 'review' : row.outcome,
    sourceHash,
    importChecksum: checksum,
    editorialFlags: row.flags,
    lastRunAt: new Date().toISOString(),
  }
  const existing = await payload.find({
    collection: 'migration-records',
    where: { sourceKey: { equals: data.sourceKey } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
    req,
  })
  if (existing.docs[0])
    await payload.update({
      collection: 'migration-records',
      id: existing.docs[0].id,
      data: data as never,
      overrideAccess: true,
      req,
    })
  else
    await payload.create({
      collection: 'migration-records',
      data: data as never,
      overrideAccess: true,
      req,
    })
}

/* ------------------------------------------------------------ conversions */

const routeIds = new Map<string, { relationTo: string; value: number }>()
const resolveLink = (href: string) => {
  try {
    const p = href.split('#')[0]!.split('?')[0]!
    return routeIds.get(normalizedKey(p === '/index' ? '/' : p)) ?? null
  } catch {
    return null
  }
}
const lex = (blocks: BlockNode[], normalise = true): LexicalDoc =>
  blocksToLexical(blocks, {
    resolveLink,
    resolveMedia: mediaId,
    onMissingMedia: (s) => missingMedia.add(s),
    normalise,
  })

const settings = (
  background: 'default' | 'muted' | 'brand' | 'dark' = 'default',
  spacing: 'compact' | 'default' | 'spacious' = 'default',
) => ({ background, spacing })
const internalLink = (p: string, label: string) => {
  const ref = resolveLink(p)
  return ref ? { type: 'reference', reference: ref, label } : { type: 'custom', url: p, label }
}

/** Icon from the site's icon set for a feature title (used when no icon artwork exists). */
const ICON_KEYWORDS: Array<[RegExp, string]> = [
  [/demograph|customer|audience|people|team|society|community/i, 'users'],
  [/research|planning|analysis|data|insight/i, 'chart'],
  [/experience|event|activation|engagement/i, 'spark'],
  [/layout|space|store|shop|showroom|retail|interior/i, 'store'],
  [/strategy|design|creative|concept|idea/i, 'layers'],
  [/product|paradigm|brand|position/i, 'megaphone'],
  [/digital|screen|display|led/i, 'screen'],
  [/outdoor|hoarding|billboard/i, 'billboard'],
  [/transit|bus|metro|vehicle|cab/i, 'bus'],
  [/location|map|route|wayfinding/i, 'pin'],
]
export function iconFor(title: string): string {
  return ICON_KEYWORDS.find(([re]) => re.test(title))?.[1] ?? 'check'
}

function sectionToBlocks(
  s: SectionDraft,
  flags: string[],
  i: number,
): Array<Record<string, unknown>> {
  const bg = i % 2 === 1 ? 'muted' : 'default'
  switch (s.kind) {
    case 'textImage': {
      const media = mediaId(s.image.src)
      if (!media)
        return s.body.length
          ? [
              {
                blockType: 'richText',
                content: lex([
                  ...(s.heading
                    ? [
                        {
                          type: 'heading',
                          level: 2,
                          children: [{ type: 'text', text: s.heading }],
                        } as BlockNode,
                      ]
                    : []),
                  ...s.body,
                ]),
                width: 'prose',
                settings: settings(bg),
              },
            ]
          : []
      return [
        {
          blockType: 'textImage',
          heading: deShout(s.heading, flags),
          body: lex(
            s.body
              // Drop a paragraph that only repeats the button label (e.g. “Call us : +91…” above the same button).
              .filter(
                (b) =>
                  !(
                    s.cta &&
                    b.type === 'paragraph' &&
                    blockText([b]).replace(/\s+/g, ' ').trim() ===
                      s.cta.label.replace(/\s+/g, ' ').trim()
                  ),
              )
              .map((b) => (b.type === 'heading' ? { ...b, level: 3 as const } : b)),
            false,
          ),
          media,
          imagePosition: s.imagePosition,
          ...(s.cta ? { cta: internalLink(s.cta.href, s.cta.label) } : {}),
          settings: settings(bg),
        },
      ]
    }
    case 'richText':
      return blockText(s.body).trim()
        ? [
            {
              blockType: 'richText',
              content: lex(
                s.body.map((b) =>
                  b.type === 'heading'
                    ? {
                        ...b,
                        children: b.children.map((c) =>
                          c.type === 'text' ? { ...c, text: deShout(c.text, flags) ?? c.text } : c,
                        ),
                      }
                    : b,
                ),
              ),
              width: 'prose',
              settings: settings(bg),
            },
          ]
        : []
    case 'features':
      return [
        {
          blockType: 'featureList',
          // Live-site layouts: “strategies” on a green panel; icon lists beside an illustration.
          style: /strateg/i.test(s.heading ?? '') ? 'panel' : s.image ? 'list' : 'grid',
          heading: deShout(s.heading, flags),
          intro: s.intro.length ? lex(s.intro, false) : undefined,
          columns: s.items.length % 4 === 0 ? '4' : '3',
          items: s.items.map((it) => {
            const image = mediaId(it.icon?.src) ?? undefined
            // Items without icon artwork get a matching icon from the site's icon set.
            return {
              title: deShout(it.title) ?? it.title,
              text: it.text,
              image,
              icon: image ? undefined : iconFor(it.title),
            }
          }),
          sideImage: mediaId(s.image?.src) ?? undefined,
          settings: settings(bg),
        },
      ]
    case 'gallery': {
      const images = s.images.map((im) => mediaId(im.src)).filter((x): x is number => !!x)
      return images.length
        ? [
            {
              blockType: 'gallery',
              heading: s.heading,
              images: images.map((m) => ({ media: m })),
              variant: 'grid',
              lightbox: true,
              initialCount: 12,
              settings: settings(bg),
            },
          ]
        : []
    }
    case 'projects':
      return [
        {
          blockType: 'portfolioGrid',
          heading: s.heading ?? 'Our projects',
          mode: 'related',
          limit: 3,
          viewAllLabel: s.cta?.label ?? undefined,
          settings: settings('muted'),
        },
      ]
    case 'logos':
      return [
        {
          blockType: 'logoCloud',
          heading: s.heading,
          intro: s.intro,
          mode: 'all',
          limit: 40,
          // "Proudly Bonded With" (about) scrolls; the Clients page list stays a wall.
          display: s.heading === 'Proudly Bonded With' ? 'marquee' : 'wall',
          settings: settings('brand'),
        },
      ]
    case 'team':
      flags.push(
        'Team section excluded (spare-parts biographies / external emails) pending client approval.',
      )
      return []
    case 'cta':
      // Resolved against the preceding section by attachOrphanHeadings (button or green band).
      return s.buttons?.length ? [{ blockType: '__cta', buttons: s.buttons }] : []
    case 'testimonials':
    case 'contactDetails':
    case 'video':
      return []
  }
}

/** Home hero slides: real service-page copy + authentic campaign photos from those pages. */
const HERO_SLIDES = [
  {
    eyebrow: 'Metro Branding in India',
    heading: 'Your message, metro-wide impact.',
    image: 'https://advanintegrated.in/images/blog/bengaluru_metro_1.webp',
    path: '/metro-advertising',
    cta: 'Explore metro branding',
  },
  {
    eyebrow: 'Inshop Branding Services',
    heading: 'Here style meets substance.',
    image:
      'https://advanintegrated.in/images/service/1-inshop-branding-services-all-across-india-reach-us-now.webp',
    path: '/inshop-branding-services',
    cta: 'Explore in-shop branding',
  },
  {
    eyebrow: 'Dealership Activations',
    heading: 'Empower your dealers. Hike your sales.',
    image:
      'https://advanintegrated.in/images/service/ignite-your-dealers-with-the-best-dealer-activation-services.webp',
    path: '/dealer-activation-services',
    cta: 'Explore dealer activation',
  },
] as const

/** Descriptive alt text for photos whose source alt/filename was not descriptive. */
const ALT_OVERRIDES: Record<string, string> = {
  'https://advanintegrated.in/images/service/1-inshop-branding-services-all-across-india-reach-us-now.webp':
    'Revolt showroom with in-shop branding, display stands and motorcycles',
  'https://advanintegrated.in/images/service/ignite-your-dealers-with-the-best-dealer-activation-services.webp':
    'Visitors at Seagate and Prama product stands during a dealer event',
  'https://advanintegrated.in/images/service/classy-exhibition-venue-branding-services-in-india.webp':
    'Roadside pole branding for India Wood and Hettich leading to an exhibition venue',
}

const ACRONYMS = new Set([
  'OOH',
  'DOOH',
  'FOS',
  'RWA',
  'BTL',
  'ATL',
  'TVS',
  'JBL',
  'HUL',
  'IT',
  '3D',
  'AD',
  'MICE',
  'NGO',
  'UTM',
  'PGM',
  'SIP',
  'TOTO',
  'IDFC',
  'HP',
])

/** Source headings in shouting caps ("OUR BRAND ACTIVATION STRATEGIES", "…THE BEST") → sentence case. */
export function deShout(text: string | null | undefined, flags?: string[]): string | null {
  if (!text) return text ?? null
  let changed = false
  const words = text.split(/(\s+)/).map((w) => {
    const letters = w.replace(/[^A-Za-z]/g, '')
    if (letters.length >= 3 && letters === letters.toUpperCase() && !ACRONYMS.has(letters)) {
      changed = true
      return w.toLowerCase()
    }
    return w
  })
  if (!changed) return text
  const out = words.join('')
  flags?.push(`Heading case normalised: “${text}” → sentence case.`)
  return out.charAt(0).toUpperCase() + out.slice(1)
}

/** Attaches a section that is only a heading to the next heading-less section (layout clean-up). */
function attachOrphanHeadings(
  layout: Array<Record<string, unknown>>,
): Array<Record<string, unknown>> {
  const out: Array<Record<string, unknown>> = []
  for (let i = 0; i < layout.length; i++) {
    const b = layout[i]!
    const next = layout[i + 1]
    const children = (
      b.content as
        | { root?: { children?: Array<{ type: string; children?: Array<{ text?: string }> }> } }
        | undefined
    )?.root?.children
    // Source button rows: after a heading-only text → green CTA band; after other text → its button.
    if (next?.blockType === '__cta' && b.blockType === 'richText') {
      const buttons = (next.buttons as Array<{ label: string; href: string }>).map((x) => ({
        link: { ...internalLink(x.href, x.label), appearance: 'secondary' },
      }))
      if (children?.length === 1 && children[0]!.type === 'heading') {
        out.push({
          blockType: 'cta',
          heading: (children[0]!.children ?? []).map((c) => c.text ?? '').join(''),
          buttons,
          settings: settings('brand', 'compact'),
        })
      } else {
        out.push({ ...b, cta: buttons[0]!.link })
      }
      i++
      continue
    }
    if (b.blockType === '__cta') continue
    if (
      b.blockType === 'richText' &&
      children?.length === 1 &&
      children[0]!.type === 'heading' &&
      next &&
      !next.heading &&
      ['featureList', 'gallery', 'portfolioGrid'].includes(String(next.blockType))
    ) {
      next.heading = (children[0]!.children ?? []).map((c) => c.text ?? '').join('')
      continue
    }
    out.push(b)
  }
  return out
}

function summaryFrom(page: ExtractedPage, flags: string[]): string {
  if (page.hero.subheading) return page.hero.subheading
  const firstText = page.sections
    .flatMap((s) => (s.kind === 'textImage' || s.kind === 'richText' ? s.body : []))
    .find((b) => b.type === 'paragraph')
  const text = firstText ? blockText([firstText]) : (page.meta.description ?? '')
  flags.push('Card summary derived from the first paragraph — shorten/approve.')
  if (text.length <= 220) return text
  const cut = text.slice(0, 220)
  return `${cut.slice(0, Math.max(cut.lastIndexOf('. ') + 1, cut.lastIndexOf(' ')))}`.trim()
}

function seoFrom(page: ExtractedPage, flags: string[]) {
  const generic = !page.meta.title || GENERIC_SOURCE_TITLES.test(page.meta.title)
  if (generic)
    flags.push(
      `Source <title> was generic (“${page.meta.title ?? ''}”); fallback title used — write an approved SEO title.`,
    )
  return {
    title: generic ? undefined : page.meta.title,
    description: page.meta.description ?? undefined,
  }
}

/* ------------------------------------------------------------------- main */

async function main() {
  payload = await getPayload({ config })
  console.log(`[import] mode: ${DRY ? 'DRY RUN (no writes)' : 'WRITE'}${FORCE ? ' + FORCE' : ''}`)
  const extracted = JSON.parse(await readFile(path.join(DATA, 'extracted.json'), 'utf8')) as {
    pages: ExtractedPage[]
    variants: Array<{ requested: string; canonical: string }>
    navigation: Array<{ group: string; href: string; label: string }>
  }
  const pages = extracted.pages
  const byPath = new Map(pages.map((p) => [p.path, p]))

  // Pre-load existing routes so links resolve on re-runs.
  const existingRoutes = await payload.find({
    collection: 'route-registry',
    limit: 2000,
    depth: 0,
    overrideAccess: true,
  })
  for (const r of existingRoutes.docs)
    routeIds.set(r.normalizedKey, { relationTo: r.ownerCollection, value: Number(r.ownerId) })

  const mediaStats = await importMedia()

  /* ---- navigation structure from the source header (services menu) ---- */
  const home = byPath.get('/')!
  const navLabel = new Map<string, string>()
  const navGroup = new Map<string, string>()
  for (const item of extracted.navigation ?? []) {
    const group = SERVICE_GROUPS.find(
      (g) => g.sourceMenuLabel.toLowerCase() === item.group.toLowerCase(),
    )
    if (!group) continue
    navLabel.set(item.href, item.label)
    navGroup.set(item.href, group.key)
  }
  for (const g of SERVICE_GROUPS) navGroup.set(g.hubPath, g.key)

  /* ---- service groups ---- */
  const homeFeatureItems = home.sections.flatMap((s) => (s.kind === 'features' ? s.items : []))
  const homeCards = new Map<string, (typeof homeFeatureItems)[number]>()
  for (const [key, title] of [
    ['retail-branding', /retail/i],
    ['outdoor-ads', /outdoor/i],
    ['brand-activation', /activation/i],
  ] as const) {
    const item = homeFeatureItems.find((it) => title.test(it.title))
    // Source typo: sentences run together without a space (“them.Through”).
    if (item)
      homeCards.set(key, {
        ...item,
        text: item.text?.replace(/([a-z])\.(?=[A-Z][a-z])/g, '$1. ') ?? item.text,
      })
  }
  const groupIds = new Map<string, number>()
  for (const g of SERVICE_GROUPS) {
    const id = await upsert({
      collection: 'service-groups',
      sourceKey: g.key,
      where: { key: { equals: g.key } },
      data: {
        name: g.name,
        key: g.key,
        order: g.order,
        icon: g.icon,
        // Card photo + description from the live home page “What we do” cards.
        image: mediaId(homeCards.get(g.key)?.icon?.src) ?? undefined,
        description: homeCards.get(g.key)?.text ?? undefined,
      },
      contentType: 'serviceGroup',
    })
    if (id && id > 0) groupIds.set(g.key, id)
  }

  /* ---- clients (logos) ---- */
  const clientIds = new Map<string, number>()
  let order = 10
  for (const [file, name] of Object.entries(CLIENT_LOGOS)) {
    const logoEntry = Object.values(mediaManifest).find((e) => e.url.includes(`/client/${file}.`))
    const id = await upsert({
      collection: 'clients',
      sourceKey: `client:${file}`,
      sourceUrl: logoEntry?.url,
      data: {
        name,
        logo: mediaId(logoEntry?.url) ?? undefined,
        // Logo display approved by the client on 2026-12-17.
        approvalStatus: 'approved',
        featured: true,
        order: (order += 10),
        usageNotes:
          'Logo displayed on the previous website. Display approved by AD Vantage on 2026-12-17.',
      },
      flags: logoEntry?.status === 'ok' ? [] : ['Logo file missing on source site.'],
      contentType: 'client',
    })
    if (id && id > 0) clientIds.set(name, id)
  }
  for (const story of Object.values(CAMPAIGN_STORIES)) {
    if (clientIds.has(story.client)) continue
    const id = await upsert({
      collection: 'clients',
      sourceKey: `client:story:${story.client}`,
      data: {
        name: story.client,
        approvalStatus: 'pending',
        featured: false,
        order: 500,
        usageNotes: 'Named in a campaign article on the previous website.',
      },
      flags: ['Client named in campaign article; confirm permission for public case-study use.'],
      contentType: 'client',
    })
    if (id && id > 0) clientIds.set(story.client, id)
  }

  /* ---- testimonials (approved for display by AD Vantage, 2026-12-18) ---- */
  const testimonialIds: number[] = []
  for (const s of home.sections) {
    if (s.kind !== 'testimonials') continue
    for (const [i, t] of s.items.entries()) {
      const id = await upsert({
        collection: 'testimonials',
        sourceKey: `testimonial:${normalizedKey('/' + t.name.replace(/\s+/g, '-'))}`,
        sourceUrl: home.sourceUrl,
        data: {
          quote: t.quote,
          attributionName: t.name,
          approvalStatus: 'approved',
          order: (i + 1) * 10,
          evidence:
            'Published on the company website; display approved by AD Vantage on 2026-12-18.',
        },
        flags: ['Add the client’s company or role when available.'],
        contentType: 'testimonial',
      })
      if (id && id > 0) testimonialIds.push(id)
    }
  }

  /* ---- services ---- */
  const servicePages = pages.filter((p) => p.type === 'service')
  const serviceIdByPath = new Map<string, number>()
  for (const [i, page] of servicePages.entries()) {
    const flags = [...page.editorialFlags]
    const groupKey = navGroup.get(page.path)
    if (!groupKey) flags.push('Service not in the source navigation; group not assigned.')
    const override = TITLE_OVERRIDES[page.path] ?? {}
    // Service pages: one calm white canvas (the template supplies its own section rhythm).
    const layout = attachOrphanHeadings(page.sections.flatMap((s) => sectionToBlocks(s, flags, 0)))
    const hubGroup = SERVICE_GROUPS.find((g) => g.hubPath === page.path)
    const firstImage = page.sections.find(
      (s): s is Extract<SectionDraft, { kind: 'textImage' }> => s.kind === 'textImage',
    )?.image
    if (/best|top|leading|no\.?\s?1|#1|unbeatable/i.test(JSON.stringify(page.sections)))
      flags.push('Contains marketing superlatives (best/top/leading) — approve or soften.')
    const id = await upsert({
      collection: 'services',
      sourceKey: page.sourceKey,
      sourceUrl: page.sourceUrl,
      sourceHash: page.contentHash,
      draftable: true,
      contentType: 'service',
      flags,
      data: {
        title: override.title ?? page.hero.heading ?? page.meta.title ?? page.path,
        navigationLabel:
          override.navigationLabel ?? navLabel.get(page.path) ?? hubGroup?.name ?? undefined,
        summary: summaryFrom(page, flags),
        coverImage: mediaId(firstImage?.src) ?? undefined,
        bannerImage: mediaId(page.hero.backgroundImage) ?? undefined,
        layout,
        group: groupKey ? groupIds.get(groupKey) : undefined,
        order: (i + 1) * 10,
        slug: page.path.slice(1),
        meta: seoFrom(page, flags),
      },
    })
    if (id && id > 0) {
      serviceIdByPath.set(page.path, id)
      routeIds.set(normalizedKey(page.path), { relationTo: 'services', value: id })
    }
  }
  // hubs
  if (!DRY) {
    for (const g of SERVICE_GROUPS) {
      const sid = serviceIdByPath.get(g.hubPath)
      const gid = groupIds.get(g.key)
      if (sid && gid)
        await payload.update({
          collection: 'service-groups',
          id: gid,
          data: { hub: { relationTo: 'services', value: sid } },
          overrideAccess: true,
          context: CTX,
        })
    }
  }

  /* ---- posts ---- */
  const postPages = pages.filter((p) => p.type === 'post' && p.post)
  for (const page of postPages) {
    const flags = [...page.editorialFlags]
    const slug = page.path.replace(/^\/blog\//, '')
    const story = CAMPAIGN_STORIES[slug]
    const servicePaths =
      story?.services ?? INSIGHT_SERVICES.find(([re]) => re.test(slug))?.[1] ?? []
    const relatedServices = servicePaths
      .map((p) => serviceIdByPath.get(p))
      .filter((x): x is number => !!x)
    if (!story && servicePaths.length) flags.push('Related services assigned by keyword — review.')
    if (story)
      flags.push(
        `Campaign story for ${story.client}: confirm client approval before promoting under Our Work.`,
      )
    const post = page.post!
    if (/\?\s*$/.test(post.title) && / \?$/.test(post.title))
      flags.push('Title spacing corrected (“ ?” → “?”).')
    const id = await upsert({
      collection: 'posts',
      sourceKey: page.sourceKey,
      sourceUrl: page.sourceUrl,
      sourceHash: page.contentHash,
      draftable: true,
      contentType: story ? 'campaignStory' : 'article',
      flags,
      data: {
        title: post.title.replace(/ \?$/, '?'),
        slug,
        excerpt: post.excerpt ?? undefined,
        coverImage: mediaId(post.coverImage?.src) ?? undefined,
        bannerImage: mediaId(byPath.get('/blog')?.hero.backgroundImage) ?? undefined,
        body: lex(post.body),
        displayType: story ? 'campaign' : 'insight',
        client: story ? clientIds.get(story.client) : undefined,
        relatedServices,
        publishedAt: post.publishedAt ?? undefined,
        meta: seoFrom(page, flags),
      },
    })
    if (id && id > 0) routeIds.set(normalizedKey(page.path), { relationTo: 'posts', value: id })
  }

  /* ---- forms ---- */
  const formId = await upsert({
    collection: 'forms',
    sourceKey: 'form:enquiry',
    where: { key: { equals: 'enquiry' } },
    contentType: 'form',
    flags: [
      'Confirmation and consent wording are new interface copy — approve with privacy policy.',
    ],
    data: {
      title: 'Request a quote',
      key: 'enquiry',
      fields: [
        { name: 'name', label: 'Name', required: true, width: 'half' },
        { name: 'company', label: 'Company', required: true, width: 'half' },
        { name: 'email', label: 'Work email', required: true, width: 'half' },
        { name: 'phone', label: 'Phone', required: false, width: 'half' },
        { name: 'service', label: 'Service', required: true, width: 'full' },
        {
          name: 'message',
          label: 'Campaign details',
          required: true,
          width: 'full',
          placeholder: 'Locations, timing and what you want to achieve',
        },
        { name: 'consent', label: 'Consent', required: true, width: 'full' },
      ],
      submitLabel: 'Send enquiry',
      confirmationMessage: plainParagraphs([
        'Thank you. We have received your enquiry and will contact you shortly.',
      ]),
      consentText:
        'I agree that AD Vantage may contact me about this enquiry, as described in the privacy policy.',
      consentVersion: 'v1-2026-12',
      routing: { emailRecipients: [], webhookEnabled: false },
    },
  })

  /* ---- pages ---- */
  const pageDefs: Array<{
    path: string
    title: string
    pageType: string
    layout: Array<Record<string, unknown>>
    flags: string[]
    slug: string
    isHome?: boolean
  }> = []
  // Inner-page title band (live-site style): the page's own banner photo, else the default banner.
  const defaultBannerSrc = byPath.get('/blog')?.hero.backgroundImage
  const minimalHero = (heading: string, intro?: string | null, bannerSrc?: string | null) => ({
    blockType: 'hero',
    heading,
    intro: intro ?? undefined,
    variant: 'banner',
    alignment: 'center',
    useAsPageHeading: true,
    media: mediaId(bannerSrc ?? defaultBannerSrc) ?? undefined,
    settings: settings(),
  })

  // Home
  {
    const flags = [
      ...home.editorialFlags,
      'Home composed from source sections; section headings/ordering need approval.',
      'Hero photo taken from the Exhibition Venue Branding page (India Wood / Hettich roadside branding) — confirm usage.',
    ]
    const video = home.sections.find(
      (s): s is Extract<SectionDraft, { kind: 'video' }> => s.kind === 'video',
    )
    const richs = home.sections.filter(
      (s): s is Extract<SectionDraft, { kind: 'richText' }> => s.kind === 'richText',
    )
    const whatWeDo = richs.find((r) => /what we do/i.test(blockText(r.body)))
    const aboutIntro = richs.find((r) => /about us/i.test(blockText(r.body)))
    const spark = richs.find((r) => /creative spark/i.test(blockText(r.body)))
    const projects = home.sections.find((s) => s.kind === 'projects')
    const logos = home.sections.find(
      (s): s is Extract<SectionDraft, { kind: 'logos' }> => s.kind === 'logos',
    )
    const cta = home.sections
      .filter((s): s is Extract<SectionDraft, { kind: 'cta' }> => s.kind === 'cta')
      .find((c) => c.heading)
    const testimonialsSection = home.sections.find(
      (s): s is Extract<SectionDraft, { kind: 'testimonials' }> => s.kind === 'testimonials',
    )
    const wwdParas = whatWeDo
      ? whatWeDo.body.filter((b) => b.type === 'paragraph').map((b) => blockText([b]))
      : []
    const sparkHeading = spark?.body.find((b) => b.type === 'heading')
    const layout: Array<Record<string, unknown>> = [
      {
        blockType: 'hero',
        heading: video?.heading ?? home.hero.heading ?? 'AD Vantage',
        intro: video?.text ?? undefined,
        variant: 'slider',
        alignment: 'center',
        useAsPageHeading: true,
        media:
          mediaId(
            'https://advanintegrated.in/images/service/classy-exhibition-venue-branding-services-in-india.webp',
          ) ?? undefined,
        // Additional slides: each uses a service page's own heading/tagline and campaign photo.
        slides: HERO_SLIDES.map((sl) => ({
          eyebrow: sl.eyebrow,
          heading: sl.heading,
          media: mediaId(sl.image),
          primaryCta: internalLink(sl.path, sl.cta),
          secondaryCta: internalLink('/contact', 'Request a quote'),
        })).filter((sl) => sl.media),
        // Slides change only when visitors use the arrows or dots (no pause button needed).
        autoplay: false,
        interval: 7,
        // Showreel: web version made by `pnpm migrate:media:video` (plays over the photo on larger screens).
        video: mediaId(video?.src) ?? undefined,
        videoPhone: video?.src ? (mediaId(`${video.src}#phone`) ?? undefined) : undefined,
        primaryCta: internalLink(
          video?.cta?.href ?? '/contact',
          video?.cta?.label ?? 'Get to know more',
        ),
        settings: settings(),
      },
      // “Our creative spark” band with the source “Our Work” button.
      {
        blockType: 'hero',
        heading: sparkHeading
          ? blockText([sparkHeading])
          : 'Our creative spark—your business advantage.',
        variant: 'statement',
        alignment: 'left',
        useAsPageHeading: false,
        primaryCta: internalLink('/our-work', 'Our Work'),
        settings: settings(),
      },
      {
        blockType: 'serviceCards',
        heading: whatWeDo
          ? blockText(whatWeDo.body.filter((b) => b.type === 'heading').slice(-1)) || 'What we do'
          : 'What we do',
        intro: wwdParas.join(' ') || undefined,
        mode: 'groups',
        variant: 'panels',
        settings: settings('default'),
      },
    ]
    const storyImage = mediaId('https://advanintegrated.in/images/about/our-story.webp')
    if (aboutIntro && storyImage) {
      const aboutHeading = aboutIntro.body.find((b) => b.type === 'heading')
      layout.push({
        blockType: 'textImage',
        heading: aboutHeading ? blockText([aboutHeading]) : 'About us',
        body: lex(
          aboutIntro.body
            .filter((b) => b !== aboutHeading)
            .map((b) => (b.type === 'heading' ? { ...b, level: 3 as const } : b)),
          false,
        ),
        media: storyImage,
        layout: 'bleed',
        imagePosition: 'left',
        cta: internalLink('/about', 'More about us'),
        settings: settings('brand'),
      })
    } else if (aboutIntro)
      layout.push({
        blockType: 'richText',
        content: lex(aboutIntro.body),
        width: 'prose',
        settings: settings(),
      })
    if (projects)
      layout.push({
        blockType: 'portfolioGrid',
        heading: 'Our Work',
        intro:
          blockText(richs.find((r) => /work closely/i.test(blockText(r.body)))?.body ?? []) ||
          undefined,
        mode: 'recent',
        limit: 6,
        layout: 'strip',
        viewAllLabel: (projects as { cta?: { label: string } }).cta?.label ?? 'Explore All',
        settings: settings('dark'),
      })
    if (testimonialsSection && testimonialIds.length)
      layout.push({
        blockType: 'testimonials',
        heading: testimonialsSection.heading?.replace(/\bclients says\b/i, 'clients say'), // source typo
        testimonials: testimonialIds,
        variant: 'carousel',
        settings: settings(),
      })
    if (logos)
      layout.push({
        blockType: 'logoCloud',
        heading: logos.heading,
        mode: 'featured',
        limit: 30,
        display: 'marquee',
        settings: settings('default'),
      })
    if (cta && formId && formId > 0)
      layout.push({
        blockType: 'enquiryForm',
        heading: cta.heading,
        // Source line is in capitals ("LETS WORK TOGETHER"): sentence case, apostrophe restored.
        intro: cta.text
          ? cta.text
              .toLowerCase()
              .replace(/^lets\b/, "let's")
              .replace(/^./, (c) => c.toUpperCase())
          : undefined,
        form: formId,
        showContactDetails: true,
        settings: { ...settings('default'), anchorId: 'enquiry' },
      })
    flags.push(
      'Hero slider: slide headings are the taglines from the Metro, Inshop and Dealer Activation pages (trimmed; dealer tagline condensed from “Dealer activation services that empower dealers & hike your sales”); button labels are new.',
    )
    flags.push(
      'Home follows the live-site section order (hero, creative-spark band, What we do, About, Our Work, logos, contact form).',
    )
    pageDefs.push({
      path: '/',
      title: 'Home',
      slug: 'home',
      isHome: true,
      pageType: 'landing',
      layout,
      flags,
    })
  }
  // Services index

  /**
   * Services hub: group index (photo cards that jump down the page), then one chapter per group —
   * the page's own text for Retail Branding (with its checklist) and Outdoor Ads, and every
   * service of Brand Activation / Outdoor Ads as photo tiles.
   */
  function servicesHubLayout(p: ExtractedPage, flags: string[]): Array<Record<string, unknown>> {
    const textImages = p.sections.filter(
      (s): s is Extract<SectionDraft, { kind: 'textImage' }> => s.kind === 'textImage',
    )
    const checklist = p.sections.find(
      (s): s is Extract<SectionDraft, { kind: 'richText' }> => s.kind === 'richText',
    )
    const retail = textImages.find((s) => /retail/i.test(s.heading ?? ''))
    const outdoor = textImages.find((s) => /outdoor/i.test(s.heading ?? ''))
    const chapter = (
      s: Extract<SectionDraft, { kind: 'textImage' }> | undefined,
      anchorId: string,
      extra: BlockNode[] = [],
    ) =>
      s
        ? sectionToBlocks({ ...s, body: [...s.body, ...extra] }, flags, 0).map((b) => ({
            ...b,
            settings: { ...(b.settings as object), anchorId },
          }))
        : []
    const tiles = (
      key: string,
      heading: string,
      intro: string | null | undefined,
      background: 'default' | 'muted',
      anchorId?: string,
    ) => {
      const group = groupIds.get(key)
      return group
        ? [
            {
              blockType: 'serviceCards',
              mode: 'group',
              group,
              variant: 'tiles',
              limit: 60,
              heading,
              intro: intro ?? undefined,
              settings: { ...settings(background), ...(anchorId ? { anchorId } : {}) },
            },
          ]
        : []
    }
    const ba = SERVICE_GROUPS.find((g) => g.key === 'brand-activation')
    const oa = SERVICE_GROUPS.find((g) => g.key === 'outdoor-ads')
    return [
      minimalHero(p.hero.heading ?? 'Services', p.hero.subheading, p.hero.backgroundImage),
      {
        blockType: 'serviceCards',
        mode: 'groups',
        variant: 'index',
        settings: settings('default', 'compact'),
      },
      ...chapter(retail, 'retail-branding', checklist?.body ?? []),
      ...tiles(
        'brand-activation',
        ba?.name ?? 'Brand Activation',
        homeCards.get('brand-activation')?.text,
        'muted',
        'brand-activation',
      ),
      ...chapter(outdoor, 'outdoor-ads'),
      ...tiles('outdoor-ads', `All ${oa?.name ?? 'Outdoor Ads'} services`, null, 'default'),
    ]
  }

  {
    const p = byPath.get('/services')!
    const flags = [...p.editorialFlags]
    pageDefs.push({
      path: '/services',
      title: p.hero.heading ?? 'Services',
      slug: 'services',
      pageType: 'hub',
      flags,
      layout: servicesHubLayout(p, flags),
    })
  }
  // About
  {
    const p = byPath.get('/about')!
    const flags = [...p.editorialFlags]
    // Live layout: intro beside Mission / Vision cards; “Our Story” cards beside the team photo.
    const intro = p.sections[0]
    const story = p.sections.find(
      (s): s is Extract<SectionDraft, { kind: 'textImage' }> => s.kind === 'textImage',
    )
    const layout: Array<Record<string, unknown>> = []
    if (intro?.kind === 'richText') {
      const body = intro.body
      const h2 = body.findIndex((b) => b.type === 'heading' && b.level === 2)
      const firstH4 = body.findIndex((b) => b.type === 'heading' && b.level === 4)
      const eyebrow = h2 > 0 ? blockText(body.slice(0, h2)) : undefined
      const items: Array<{ title: string; text: string }> = []
      for (let k = firstH4; k >= 0 && k < body.length; k++) {
        const b = body[k]!
        if (b.type === 'heading' && b.level === 4) items.push({ title: blockText([b]), text: '' })
        else if (b.type === 'paragraph' && items.length)
          items[items.length - 1]!.text = [items[items.length - 1]!.text, blockText([b])]
            .filter(Boolean)
            .join(' ')
        else if (b.type === 'heading') break
      }
      layout.push({
        blockType: 'featureList',
        style: 'tintCards',
        eyebrow,
        heading: h2 >= 0 ? blockText([body[h2]!]) : 'About us',
        intro: lex(body.slice(h2 + 1, firstH4 > 0 ? firstH4 : undefined), false),
        items,
        settings: settings(),
      })
    }
    if (story) {
      const items: Array<{ title: string; text: string }> = [
        { title: story.heading ?? 'How we got started', text: '' },
      ]
      for (const b of story.body) {
        if (b.type === 'heading') items.push({ title: blockText([b]), text: '' })
        else if (b.type === 'paragraph')
          items[items.length - 1]!.text = [items[items.length - 1]!.text, blockText([b])]
            .filter(Boolean)
            .join(' ')
      }
      layout.push({
        blockType: 'featureList',
        style: 'bordered',
        heading: 'Our Story',
        items: items.filter((x) => x.text),
        sideImage: mediaId(story.image.src) ?? undefined,
        settings: settings('muted'),
      })
    }
    const logos = p.sections.find((s) => s.kind === 'logos')
    if (logos) layout.push(...sectionToBlocks(logos, flags, 2))
    if (p.sections.some((s) => s.kind === 'team'))
      flags.push('Team section excluded pending client approval of names/photos.')
    pageDefs.push({
      path: '/about',
      title: p.hero.heading ?? 'About Us',
      slug: 'about',
      pageType: 'standard',
      flags,
      layout: [minimalHero(p.hero.heading ?? 'About Us', null, p.hero.backgroundImage), ...layout],
    })
  }
  // Our work
  {
    const p = byPath.get('/our-work')!
    const flags = [
      ...p.editorialFlags,
      'Portfolio photos are 400×284 thumbnails on the source; request high-resolution originals.',
    ]
    const gallery = p.sections.find(
      (s): s is Extract<SectionDraft, { kind: 'gallery' }> => s.kind === 'gallery',
    )
    // Prefer the descriptive alt text used for the same photos on the home page (set on media import).
    pageDefs.push({
      path: '/our-work',
      title: p.hero.heading ?? 'Our Work',
      slug: 'our-work',
      pageType: 'hub',
      flags,
      layout: [
        minimalHero(
          p.hero.heading ?? 'Our Work',
          blockText(
            home.sections
              .filter(
                (s): s is Extract<SectionDraft, { kind: 'richText' }> => s.kind === 'richText',
              )
              .find((r) => /work closely/i.test(blockText(r.body)))?.body ?? [],
          ) || null,
          p.hero.backgroundImage,
        ),
        {
          blockType: 'portfolioGrid',
          heading: 'Campaign stories',
          mode: 'recent',
          limit: 60,
          showFilters: true,
          settings: settings(),
        },
        ...(gallery
          ? sectionToBlocks({ ...gallery, heading: 'Project photographs' }, flags, 1).map((b) => ({
              ...b,
              initialCount: 16,
            }))
          : []),
      ],
    })
  }
  // Clients
  {
    const p = byPath.get('/client')!
    const flags = [...p.editorialFlags]
    pageDefs.push({
      path: '/client',
      title: p.hero.heading ?? 'Our Clients',
      slug: 'client',
      pageType: 'standard',
      flags,
      layout: [
        minimalHero(p.hero.heading ?? 'Our Clients', null, p.hero.backgroundImage),
        ...p.sections.flatMap((s, j) => sectionToBlocks(s, flags, j)),
      ],
    })
  }
  // Contact
  {
    const p = byPath.get('/contact')!
    const flags = [
      ...p.editorialFlags,
      'Business hours conflict on source (9–6 vs 10–6); contact-page hours used pending confirmation.',
    ]
    const body = p.sections.flatMap((s) => (s.kind === 'richText' ? s.body : []))
    const h2 = body.findIndex((b) => b.type === 'heading')
    const eyebrow = h2 > 0 ? blockText(body.slice(0, h2)) : undefined
    const intro = body.slice(h2 + 1).find((b) => b.type === 'paragraph')
    pageDefs.push({
      path: '/contact',
      title: p.hero.heading ?? 'Contact',
      slug: 'contact',
      pageType: 'standard',
      flags,
      layout: [
        minimalHero(p.hero.heading ?? 'Contact', null, p.hero.backgroundImage),
        ...(formId && formId > 0
          ? [
              {
                blockType: 'enquiryForm',
                layout: 'formLeft',
                eyebrow,
                heading: h2 >= 0 ? blockText([body[h2]!]) : 'Get in Touch',
                intro: intro ? blockText([intro]) : undefined,
                form: formId,
                showContactDetails: true,
                settings: { ...settings(), anchorId: 'enquiry' },
              },
            ]
          : []),
        {
          blockType: 'contactDetails',
          eyebrow: 'Find us',
          heading: 'Visit Our Office in Bengaluru',
          showHours: false,
          showWhatsApp: true,
          showMap: true,
          settings: settings(),
        },
      ],
    })
  }
  // Blog index
  {
    const p = byPath.get('/blog')!
    pageDefs.push({
      path: '/blog',
      title: 'Blog',
      slug: 'blog',
      pageType: 'hub',
      flags: [...p.editorialFlags],
      layout: [
        minimalHero(p.hero.heading ?? 'Latest Blogs', null, p.hero.backgroundImage),
        {
          blockType: 'articleFeed',
          mode: 'recent',
          displayType: 'all',
          limit: 12,
          paginate: true,
          settings: settings(),
        },
      ],
    })
  }
  // Legal
  for (const lp of ['/privacy-policy', '/terms-conditions']) {
    const p = byPath.get(lp)!
    const flags = [
      ...p.editorialFlags,
      'Legal text migrated verbatim; requires client/legal review (do not invent clauses).',
    ]
    const body = p.sections.flatMap((s) =>
      s.kind === 'richText' ? s.body : s.kind === 'textImage' ? s.body : [],
    )
    const h1 =
      p.hero.heading ?? (lp === '/privacy-policy' ? 'Privacy Policy' : 'Terms and Conditions')
    const withoutH1 = body.filter(
      (b, i) => !(i < 2 && b.type === 'heading' && blockText([b]) === h1),
    )
    pageDefs.push({
      path: lp,
      title: h1,
      slug: lp.slice(1),
      pageType: 'legal',
      flags,
      layout: [
        minimalHero(h1),
        { blockType: 'richText', content: lex(withoutH1), width: 'document', settings: settings() },
      ],
    })
  }

  const pageIdByPath = new Map<string, number>()
  for (const def of pageDefs) {
    const src = byPath.get(def.path)!
    const id = await upsert({
      collection: 'pages',
      sourceKey: src.sourceKey,
      sourceUrl: src.sourceUrl,
      sourceHash: src.contentHash,
      draftable: true,
      contentType: 'page',
      flags: def.flags,
      data: {
        title: def.title,
        slug: def.slug,
        isHome: def.isHome ?? false,
        pageType: def.pageType,
        layout: def.layout,
        meta: seoFrom(src, def.flags),
      },
    })
    if (id && id > 0) {
      pageIdByPath.set(def.path, id)
      routeIds.set(normalizedKey(def.path), { relationTo: 'pages', value: id })
    }
  }

  /* ---- globals ---- */
  if (!DRY) {
    const ref = (p: string, label: string) => ({ link: internalLink(p, label) })
    const groupsForMenu = SERVICE_GROUPS.map((g) => ({
      heading: g.name,
      headingLink: internalLink(g.hubPath, g.name),
      links: servicePages
        .filter((sp) => navGroup.get(sp.path) === g.key && sp.path !== g.hubPath)
        .map((sp) =>
          ref(
            sp.path,
            TITLE_OVERRIDES[sp.path]?.navigationLabel ??
              navLabel.get(sp.path) ??
              sp.hero.heading ??
              sp.path,
          ),
        ),
    }))
    await payload.updateGlobal({
      slug: 'header',
      overrideAccess: true,
      context: CTX,
      data: {
        navItems: [
          { label: 'Services', kind: 'menu', groups: groupsForMenu },
          { label: 'Our Work', kind: 'link', link: internalLink('/our-work', 'Our Work') },
          { label: 'About Us', kind: 'link', link: internalLink('/about', 'About Us') },
          { label: 'Clients', kind: 'link', link: internalLink('/client', 'Clients') },
          { label: 'Blog', kind: 'link', link: internalLink('/blog', 'Blog') },
          { label: 'Contact', kind: 'link', link: internalLink('/contact', 'Contact') },
        ] as never,
        quoteCta: internalLink('/contact', 'Request a quote') as never,
        showContactShortcuts: true,
      },
    })
    await payload.updateGlobal({
      slug: 'footer',
      overrideAccess: true,
      context: CTX,
      data: {
        headline: 'We would love to hear from you.',
        columns: [
          { heading: 'Services', links: SERVICE_GROUPS.map((g) => ref(g.hubPath, g.name)) },
          {
            heading: 'Quick links',
            links: [
              ref('/about', 'About Us'),
              ref('/services', 'Services'),
              ref('/our-work', 'Our Work'),
              ref('/client', 'Our Clients'),
              ref('/blog', 'Blog'),
              ref('/contact', 'Contact Us'),
            ],
          },
        ] as never,
        legalLinks: [
          ref('/terms-conditions', 'Terms & Conditions'),
          ref('/privacy-policy', 'Privacy Policy'),
        ] as never,
        copyright: 'AD Vantage Integrated Marketing',
      },
    })
    await payload.updateGlobal({
      slug: 'site-settings',
      overrideAccess: true,
      context: CTX,
      data: {
        siteName: 'AD Vantage Integrated Marketing',
        // The organisation description (structured data, llms.txt) without the search-snippet call to action.
        description:
          home.meta.description
            ?.replace(/\s*(Request a quote|See details|Call now|Contact us)\.?/gi, '')
            .trim() || undefined,
        logo: mediaId('https://advanintegrated.in/images/logo.png') ?? undefined,
        logoOnDark: mediaId('https://advanintegrated.in/images/white-logo.png') ?? undefined,
        favicon: mediaId('https://advanintegrated.in/images/favicon.png') ?? undefined,
        phone: '+919980168193',
        phoneDisplay: '+91-9980168193',
        whatsapp: '919980168193',
        whatsappMessage: 'Hello, I am interested in your services.',
        email: 'nhrao@advanintegrated.in',
        address: {
          street: 'No. 57, Huligadrivasa, 17th H Main, KHB Colony, Koramangala 5th Block',
          locality: 'Bengaluru',
          region: 'Karnataka',
          postalCode: '560095',
          country: 'IN',
          mapQuery:
            'No 57, Huligadrivasa, 17th H Main, KHB Colony, Koramangala 5th Block, Bengaluru 560095',
          // Embed of the business's Google Maps listing, supplied by AD Vantage (2026-12-17).
          mapEmbedUrl:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3574.6448506238676!2d77.61816569999999!3d12.935616699999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae154e96b4a4bb%3A0x514a685fed5d7e98!2sAD%20Vantage%20Integrated%20Marketing!5e1!3m2!1sen!2sin!4v1797517475452!5m2!1sen!2sin',
        },
        hours: [{ label: 'Monday – Friday', value: '10 am – 6 pm' }],
        marketsServed: [{ label: 'India' }],
        // Footer social links from the live site.
        socialLinks: [
          { platform: 'facebook', url: 'https://www.facebook.com/share/1QSiDNFHnt' },
          { platform: 'instagram', url: 'https://www.instagram.com/advanintegrated' },
          { platform: 'linkedin', url: 'https://www.linkedin.com/company/advan-integrated' },
        ],
        defaultBanner: mediaId(byPath.get('/blog')?.hero.backgroundImage) ?? undefined,
        corporateProfile:
          mediaId('https://advanintegrated.in/images/Corporate-Profile-AD-Vantage-V11.2025.pdf') ??
          undefined,
        schemaType: 'LocalBusiness',
        verificationNotes:
          'Migrated 2026-12-16 from advanintegrated.in. To verify: business hours (header 9–6 + weekends by appointment vs contact page 10–6), legal company name, enquiry email (nhrao@ vs info@), markets served.',
      } as never,
    })
    await payload.updateGlobal({
      slug: 'seo-settings',
      overrideAccess: true,
      context: CTX,
      data: {
        titleSuffix: ' | AD Vantage',
        defaultTitle: home.meta.title ?? 'AD Vantage Integrated Marketing',
        defaultDescription: home.meta.description ?? undefined,
        defaultOgImage:
          mediaId('https://advanintegrated.in/images/advanintegrated.webp') ?? undefined,
        allowIndexing: false,
        analyticsMode: 'none',
        requireConsent: true,
      } as never,
    })
  }

  /* ---- legacy redirects (exact-variant cases are handled by the resolver) ---- */
  await upsert({
    collection: 'redirects',
    sourceKey: 'redirect:/index',
    where: { fromKey: { equals: '/index' } },
    contentType: 'redirect',
    data: {
      from: '/index',
      toType: 'reference',
      toReference: resolveLink('/') ?? undefined,
      reason: 'migration',
      active: true,
      notes: 'Source site served /index as an alias of the home page (301).',
    },
  })

  /* ---- relink pass: internal links → document references ---- */
  let relinked = 0
  if (!DRY) {
    for (const collection of ['services', 'posts', 'pages'] as const) {
      const all = await payload.find({
        collection,
        limit: 500,
        depth: 0,
        overrideAccess: true,
        draft: true,
      })
      for (const doc of all.docs) {
        const d = doc as unknown as Record<string, unknown>
        let changed = false
        if (d.body) changed = relinkLexical(d.body, resolveLink) || changed
        for (const b of (d.layout ?? []) as Array<Record<string, unknown>>) {
          for (const k of ['content', 'body', 'intro'])
            if (b[k] && typeof b[k] === 'object')
              changed = relinkLexical(b[k], resolveLink) || changed
        }
        if (changed) {
          await payload.update({
            collection,
            id: doc.id,
            data: { body: d.body, layout: d.layout, _status: 'published' } as never,
            overrideAccess: true,
            context: CTX,
          })
          relinked++
        }
      }
    }
  }

  /* ---- report ---- */
  await mkdir(REPORT_DIR, { recursive: true })
  const counts = log.reduce<Record<string, Record<string, number>>>((acc, r) => {
    acc[r.collection] ??= {}
    acc[r.collection]![r.outcome] = (acc[r.collection]![r.outcome] ?? 0) + 1
    return acc
  }, {})
  const report = {
    generatedAt: new Date().toISOString(),
    mode: DRY ? 'dry-run' : 'write',
    media: mediaStats,
    counts,
    relinkedDocuments: relinked,
    missingMedia: [...missingMedia].sort(),
    rows: log,
  }
  await writeFile(
    path.join(REPORT_DIR, DRY ? 'import-dry-run.json' : 'import-run.json'),
    JSON.stringify(report, null, 2),
  )
  console.log('[import] counts', JSON.stringify(counts))
  console.log(
    `[import] relinked ${relinked}; missing media refs ${missingMedia.size}; errors ${log.filter((r) => r.outcome === 'error').length}`,
  )
  if (!DRY) await purgeSiteCache()
}

/** Asks a running site to drop cached pages (scripts run outside Next.js and cannot revalidate directly). */
async function purgeSiteCache() {
  const url = process.env.NEXT_PUBLIC_SERVER_URL
  const secret = process.env.REVALIDATE_SECRET
  if (!url || !secret)
    return console.log('[import] cache purge skipped (REVALIDATE_SECRET not set)')
  try {
    const res = await fetch(`${url}/next/revalidate`, {
      method: 'POST',
      headers: { 'x-revalidate-secret': secret },
      signal: AbortSignal.timeout(15_000),
    })
    console.log(`[import] site cache purge: HTTP ${res.status}`)
  } catch {
    console.log('[import] site cache purge skipped (site not reachable)')
  }
}

try {
  await main()
  process.exit(0)
} catch (err) {
  console.error(err)
  process.exit(1)
}
