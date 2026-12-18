import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import React from 'react'

import {
  CaseStudyTemplate,
  PageTemplate,
  PostTemplate,
  ServiceTemplate,
} from '@/components/templates/Templates'
import { getGlobal, isDraftMode } from '@/lib/cms/queries'
import { encodePathForUrl } from '@/lib/routing/normalize'
import { resolvePath } from '@/lib/routing/resolve'
import { buildMetadata } from '@/lib/seo/metadata'
import type { CaseStudy, Page as PageDoc, Post, Service } from '@/payload-types'

type Props = {
  params: Promise<{ segments?: string[] }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

/** Blog search term (?search=…), trimmed and length-limited. */
function searchTerm(sp: Record<string, string | string[] | undefined>): string | undefined {
  const raw = Array.isArray(sp.search) ? sp.search[0] : sp.search
  const term = raw?.trim().slice(0, 80)
  return term ? term : undefined
}

/**
 * Rendered per request. All CMS reads go through the tagged data cache (unstable_cache), so
 * pages stay fast, while publish/unpublish/rename hooks expire those tags immediately
 * (revalidateTag(tag, { expire: 0 })). A pre-rendered page cache would instead serve the old
 * page once after publishing (stale-while-revalidate) — the first
 * public request after publishing must be fresh.
 */
export const dynamic = 'force-dynamic'

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { segments } = await params
  const search = searchTerm(await searchParams)
  const res = await resolvePath(segments)
  if (res.kind !== 'content') return {}
  const [seo, site] = await Promise.all([getGlobal('seo-settings'), getGlobal('site-settings')])
  const meta = buildMetadata({
    doc: res.doc,
    collection: res.collection,
    path: res.path,
    seo,
    site,
    draft: await isDraftMode(),
    pageNumber: res.pageNumber,
  })
  // Search result views are not separate indexable pages.
  return search ? { ...meta, robots: { index: false, follow: true } } : meta
}

export default async function RoutePage({ params, searchParams }: Props) {
  const { segments } = await params
  const search = searchTerm(await searchParams)
  const res = await resolvePath(segments)
  if (res.kind === 'redirect') permanentRedirect(encodePathForUrl(res.to))
  if (res.kind === 'notFound') notFound()
  const ctx = { path: res.path, pageNumber: res.pageNumber, search }
  switch (res.collection) {
    case 'pages':
      return <PageTemplate page={res.doc as PageDoc} ctx={ctx} />
    case 'services':
      return <ServiceTemplate service={res.doc as Service} ctx={ctx} />
    case 'posts':
      return <PostTemplate post={res.doc as Post} ctx={ctx} />
    case 'case-studies':
      return <CaseStudyTemplate cs={res.doc as CaseStudy} ctx={ctx} />
  }
}
