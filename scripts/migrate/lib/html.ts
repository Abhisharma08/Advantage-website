/**
 * HTML → content AST helpers (cheerio). Only semantic content is kept: headings,
 * paragraphs, lists, images, links and basic emphasis. Scripts, forms, inline styles
 * and layout markup are discarded.
 */
import type { Cheerio, CheerioAPI } from 'cheerio'
import type { AnyNode, Element } from 'domhandler'

import type { BlockNode, ImageRef, InlineNode } from './ast'

export const SOURCE_ORIGIN = 'https://advanintegrated.in'

export function cleanText(value: string | undefined | null): string {
  return (value ?? '')
    .replace(/ /g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Resolves a source href into either an internal path (`/x`) or an absolute external URL. Returns null for unsafe/empty links. */
export function resolveHref(href: string | undefined, base = SOURCE_ORIGIN): string | null {
  const raw = (href ?? '').trim()
  if (!raw || raw === '#' || /^javascript:/i.test(raw)) return null
  if (/^(mailto|tel):/i.test(raw)) return raw.replace(/\s+/g, '')
  try {
    const u = new URL(raw, base)
    if (!/^https?:$/.test(u.protocol)) return null
    if (u.host === new URL(SOURCE_ORIGIN).host) {
      const p = u.pathname === '/index' ? '/' : u.pathname
      return `${p}${u.search}${u.hash}`
    }
    return u.toString()
  } catch {
    return null
  }
}

export function resolveSrc(src: string | undefined): string | null {
  const raw = (src ?? '').trim()
  if (!raw || raw.startsWith('data:')) return null
  try {
    return new URL(raw, SOURCE_ORIGIN).toString()
  } catch {
    return null
  }
}

const BLOCK_TAGS = new Set([
  'p', 'div', 'section', 'article', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'figure', 'figcaption', 'blockquote', 'table', 'tbody', 'thead', 'tr', 'td', 'th', 'img', 'form', 'header', 'footer', 'nav',
])
const SKIP_TAGS = new Set(['script', 'style', 'noscript', 'form', 'iframe', 'svg', 'button', 'input', 'select', 'textarea', 'video'])

type Marks = { bold?: boolean; italic?: boolean; href?: string }

export function inlineFrom($: CheerioAPI, el: Cheerio<AnyNode>, marks: Marks = {}): InlineNode[] {
  const out: InlineNode[] = []
  el.contents().each((_, node) => {
    if (node.type === 'text') {
      const text = (node.data ?? '').replace(/ /g, ' ').replace(/\s+/g, ' ')
      if (text.length) out.push({ type: 'text', text, ...marks })
      return
    }
    if (node.type !== 'tag') return
    const tag = (node as Element).name.toLowerCase()
    if (SKIP_TAGS.has(tag) || tag === 'img') return
    const $n = $(node)
    if (tag === 'br') {
      out.push({ type: 'linebreak' })
      return
    }
    const next: Marks = { ...marks }
    if (tag === 'strong' || tag === 'b') next.bold = true
    if (tag === 'em' || tag === 'i') {
      // Font Awesome icons use <i class="fas ..."> with no text.
      if (($n.attr('class') ?? '').match(/\bfa[srb]?\b|fa-/)) return
      next.italic = true
    }
    if (tag === 'a') {
      const href = resolveHref($n.attr('href'))
      if (href) next.href = href
    }
    out.push(...inlineFrom($, $n, next))
  })
  return tidyInline(out)
}

/** Merge adjacent text nodes with identical marks and trim the edges. */
export function tidyInline(nodes: InlineNode[]): InlineNode[] {
  const merged: InlineNode[] = []
  for (const n of nodes) {
    const prev = merged[merged.length - 1]
    if (
      n.type === 'text' &&
      prev?.type === 'text' &&
      !!prev.bold === !!n.bold &&
      !!prev.italic === !!n.italic &&
      prev.href === n.href
    ) {
      prev.text += n.text
    } else {
      merged.push(n.type === 'text' ? { ...n } : n)
    }
  }
  // trim leading/trailing whitespace & linebreaks
  while (merged.length && (merged[0]!.type === 'linebreak' || (merged[0]!.type === 'text' && !merged[0]!.text.trim()))) merged.shift()
  while (
    merged.length &&
    (merged[merged.length - 1]!.type === 'linebreak' ||
      (merged[merged.length - 1]!.type === 'text' && !(merged[merged.length - 1] as { text: string }).text.trim()))
  )
    merged.pop()
  const first = merged[0]
  if (first?.type === 'text') first.text = first.text.replace(/^\s+/, '')
  const last = merged[merged.length - 1]
  if (last?.type === 'text') last.text = last.text.replace(/\s+$/, '')
  // collapse runs of linebreaks
  return merged.filter((n, i) => !(n.type === 'linebreak' && merged[i - 1]?.type === 'linebreak'))
}

function hasText(nodes: InlineNode[]): boolean {
  return nodes.some((n) => n.type === 'text' && n.text.trim().length > 0)
}

export function imageFrom($: CheerioAPI, img: Cheerio<AnyNode>): ImageRef | null {
  const src = resolveSrc(img.attr('src') ?? img.attr('data-src'))
  if (!src) return null
  const alt = cleanText(img.attr('alt'))
  return { src, alt: alt === 'image' || alt === 'None' || alt === 'icon' || alt === 'team' || alt === 'about' ? '' : alt }
}

/** Converts an element's descendants into block nodes. */
export function blocksFrom($: CheerioAPI, root: Cheerio<AnyNode>): BlockNode[] {
  const out: BlockNode[] = []
  let pending: InlineNode[] = []

  const flush = () => {
    const tidy = tidyInline(pending)
    if (hasText(tidy)) out.push({ type: 'paragraph', children: tidy })
    pending = []
  }

  const visit = (el: Cheerio<AnyNode>) => {
    el.contents().each((_, node) => {
      if (node.type === 'text') {
        const t = node.data ?? ''
        if (t.trim()) pending.push({ type: 'text', text: t.replace(/\s+/g, ' ') })
        return
      }
      if (node.type !== 'tag') return
      const tag = (node as Element).name.toLowerCase()
      const $n = $(node)
      if (SKIP_TAGS.has(tag)) return
      if (!BLOCK_TAGS.has(tag)) {
        // inline element at block level
        pending.push(...inlineFrom($, $n))
        if (tag === 'a') return
        return
      }
      flush()
      switch (tag) {
        case 'h1':
        case 'h2':
        case 'h3':
        case 'h4':
        case 'h5':
        case 'h6': {
          const level = Math.max(2, Number(tag[1])) as 2 | 3 | 4 | 5 | 6
          const children = inlineFrom($, $n).map((c) => (c.type === 'text' ? { ...c, bold: undefined } : c))
          if (hasText(children)) out.push({ type: 'heading', level, children: tidyInline(children) })
          break
        }
        case 'p': {
          // A paragraph that wraps block content (malformed source) is visited as a container.
          if ($n.children('p,div,h2,h3,h4,h5,ul,ol,img').length) {
            visit($n)
            break
          }
          const children = inlineFrom($, $n)
          if (hasText(children)) out.push({ type: 'paragraph', children })
          $n.find('img').each((_, img) => {
            const ref = imageFrom($, $(img))
            if (ref) out.push({ type: 'image', ...ref })
          })
          break
        }
        case 'ul':
        case 'ol': {
          const items: InlineNode[][] = []
          $n.children('li').each((_, li) => {
            const $li = $(li)
            const clone = $li.clone()
            clone.find('ul,ol').remove()
            const inl = inlineFrom($, clone)
            if (hasText(inl)) items.push(inl)
            $li.find('ul,ol').children('li').each((__, sub) => {
              const s = inlineFrom($, $(sub))
              if (hasText(s)) items.push(s)
            })
          })
          if (items.length) out.push({ type: 'list', ordered: tag === 'ol', items })
          break
        }
        case 'img': {
          const ref = imageFrom($, $n)
          if (ref) out.push({ type: 'image', ...ref })
          break
        }
        case 'blockquote': {
          const children = inlineFrom($, $n)
          if (hasText(children)) out.push({ type: 'quote', children })
          break
        }
        case 'figure':
        case 'div': {
          const cls = $n.attr('class') ?? ''
          if (/\bblog-image\b/.test(cls) || tag === 'figure') {
            const img = $n.find('img').first()
            const ref = img.length ? imageFrom($, img) : null
            if (ref) {
              const caption = cleanText($n.find('figcaption, p').first().text())
              out.push({ type: 'image', ...ref, ...(caption ? { caption } : {}) })
              break
            }
          }
          visit($n)
          break
        }
        default:
          visit($n)
      }
      flush()
    })
  }

  visit(root)
  flush()
  return out
}
