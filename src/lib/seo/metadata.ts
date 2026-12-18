import type { Metadata } from 'next'

import type { Media, SeoSetting, SiteSetting } from '@/payload-types'
import type { RoutedCollection, RoutedDoc } from '@/lib/cms/queries'
import { encodePathForUrl } from '@/lib/routing/normalize'
import { getServerSideURL } from '@/lib/url'

type Meta = {
  title?: string | null
  description?: string | null
  image?: number | Media | null
  noindex?: boolean | null
  nofollow?: boolean | null
  canonicalOverride?: string | null
  ogTitle?: string | null
  ogDescription?: string | null
}

export function absoluteUrl(path: string): string {
  return `${getServerSideURL()}${encodePathForUrl(path)}`
}

function imageUrl(img: unknown): string | null {
  if (!img || typeof img !== 'object') return null
  const m = img as Media
  const url = m.sizes?.feature?.url ?? m.url
  if (!url) return null
  return url.startsWith('http') ? url : `${getServerSideURL()}${url}`
}

/** Applies the brand suffix unless the title already names the brand. */
export function withSuffix(title: string, suffix: string | null | undefined): string {
  const s = suffix ?? ''
  if (!s || /ad\s?vantage/i.test(title)) return title
  return `${title}${s}`
}

export function indexingAllowed(seo: SeoSetting | null | undefined): boolean {
  return process.env.SITE_ALLOW_INDEXING === 'true' && Boolean(seo?.allowIndexing)
}

const TYPE_FALLBACK: Record<RoutedCollection, string> = {
  pages: '',
  services: ' services in Bengaluru',
  posts: '',
  'case-studies': ' case study',
}

/** Shared server-side metadata generator for every published template. */
export function buildMetadata({
  doc,
  collection,
  path,
  seo,
  site,
  draft,
  pageNumber = 1,
}: {
  doc: RoutedDoc
  collection: RoutedCollection
  path: string
  seo: SeoSetting
  site: SiteSetting
  draft: boolean
  pageNumber?: number
}): Metadata {
  const meta = ((doc as { meta?: Meta }).meta ?? {}) as Meta
  const baseTitle =
    meta.title?.trim() ||
    withSuffix(
      `${doc.title}${(doc as { isHome?: boolean }).isHome ? '' : TYPE_FALLBACK[collection]}`,
      seo.titleSuffix,
    )
  const title = pageNumber > 1 ? `${baseTitle} – page ${pageNumber}` : baseTitle
  const description =
    meta.description?.trim() ||
    (doc as { summary?: string }).summary ||
    (doc as { excerpt?: string }).excerpt ||
    seo.defaultDescription ||
    undefined
  const canonicalPath =
    meta.canonicalOverride ||
    (pageNumber > 1 ? `${path === '/' ? '' : path}/page/${pageNumber}` : path)
  const ogImage =
    imageUrl(meta.image) ??
    imageUrl((doc as { coverImage?: unknown }).coverImage) ??
    imageUrl(seo.defaultOgImage)
  const index = !draft && indexingAllowed(seo) && !meta.noindex

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl(canonicalPath) },
    robots: draft
      ? { index: false, follow: false, nocache: true }
      : { index, follow: !meta.nofollow },
    openGraph: {
      type: collection === 'posts' ? 'article' : 'website',
      url: absoluteUrl(canonicalPath),
      siteName: site.siteName,
      title: meta.ogTitle || title,
      description: meta.ogDescription || description,
      locale: 'en_IN',
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
      ...(collection === 'posts'
        ? {
            publishedTime: (doc as { publishedAt?: string }).publishedAt,
            modifiedTime: (doc as { contentUpdatedAt?: string }).contentUpdatedAt ?? undefined,
          }
        : {}),
    },
    twitter: {
      card: ogImage ? 'summary_large_image' : 'summary',
      title: meta.ogTitle || title,
      description: meta.ogDescription || description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  }
}
