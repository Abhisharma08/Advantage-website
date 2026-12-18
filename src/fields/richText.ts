import {
  BlockquoteFeature,
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnderlineFeature,
  UnorderedListFeature,
  UploadFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { validateUrl } from './link'

/**
 * Restricted Lexical editor: headings H2–H4, paragraphs, lists, links,
 * images (from the media library), quotes, rules (tables: use the Comparison table block). No raw HTML, code or embeds.
 */
export const contentEditor = lexicalEditor({
  features: () => [
    ParagraphFeature(),
    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
    BoldFeature(),
    ItalicFeature(),
    UnderlineFeature(),
    UnorderedListFeature(),
    OrderedListFeature(),
    BlockquoteFeature(),
    HorizontalRuleFeature(),
    LinkFeature({
      enabledCollections: ['pages', 'services', 'posts', 'case-studies'],
      fields: ({ defaultFields }) =>
        defaultFields.map((f) =>
          'name' in f && f.name === 'url'
            ? ({
                ...f,
                validate: (value: unknown) => (value ? validateUrl(value) : true),
              } as typeof f)
            : f,
        ),
    }),
    UploadFeature({
      collections: {
        media: {
          fields: [{ name: 'caption', type: 'text', label: 'Caption (optional)' }],
        },
      },
    }),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
  ],
})

/** A smaller editor for short supporting copy inside blocks. */
export const simpleEditor = lexicalEditor({
  features: () => [
    ParagraphFeature(),
    BoldFeature(),
    ItalicFeature(),
    UnorderedListFeature(),
    OrderedListFeature(),
    LinkFeature({ enabledCollections: ['pages', 'services', 'posts', 'case-studies'] }),
    InlineToolbarFeature(),
  ],
})
