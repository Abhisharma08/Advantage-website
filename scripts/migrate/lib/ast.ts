/**
 * Minimal content AST produced by the extractor and converted to Lexical by the importer.
 * Keeping an intermediate representation makes extraction testable and keeps raw HTML
 * out of the CMS.
 */
export type InlineNode =
  | { type: 'text'; text: string; bold?: boolean; italic?: boolean; href?: string }
  | { type: 'linebreak' }

export type BlockNode =
  | { type: 'heading'; level: 2 | 3 | 4 | 5 | 6; children: InlineNode[] }
  | { type: 'paragraph'; children: InlineNode[] }
  | { type: 'list'; ordered: boolean; items: InlineNode[][] }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'quote'; children: InlineNode[] }

export type ImageRef = { src: string; alt: string }

export type FeatureItem = { title: string; text: string; icon?: ImageRef }

export type SectionDraft =
  | {
      kind: 'textImage'
      heading: string | null
      body: BlockNode[]
      image: ImageRef
      imagePosition: 'left' | 'right'
      cta?: { label: string; href: string }
    }
  | { kind: 'richText'; body: BlockNode[] }
  | { kind: 'features'; heading: string | null; intro: BlockNode[]; items: FeatureItem[]; image?: ImageRef }
  | { kind: 'gallery'; heading: string | null; images: ImageRef[] }
  | { kind: 'logos'; heading: string | null; intro: string | null; logos: ImageRef[] }
  | { kind: 'testimonials'; heading: string | null; items: Array<{ quote: string; name: string; role: string | null }> }
  | { kind: 'cta'; heading: string | null; text: string | null; buttons: Array<{ label: string; href: string }> }
  | { kind: 'projects'; heading: string | null; cta?: { label: string; href: string }; images: ImageRef[] }
  | {
      kind: 'team'
      heading: string | null
      members: Array<{ name: string; role: string | null; bio: string[]; email: string | null; photo?: ImageRef }>
    }
  | { kind: 'contactDetails'; heading: string | null; text: string | null }
  | { kind: 'video'; src: string; heading: string | null; text: string | null; cta?: { label: string; href: string } }

export function inlineText(nodes: InlineNode[]): string {
  return nodes
    .map((n) => (n.type === 'text' ? n.text : '\n'))
    .join('')
    .replace(/[ \t]+/g, ' ')
    .trim()
}

export function blockText(nodes: BlockNode[]): string {
  return nodes
    .map((n) => {
      switch (n.type) {
        case 'heading':
        case 'paragraph':
        case 'quote':
          return inlineText(n.children)
        case 'list':
          return n.items.map(inlineText).join('\n')
        case 'image':
          return ''
      }
    })
    .filter(Boolean)
    .join('\n\n')
}
