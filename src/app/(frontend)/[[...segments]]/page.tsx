import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import React from 'react'

import { CaseStudyTemplate, PageTemplate, PostTemplate, ServiceTemplate } from '@/components/templates/Templates'
import { getGlobal, isDraftMode, listPublishedRoutes } from '@/lib/cms/queries'
import { encodePathForUrl } from '@/lib/routing/normalize'
import { resolvePath } from '@/lib/routing/resolve'
import { buildMetadata } from '@/lib/seo/metadata'
import type { CaseStudy, Page as PageDoc, Post, Service } from '@/payload-types'

type Props = { params: Promise<{ segments?: string[] }> }

export const dynamicParams = true

/** Pre-render every published route at build time (requires DB access during build). */
export async function generateStaticParams() {
  if (process.env.SKIP_BUILD_STATIC_GENERATION === 'true') return []
  try {
    const routes = await listPublishedRoutes()
    return routes.map((r) => ({ segments: r.path === '/' ? [] : r.path.slice(1).split('/') }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { segments } = await params
  const res = await resolvePath(segments)
  if (res.kind !== 'content') return {}
  const [seo, site] = await Promise.all([getGlobal('seo-settings'), getGlobal('site-settings')])
  return buildMetadata({ doc: res.doc, collection: res.collection, path: res.path, seo, site, draft: await isDraftMode(), pageNumber: res.pageNumber })
}

export default async function RoutePage({ params }: Props) {
  const { segments } = await params
  const res = await resolvePath(segments)
  if (res.kind === 'redirect') permanentRedirect(encodePathForUrl(res.to))
  if (res.kind === 'notFound') notFound()
  const ctx = { path: res.path, pageNumber: res.pageNumber }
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
