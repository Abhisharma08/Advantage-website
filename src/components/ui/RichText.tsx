import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import {
  type JSXConvertersFunction,
  LinkJSXConverter,
  RichText as LexicalRichText,
} from '@payloadcms/richtext-lexical/react'
import React from 'react'

import { encodePathForUrl, slugify } from '@/lib/routing/normalize'
import { safeHref } from './CMSLink'
import { Media } from './Media'

const internalDocToHref = ({
  linkNode,
}: {
  linkNode: { fields: { doc?: { value?: unknown } | null } }
}) => {
  const value = linkNode.fields.doc?.value
  if (
    value &&
    typeof value === 'object' &&
    'path' in value &&
    typeof (value as { path?: unknown }).path === 'string'
  ) {
    return encodePathForUrl((value as { path: string }).path)
  }
  return '#'
}

function textOf(node: { children?: unknown[]; text?: string }): string {
  if (typeof node.text === 'string') return node.text
  return (node.children ?? [])
    .map((c) => textOf(c as { children?: unknown[]; text?: string }))
    .join('')
}

type LinkConverterArgs = {
  node: { children?: unknown[]; fields?: { linkType?: string; url?: string } }
  nodesToJSX: (a: { nodes: unknown[] }) => React.ReactNode[]
}

/** Custom links with an unsafe scheme (e.g. `javascript:`) render as plain text. */
function guardLink(convert: unknown) {
  const fn = convert as (args: LinkConverterArgs) => React.ReactNode
  return function SafeLink(args: LinkConverterArgs) {
    const f = args.node.fields
    if (f?.linkType === 'custom' && !safeHref(f.url))
      return <>{args.nodesToJSX({ nodes: args.node.children ?? [] })}</>
    return fn(args)
  }
}

const linkConverters = LinkJSXConverter({ internalDocToHref: internalDocToHref as never })

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...linkConverters,
  link: guardLink(linkConverters.link) as never,
  autolink: guardLink(linkConverters.autolink) as never,
  heading: ({ node, nodesToJSX }) => {
    const Tag = node.tag as 'h2' | 'h3' | 'h4'
    const id = headingId(textOf(node as never)) || undefined
    return <Tag id={id}>{nodesToJSX({ nodes: node.children })}</Tag>
  },
  upload: ({ node }) => {
    const value = node.value
    if (typeof value !== 'object' || !value) return null
    const caption =
      (node.fields as { caption?: string } | undefined)?.caption ??
      (value as { caption?: string }).caption
    return (
      <figure>
        <Media
          media={value as never}
          sizes="(min-width: 1024px) 720px, 100vw"
          size="feature"
          imgClassName="h-auto w-full"
        />
        {caption ? <figcaption>{caption}</figcaption> : null}
      </figure>
    )
  },
})

export function RichText({
  data,
  className,
}: {
  data: SerializedEditorState | null | undefined | unknown
  className?: string
}) {
  if (!data || typeof data !== 'object' || !('root' in (data as object))) return null
  return (
    <LexicalRichText
      data={data as SerializedEditorState}
      converters={converters}
      className={['prose-site', className].filter(Boolean).join(' ')}
      disableContainer={false}
    />
  )
}

/** Anchor id used for a heading; matches the ids rendered by the heading converter above. */
export function headingId(text: string): string {
  return slugify(text).slice(0, 60)
}

/** Top-level H2 headings of a Lexical document, for a contents list. */
export function lexicalHeadings(data: unknown): Array<{ id: string; text: string }> {
  if (!data || typeof data !== 'object' || !('root' in (data as object))) return []
  const children = ((data as { root: { children?: unknown[] } }).root.children ?? []) as Array<{
    type?: string
    tag?: string
  }>
  return children
    .filter((n) => n.type === 'heading' && n.tag === 'h2')
    .map((n) => {
      const text = textOf(n as never).trim()
      return { id: headingId(text), text }
    })
    .filter((h) => h.id && h.text)
}

/** Plain text from a Lexical document (for excerpts and structured data). */
export function lexicalToPlainText(data: unknown, max = 300): string {
  if (!data || typeof data !== 'object' || !('root' in (data as object))) return ''
  const text = textOf((data as { root: { children?: unknown[] } }).root as never)
  return text.replace(/\s+/g, ' ').trim().slice(0, max)
}
