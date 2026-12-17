/**
 * Extracts structured content from the crawled HTML (data/source/raw) into
 * data/source/extracted.json. Repeated chrome (menu, footer, quote modal, tracking,
 * CAPTCHA, success messages) is excluded.
 *
 * Usage: pnpm migrate:extract
 */
import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import * as cheerio from 'cheerio'
import type { Cheerio, CheerioAPI } from 'cheerio'
import type { AnyNode } from 'domhandler'

import { canonicalizePath, normalizedKey } from '../../src/lib/routing/normalize'
import type { BlockNode, FeatureItem, ImageRef, SectionDraft } from './lib/ast'
import { blockText } from './lib/ast'
import { blocksFrom, cleanText, imageFrom, resolveHref, resolveSrc, SOURCE_ORIGIN } from './lib/html'
import type { CrawlRecord } from './crawl'

const DATA_DIR = path.resolve(process.cwd(), 'data/source')

export type PageType = 'home' | 'service' | 'about' | 'services' | 'work' | 'clients' | 'contact' | 'legal' | 'blogIndex' | 'post'

export type ExtractedPage = {
  sourceKey: string
  sourceUrl: string
  path: string
  variants: string[]
  type: PageType
  contentHash: string
  meta: {
    title: string | null
    description: string | null
    canonical: string | null
    ogImage: string | null
  }
  hero: { heading: string | null; subheading: string | null; backgroundImage: string | null; breadcrumbLabel: string | null }
  sections: SectionDraft[]
  post?: {
    title: string
    publishedAt: string | null
    coverImage: ImageRef | null
    body: BlockNode[]
    excerpt: string | null
  }
  internalLinks: string[]
  images: string[]
  editorialFlags: string[]
}

const CORE_TYPES: Record<string, PageType> = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/our-work': 'work',
  '/client': 'clients',
  '/contact': 'contact',
  '/privacy-policy': 'legal',
  '/terms-conditions': 'legal',
  '/blog': 'blogIndex',
}

function parseHeroBackgrounds(css: string): Map<string, string> {
  const map = new Map<string, string>()
  const re = /\.([a-zA-Z0-9_-]+bg)::?before\s*\{[^}]*?url\(([^)]+)\)/g
  for (const m of css.matchAll(re)) {
    const url = m[2]!.replace(/['"]/g, '').replace(/^\.\.\//, '/')
    map.set(m[1]!, new URL(url, SOURCE_ORIGIN).toString())
  }
  return map
}

function ctaFrom($: CheerioAPI, el: Cheerio<AnyNode>): { label: string; href: string } | undefined {
  const a = el.find('a.btn-main').first()
  if (!a.length) return undefined
  const href = resolveHref(a.attr('href'))
  const label = cleanText(a.text())
  if (!href || !label) return undefined
  return { label, href: href === '/Contact' ? '/contact' : href }
}

/** Is this a decorative icon (small PNG under /images/ or /images/service/ icons)? */
function isIcon(src: string): boolean {
  return /\.png$/i.test(src) && !/portfolio|blog|client/i.test(src)
}

const CARD_SELECTOR = '.info-box, .srvic, figure.servicee'

function featureItemsFrom($: CheerioAPI, row: Cheerio<AnyNode>): FeatureItem[] {
  const items: FeatureItem[] = []
  row.find(CARD_SELECTOR).each((_, card) => {
    const $c = $(card)
    const title = cleanText($c.find('h3,h4,h5,.text').first().text())
    const text = cleanText($c.find('p, .number').first().text())
    // Prefer a photographic image over a decorative icon when a card has both.
    const imgs = $c.find('img')
    const photo = imgs.filter((__, im) => !isIcon(resolveSrc($(im).attr('src')) ?? '')).first()
    const img = photo.length ? photo : imgs.first()
    const icon = img.length ? imageFrom($, img) : null
    if (title) items.push({ title, text, ...(icon ? { icon } : {}) })
  })
  return items
}

function sectionDrafts($: CheerioAPI, section: Cheerio<AnyNode>): SectionDraft[] {
  const cls = section.attr('class') ?? ''
  const heading = cleanText(section.find('h2').first().text()) || null
  const drafts: SectionDraft[] = []

  if (/clients-section-/.test(cls)) {
    const logos: ImageRef[] = []
    section.find('img').each((_, img) => {
      const ref = imageFrom($, $(img))
      if (ref && /\/client\//.test(ref.src) && !logos.some((l) => l.src === ref.src)) logos.push(ref)
    })
    const intro = cleanText(section.find('.common-heading p').first().text()) || null
    return [{ kind: 'logos', heading, intro, logos }]
  }
  if (/testinomial-section/.test(cls)) {
    const items: Array<{ quote: string; name: string; role: string | null }> = []
    section.find('.testimonial-card').each((_, card) => {
      const $c = $(card)
      const quote = cleanText($c.find('.review-text, p').first().text())
      const name = cleanText($c.find('h4').first().text())
      const role = cleanText($c.find('.reviewer-text p, h4 + p').first().text()) || null
      if (quote && name && !items.some((i) => i.name === name)) items.push({ quote, name, role })
    })
    return [{ kind: 'testimonials', heading, items }]
  }
  if (/\bteam\b/.test(cls)) {
    const members: Array<{ name: string; role: string | null; bio: string[]; email: string | null; photo?: ImageRef }> = []
    section.find('.full-image-card').each((_, card) => {
      const $c = $(card)
      const name = cleanText($c.find('h4').first().text())
      const role = cleanText($c.find('h4').first().next('p').text()) || null
      const bio = $c
        .find('.info-text-block p')
        .map((__, p) => cleanText($(p).text()))
        .get()
        .filter((t) => t && t !== role)
      const emailText = cleanText($c.text()).match(/[\w.+-]+@[\w-]+\.[\w.]+/)
      const img = $c.find('img').first()
      const photo = img.length ? imageFrom($, img) : null
      if (name) members.push({ name, role, bio, email: emailText ? emailText[0] : null, ...(photo ? { photo } : {}) })
    })
    return [{ kind: 'team', heading, members }]
  }
  if (/contact--block/.test(cls)) {
    return [{ kind: 'cta', heading, text: cleanText(section.find('.common-heading p, p').first().text()) || null, buttons: [] }]
  }
  if (/digitalagency20/.test(cls)) {
    const video = resolveSrc(section.find('video source, video').first().attr('src'))
    return [
      {
        kind: 'video',
        src: video ?? '',
        heading: cleanText(section.find('h1').first().text()) || null,
        text: cleanText(section.find('h1').first().nextAll('p').first().text()) || null,
        cta: ctaFrom($, section),
      },
    ]
  }
  // "Our Work"/"Our Projects" sections: portfolio carousels (rendered from the work collection).
  if (/about-sec-app/.test(cls) && /Our (Projects|Work)/i.test(heading ?? '')) {
    const images: ImageRef[] = []
    section.find('img').each((_, img) => {
      const ref = imageFrom($, $(img))
      if (ref && /portfolio/.test(ref.src)) images.push(ref)
    })
    const intro = cleanText(section.find('.common-heading p').first().text()) || null
    drafts.push({ kind: 'projects', heading, cta: ctaFrom($, section), images })
    if (intro) drafts.unshift({ kind: 'richText', body: [{ type: 'paragraph', children: [{ type: 'text', text: intro }] }] })
    return drafts
  }

  // Generic row-based conversion
  const container = section.children('.container, .container-fluid').first()
  const scope = container.length ? container : section
  let rows = scope.children('.row')
  if (!rows.length) rows = scope.find('.row').first()
  if (!rows.length) {
    const body = blocksFrom($, scope)
    if (body.length) drafts.push({ kind: 'richText', body })
    return drafts
  }

  rows.each((_, rowEl) => {
    const row = $(rowEl)
    const cards = row.find(CARD_SELECTOR)
    if (cards.length >= 2) {
      // Content outside the cards (heading/intro) + optional large image
      const clone = row.clone()
      clone.find(CARD_SELECTOR).closest('li, [class*="col-"], a').remove()
      clone.find(CARD_SELECTOR).remove()
      const intro = blocksFrom($, clone)
      const largeImage = intro.find((b) => b.type === 'image' && !isIcon(b.src)) as (BlockNode & { type: 'image' }) | undefined
      const h = intro.find((b) => b.type === 'heading')
      const featureHeading = h && h.type === 'heading' ? cleanText(h.children.map((c) => (c.type === 'text' ? c.text : ' ')).join('')) : null
      drafts.push({
        kind: 'features',
        heading: featureHeading,
        intro: intro.filter((b) => b !== h && b.type !== 'image'),
        items: featureItemsFrom($, row),
        ...(largeImage ? { image: { src: largeImage.src, alt: largeImage.alt } } : {}),
      })
      return
    }
    const cols = row.children('[class*="col-"]')
    if (cols.length >= 2) {
      const colInfo = cols
        .map((i, c) => {
          const $c = $(c)
          const imgs = $c.find('img').map((__, im) => imageFrom($, $(im))).get().filter((r): r is ImageRef => !!r && !isIcon(r.src))
          // In-row campaign videos (e.g. 3D OOH clips) are kept as the row's media.
          $c.find('video source[src], video[src]').each((__, v) => {
            const src = resolveSrc($(v).attr('src'))
            if (src && /\.mp4($|\?)/i.test(src)) imgs.unshift({ src, alt: '' })
          })
          const text = cleanText($c.clone().find('img').remove().end().text())
          return { i, $c, imgs, text }
        })
        .get()
      const imageCols = colInfo.filter((c) => c.imgs.length && c.text.length < 5)
      const textCols = colInfo.filter((c) => c.text.length >= 5)
      if (imageCols.length === 1 && textCols.length >= 1) {
        const textCol = textCols[0]!
        const body = blocksFrom($, textCol.$c).filter((b) => b.type !== 'image')
        const h = body[0]?.type === 'heading' ? body.shift() : undefined
        const img = imageCols[0]!.imgs[0]!
        drafts.push({
          kind: 'textImage',
          heading: h && h.type === 'heading' ? cleanText(h.children.map((c) => (c.type === 'text' ? c.text : ' ')).join('')) : null,
          body,
          image: img,
          imagePosition: imageCols[0]!.i < textCol.i ? 'left' : 'right',
          cta: ctaFrom($, textCol.$c),
        })
        if (imageCols[0]!.imgs.length > 1) drafts.push({ kind: 'gallery', heading: null, images: imageCols[0]!.imgs.slice(1) })
        return
      }
    }
    const body = blocksFrom($, row)
    // Drop "Read more"/button-only rows; they are rendered as CTAs.
    const cta = ctaFrom($, row)
    if (body.length) {
      const filtered = cta ? body.filter((b) => !(b.type === 'paragraph' && blockText([b]) === cta.label)) : body
      if (filtered.length) drafts.push({ kind: 'richText', body: filtered })
    }
    if (cta && cta.href !== '/our-work') drafts.push({ kind: 'cta', heading: null, text: null, buttons: [cta] })
  })

  return drafts
}

const headingText = (b: BlockNode) => (b.type === 'heading' ? cleanText(b.children.map((c) => (c.type === 'text' ? c.text : ' ')).join('')) : '')

/** Post-processing across a page's drafts: merge text runs, attach orphan headings, convert image-only text to galleries. */
export function tidyDrafts(drafts: SectionDraft[]): SectionDraft[] {
  const merged: SectionDraft[] = []
  for (const d of drafts) {
    const prev = merged[merged.length - 1]
    if (d.kind === 'richText' && prev?.kind === 'richText') prev.body.push(...d.body)
    else merged.push(d)
  }
  const out: SectionDraft[] = []
  for (let i = 0; i < merged.length; i++) {
    const d = merged[i]!
    const next = merged[i + 1]
    // A text block that ends in a lone heading belongs to the following feature list.
    if (d.kind === 'richText' && next?.kind === 'features' && !next.heading) {
      const last = d.body[d.body.length - 1]
      if (last?.type === 'heading') {
        next.heading = headingText(last)
        d.body.pop()
        if (!d.body.length) continue
      }
    }
    if (d.kind === 'richText' && d.body.length && d.body.every((b) => b.type === 'image') && d.body.length >= 2) {
      out.push({ kind: 'gallery', heading: null, images: d.body.map((b) => ({ src: (b as { src: string }).src, alt: (b as { alt: string }).alt })) })
      continue
    }
    out.push(d)
  }
  return out
}

function parseDate(text: string): string | null {
  const m = text.match(/([A-Z][a-z]+)\s+(\d{1,2}),\s*(\d{4})/)
  if (!m) return null
  const d = new Date(`${m[1]} ${m[2]}, ${m[3]} 00:00:00 UTC`)
  return Number.isNaN(d.getTime()) ? null : d.toISOString()
}

function extractPage(html: string, record: CrawlRecord, heroBgs: Map<string, string>): ExtractedPage {
  const $ = cheerio.load(html)
  const canonical = $('link[rel="canonical"]').attr('href') ?? null
  const finalPath = canonicalizePath(record.finalUrl ?? record.requestedUrl)
  const pagePath = finalPath === '/index' ? '/' : finalPath
  const flags: string[] = []

  const meta = {
    title: cleanText($('title').first().text()) || null,
    description: cleanText($('meta[name="description"]').attr('content')) || null,
    canonical,
    ogImage: resolveSrc($('meta[property="og:image"]').attr('content')),
  }

  // Remove chrome
  $('script, style, noscript, header, nav, footer, #offcanvasExample, .onloadpage, .modal, form, iframe').remove()

  const breadcrumb = $('section.breadcrumb-area').first()
  const bgClass = (breadcrumb.attr('class') ?? '').split(/\s+/).find((c) => /bg$/.test(c) && heroBgs.has(c))
  const hero = {
    heading: cleanText(breadcrumb.find('h1').first().text()) || cleanText($('h1').first().text()) || null,
    subheading: cleanText(breadcrumb.find('.bread-title p').first().text()) || null,
    backgroundImage: bgClass ? heroBgs.get(bgClass)! : null,
    breadcrumbLabel: cleanText(breadcrumb.find('.bread-menu li').last().text()) || null,
  }

  const isPost = pagePath.startsWith('/blog/')
  const type: PageType = isPost ? 'post' : (CORE_TYPES[pagePath] ?? 'service')

  const internalLinks = new Set<string>()
  const images = new Set<string>()
  $('a[href]').each((_, a) => {
    const href = resolveHref($(a).attr('href'))
    if (href?.startsWith('/')) internalLinks.add(href.split('#')[0]!)
  })
  $('img').each((_, img) => {
    const src = resolveSrc($(img).attr('src'))
    if (src) images.add(src)
  })
  if (hero.backgroundImage) images.add(hero.backgroundImage)

  let post: ExtractedPage['post']
  const sections: SectionDraft[] = []

  if (isPost) {
    const article = $('.blogdetails').first()
    const title = cleanText(article.find('h2').first().text())
    const dateText = cleanText(article.find('.pstDate').first().text())
    const cover = article.children('img').first()
    const coverImage = cover.length ? imageFrom($, cover) : null
    article.find('h2').first().remove()
    article.find('.pstDate').first().remove()
    cover.remove()
    const body = blocksFrom($, article)
    const firstPara = body.find((b) => b.type === 'paragraph')
    post = {
      title,
      publishedAt: parseDate(dateText),
      coverImage,
      body,
      excerpt: firstPara ? blockText([firstPara]).slice(0, 300) : null,
    }
    if (!post.publishedAt) flags.push('Missing publication date')
  } else {
    $('section').each((_, s) => {
      const $s = $(s)
      if (/breadcrumb-area/.test($s.attr('class') ?? '')) return
      sections.push(...sectionDrafts($, $s))
    })
    sections.splice(0, sections.length, ...tidyDrafts(sections))
  }

  // Editorial flags (master prompt §3 editorial exceptions)
  for (const s of sections) {
    if (s.kind === 'team') {
      const names = s.members.map((m) => m.name).join(', ')
      const external = [...new Set((html.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? []).filter((e) => !/advanintegrated\.in$/i.test(e)))]
      flags.push(
        `Team section (${names}) contains biographies about spare-parts operations${external.length ? ` and external-domain emails (${external.join(', ')})` : ''}; excluded from public migration pending approval.`,
      )
    }
    if (s.kind === 'testimonials' && s.items.length) {
      flags.push(`Testimonials (${s.items.map((i) => i.name).join(', ')}) lack verifiable company/role; imported as pending approval.`)
    }
  }
  if (meta.title && /^Advan Integrated$/i.test(meta.title)) flags.push('Generic source <title> ("Advan Integrated"); new SEO title needs approval.')
  if (canonical && normalizedKey(canonical) !== normalizedKey(pagePath)) flags.push(`Source canonical (${canonical}) differs from final path.`)

  const contentHash = createHash('sha256')
    .update(JSON.stringify({ meta, hero, sections, post }))
    .digest('hex')

  return {
    sourceKey: normalizedKey(pagePath),
    sourceUrl: `${SOURCE_ORIGIN}${pagePath === '/' ? '' : encodeURI(pagePath)}`,
    path: pagePath,
    variants: [],
    type,
    contentHash,
    meta,
    hero,
    sections,
    ...(post ? { post } : {}),
    internalLinks: [...internalLinks].sort(),
    images: [...images].sort(),
    editorialFlags: flags,
  }
}

async function main() {
  const manifest = JSON.parse(await readFile(path.join(DATA_DIR, 'crawl-manifest.json'), 'utf8')) as {
    records: CrawlRecord[]
  }
  const css = await readFile(path.join(DATA_DIR, 'style.css'), 'utf8').catch(() => '')
  const heroBgs = parseHeroBackgrounds(css)

  const pages = new Map<string, ExtractedPage>()
  const variants: Array<{ requested: string; canonical: string; via: string }> = []

  for (const rec of manifest.records) {
    if (rec.kind !== 'html' || rec.status !== 200 || !rec.rawFile) continue
    const html = await readFile(path.join(DATA_DIR, rec.rawFile), 'utf8')
    const page = extractPage(html, rec, heroBgs)
    if (rec.requestedPath !== page.path) {
      variants.push({
        requested: rec.requestedPath,
        canonical: page.path,
        via: rec.redirectChain.length ? `source ${rec.redirectChain[0]!.status} redirect` : 'encoding/case variant (same content)',
      })
    }
    const existing = pages.get(page.sourceKey)
    if (existing) {
      if (!existing.variants.includes(rec.requestedPath) && rec.requestedPath !== existing.path) existing.variants.push(rec.requestedPath)
      continue
    }
    if (rec.requestedPath !== page.path) page.variants.push(rec.requestedPath)
    pages.set(page.sourceKey, page)
  }

  // Source services menu (group → links), recorded so imports don't need the raw HTML.
  const navigation: Array<{ group: string; href: string; label: string }> = []
  const homeRec = manifest.records.find((r) => r.requestedPath === '/' && r.rawFile)
  if (homeRec?.rawFile) {
    const $ = cheerio.load(await readFile(path.join(DATA_DIR, homeRec.rawFile), 'utf8'))
    $('.custom-nav .sub-menu-column > ul > li').each((_, li) => {
      const $li = $(li)
      const group = cleanText($li.children('a').first().text())
      const direct = $li.children('a').attr('href')
      if (direct && direct !== '#') navigation.push({ group, href: canonicalizePath(direct), label: group })
      $li.find('ul li a').each((__, a) => {
        const href = $(a).attr('href')
        if (href) navigation.push({ group, href: canonicalizePath(href), label: cleanText($(a).text()) })
      })
    })
  }

  const list = [...pages.values()].sort((a, b) => a.path.localeCompare(b.path))
  const byType = list.reduce<Record<string, number>>((acc, p) => {
    acc[p.type] = (acc[p.type] ?? 0) + 1
    return acc
  }, {})
  const allImages = new Set(list.flatMap((p) => p.images))
  const out = {
    extractedAt: new Date().toISOString(),
    totals: { pages: list.length, byType, variants: variants.length, uniqueImages: allImages.size },
    variants,
    navigation,
    pages: list,
  }
  await writeFile(path.join(DATA_DIR, 'extracted.json'), JSON.stringify(out, null, 2))
  console.log('[extract] totals', out.totals)
  for (const p of list) if (p.editorialFlags.length) console.log(`[extract] flags ${p.path}:\n  - ${p.editorialFlags.join('\n  - ')}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
