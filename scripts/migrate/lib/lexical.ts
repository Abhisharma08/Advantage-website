/**
 * Content AST → Payload Lexical JSON. Produces only node types enabled in the site editor
 * (paragraph, heading h2–h4, list, quote, link, upload, linebreak).
 */
import { createHash } from 'node:crypto'

import type { BlockNode, InlineNode } from './ast'

type LexNode = Record<string, unknown>
export type LexicalDoc = { root: LexNode }

export type LinkResolver = (href: string) => { relationTo: string; value: number } | null
export type MediaResolver = (src: string) => number | null

// Deterministic node IDs (content + position) keep re-imports idempotent.
let seq = 0
const id = (seed: unknown = '') => createHash('sha1').update(`${seq++}:${JSON.stringify(seed)}`).digest('hex').slice(0, 24)

const BOLD = 1
const ITALIC = 2

function textNode(text: string, format = 0): LexNode {
  return { type: 'text', text, format, detail: 0, mode: 'normal', style: '', version: 1 }
}

function elementBase(type: string, children: LexNode[], extra: Record<string, unknown> = {}): LexNode {
  return { type, children, direction: 'ltr', format: '', indent: 0, version: 1, ...extra }
}

export function inlineToLexical(nodes: InlineNode[], resolveLink?: LinkResolver): LexNode[] {
  const out: LexNode[] = []
  for (const n of nodes) {
    if (n.type === 'linebreak') {
      out.push({ type: 'linebreak', version: 1 })
      continue
    }
    const format = (n.bold ? BOLD : 0) | (n.italic ? ITALIC : 0)
    const t = textNode(n.text, format)
    if (n.href) {
      const internal = n.href.startsWith('/') && resolveLink ? resolveLink(n.href) : null
      const fields = internal
        ? { linkType: 'internal', doc: { relationTo: internal.relationTo, value: internal.value }, newTab: false }
        : { linkType: 'custom', url: n.href, newTab: /^https?:/.test(n.href) }
      // Merge with previous link node pointing to the same target.
      const prev = out[out.length - 1]
      if (prev?.type === 'link' && JSON.stringify(prev.fields) === JSON.stringify(fields)) {
        ;(prev.children as LexNode[]).push(t)
      } else {
        out.push({ ...elementBase('link', [t], { version: 3 }), fields, id: id(fields) })
      }
    } else {
      out.push(t)
    }
  }
  return out
}

/**
 * Re-ranks heading levels so the shallowest becomes h2 (the template owns h1) and no level is
 * skipped (h2 → h4 becomes h2 → h3), preserving the relative hierarchy.
 */
export function normaliseHeadings(blocks: BlockNode[]): BlockNode[] {
  const levels = [...new Set(blocks.filter((b) => b.type === 'heading').map((b) => (b as { level: number }).level))].sort((a, b) => a - b)
  if (!levels.length) return blocks
  const rank = new Map(levels.map((l, i) => [l, Math.min(4, 2 + i) as 2 | 3 | 4]))
  return blocks.map((b) => (b.type === 'heading' ? { ...b, level: rank.get(b.level)! } : b))
}

export function blocksToLexical(
  blocks: BlockNode[],
  opts: { resolveLink?: LinkResolver; resolveMedia?: MediaResolver; onMissingMedia?: (src: string) => void; normalise?: boolean } = {},
): LexicalDoc {
  seq = 0
  const source = opts.normalise === false ? blocks : normaliseHeadings(blocks)
  const children: LexNode[] = []
  for (const b of source) {
    switch (b.type) {
      case 'paragraph':
        children.push(elementBase('paragraph', inlineToLexical(b.children, opts.resolveLink), { textFormat: 0, textStyle: '' }))
        break
      case 'heading':
        children.push(elementBase('heading', inlineToLexical(b.children, opts.resolveLink), { tag: `h${Math.min(4, b.level)}` }))
        break
      case 'quote':
        children.push(elementBase('quote', inlineToLexical(b.children, opts.resolveLink)))
        break
      case 'list':
        children.push(
          elementBase(
            'list',
            b.items.map((item, i) => elementBase('listitem', inlineToLexical(item, opts.resolveLink), { value: i + 1 })),
            { listType: b.ordered ? 'number' : 'bullet', start: 1, tag: b.ordered ? 'ol' : 'ul' },
          ),
        )
        break
      case 'image': {
        const mediaId = opts.resolveMedia?.(b.src) ?? null
        if (!mediaId) {
          opts.onMissingMedia?.(b.src)
          break
        }
        children.push({ type: 'upload', version: 3, format: '', id: id(b.src), relationTo: 'media', value: mediaId, fields: b.caption ? { caption: b.caption } : {} })
        break
      }
    }
  }
  return { root: elementBase('root', children) }
}

export function plainParagraphs(texts: string[]): LexicalDoc {
  return blocksToLexical(texts.filter(Boolean).map((t) => ({ type: 'paragraph', children: [{ type: 'text', text: t }] })))
}

/** Walks a Lexical doc and rewrites custom internal links to document links. Returns true if changed. */
export function relinkLexical(doc: unknown, resolveLink: LinkResolver): boolean {
  let changed = false
  const visit = (node: unknown) => {
    if (!node || typeof node !== 'object') return
    const n = node as LexNode
    if (n.type === 'link' || n.type === 'autolink') {
      const f = n.fields as { linkType?: string; url?: string } | undefined
      if (f?.linkType === 'custom' && f.url?.startsWith('/')) {
        const target = resolveLink(f.url)
        if (target) {
          n.fields = { linkType: 'internal', doc: { relationTo: target.relationTo, value: target.value }, newTab: false }
          changed = true
        }
      }
    }
    for (const v of Object.values(n)) {
      if (Array.isArray(v)) v.forEach(visit)
      else if (v && typeof v === 'object') visit(v)
    }
  }
  visit(doc)
  return changed
}
