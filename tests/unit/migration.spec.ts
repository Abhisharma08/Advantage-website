import * as cheerio from 'cheerio'
import { describe, expect, it } from 'vitest'

import { blocksFrom } from '../../scripts/migrate/lib/html'
import { blocksToLexical, relinkLexical } from '../../scripts/migrate/lib/lexical'

const MALFORMED_ARTICLE = `<div class="blogdetails"><p>
<p>Intro with <strong>bold</strong> and <a href="/Contact">a link</a>.</p>
<h3>What Is Metro Branding?</h3>
<h4>1. Visibility</h3>
<p>Body text.</p>
<ul class="lisstty"><li>One</li><li>Two</li></ul>
<div class="blog-image"><img src="/images/blog/a.webp" alt="Train"><p><em>Figure 1. Caption.</em></p></div>
<script>alert(1)</script>
</p></div>`

describe('HTML → AST extraction', () => {
  const $ = cheerio.load(MALFORMED_ARTICLE)
  const blocks = blocksFrom($, $('.blogdetails'))

  it('recovers structure from malformed source markup', () => {
    expect(blocks.map((b) => b.type)).toEqual(['paragraph', 'heading', 'heading', 'paragraph', 'list', 'image'])
    expect(blocks[1]).toMatchObject({ type: 'heading', level: 3 })
    expect(blocks[2]).toMatchObject({ type: 'heading', level: 4 })
  })

  it('keeps links and emphasis, resolves image URLs and captions, drops scripts', () => {
    const para = blocks[0] as { children: Array<{ text?: string; bold?: boolean; href?: string }> }
    expect(para.children.find((c) => c.bold)?.text).toBe('bold')
    expect(para.children.find((c) => c.href)?.href).toBe('/Contact')
    expect(blocks[5]).toMatchObject({ type: 'image', src: 'https://advanintegrated.in/images/blog/a.webp', alt: 'Train', caption: 'Figure 1. Caption.' })
    expect(JSON.stringify(blocks)).not.toContain('alert')
  })
})

describe('AST → Lexical', () => {
  const $ = cheerio.load(MALFORMED_ARTICLE)
  const blocks = blocksFrom($, $('.blogdetails'))

  it('shifts headings so the shallowest is h2 and maps media', () => {
    const doc = blocksToLexical(blocks, { resolveMedia: () => 42, resolveLink: (h) => (h.toLowerCase() === '/contact' ? { relationTo: 'pages', value: 7 } : null) })
    const children = doc.root.children as Array<Record<string, unknown>>
    expect(children.filter((c) => c.type === 'heading').map((c) => c.tag)).toEqual(['h2', 'h3'])
    expect(children.find((c) => c.type === 'upload')).toMatchObject({ relationTo: 'media', value: 42, fields: { caption: 'Figure 1. Caption.' } })
    const link = JSON.stringify(children[0])
    expect(link).toContain('"linkType":"internal"')
  })

  it('skips images with no imported media and reports them', () => {
    const missing: string[] = []
    const doc = blocksToLexical(blocks, { resolveMedia: () => null, onMissingMedia: (s) => missing.push(s) })
    expect((doc.root.children as Array<{ type: string }>).some((c) => c.type === 'upload')).toBe(false)
    expect(missing).toEqual(['https://advanintegrated.in/images/blog/a.webp'])
  })

  it('relinks custom internal links to documents', () => {
    const doc = blocksToLexical(blocks)
    expect(relinkLexical(doc, () => ({ relationTo: 'services', value: 3 }))).toBe(true)
    expect(JSON.stringify(doc)).toContain('"doc":{"relationTo":"services","value":3}')
  })
})
