import Link from 'next/link'
import React from 'react'

import { TrackView } from '@/components/analytics/TrackView'
import { RenderBlocks, layoutHasH1 } from '@/components/blocks/RenderBlocks'
import { EnquiryFormBlock } from '@/components/blocks/ConversionBlocks'
import { PortfolioGridBlock } from '@/components/blocks/ListingBlocks'
import type { LayoutBlock } from '@/components/blocks/types'
import { Breadcrumbs, type Crumb } from '@/components/ui/Breadcrumbs'
import { formatDate, PostCard, ServiceRow } from '@/components/ui/Cards'
import { JsonLd } from '@/components/ui/JsonLd'
import { Media } from '@/components/ui/Media'
import { RichText } from '@/components/ui/RichText'
import { getFormByKey, getGlobal, listPosts, listServices, relationId, type RoutedCollection } from '@/lib/cms/queries'
import { articleJsonLd, breadcrumbJsonLd, organizationJsonLd, serviceJsonLd } from '@/lib/seo/jsonld'
import type { CaseStudy, Page, Post, Service, ServiceGroup } from '@/payload-types'
import { PageHeader } from './PageHeader'

type Ctx = { path: string; pageNumber: number }

export function pageCrumbs(page: Page): Crumb[] {
  const chain: Crumb[] = []
  let parent = page.parent
  for (let i = 0; i < 5 && parent && typeof parent === 'object'; i++) {
    if (parent.path) chain.unshift({ label: parent.title, path: parent.path })
    parent = parent.parent
  }
  return [{ label: 'Home', path: '/' }, ...chain, { label: page.title, path: page.path ?? '/' }]
}

function serviceCrumbs(service: Service): Crumb[] {
  const crumbs: Crumb[] = [{ label: 'Home', path: '/' }, { label: 'Services', path: '/services' }]
  const group = typeof service.group === 'object' ? (service.group as ServiceGroup | null) : null
  const hub = group?.hub && typeof group.hub.value === 'object' ? (group.hub.value as { title?: string; path?: string | null }) : null
  if (hub?.path && hub.path !== service.path) crumbs.push({ label: group!.name, path: hub.path })
  crumbs.push({ label: service.navigationLabel || service.title, path: service.path ?? '/' })
  return crumbs
}

async function DefaultEnquiry({ collection, doc, path }: { collection: RoutedCollection; doc: Service | Post | CaseStudy; path: string }) {
  const form = await getFormByKey('enquiry')
  if (!form) return null
  return EnquiryFormBlock({
    block: { blockType: 'enquiryForm', heading: form.title, form: form.id, showContactDetails: true, settings: { anchorId: 'enquiry', background: 'muted', spacing: 'default' } } as never,
    ctx: { collection, doc, path, pageNumber: 1, isFirst: false },
  })
}

export async function PageTemplate({ page, ctx }: { page: Page; ctx: Ctx }) {
  const crumbs = pageCrumbs(page)
  const blocks = (page.layout ?? []) as LayoutBlock[]
  const site = await getGlobal('site-settings')
  return (
    <>
      {page.isHome ? <JsonLd data={organizationJsonLd(site)} /> : <JsonLd data={breadcrumbJsonLd(crumbs)} />}
      {page.path === '/contact' || page.path === '/about' ? <JsonLd data={organizationJsonLd(site)} /> : null}
      {!layoutHasH1(blocks) ? <PageHeader title={page.title} crumbs={crumbs} /> : !page.isHome ? (
        <div className="container-site pt-6">
          <Breadcrumbs items={crumbs} />
        </div>
      ) : null}
      <RenderBlocks blocks={blocks} ctx={{ doc: page, collection: 'pages', path: ctx.path, pageNumber: ctx.pageNumber }} />
    </>
  )
}

export async function ServiceTemplate({ service, ctx }: { service: Service; ctx: Ctx }) {
  const crumbs = serviceCrumbs(service)
  const blocks = (service.layout ?? []) as LayoutBlock[]
  const site = await getGlobal('site-settings')
  const groupId = relationId(service.group)
  const siblings = groupId ? (await listServices({ groupId, limit: 60 })).filter((s) => s.id !== service.id) : []
  const explicitRelated = (service.relatedServices ?? []).filter((s): s is Service => typeof s === 'object')
  const related = (explicitRelated.length ? explicitRelated : siblings).slice(0, 6)
  const hasPortfolio = blocks.some((b) => b.blockType === 'portfolioGrid')
  const hasForm = blocks.some((b) => b.blockType === 'enquiryForm')
  const blockCtx = { doc: service, collection: 'services' as const, path: ctx.path, pageNumber: 1, isFirst: false }
  // Avoid showing the same photo twice when the first section already uses the cover image.
  const firstMedia = blocks.find((b) => b.blockType === 'textImage')
  const duplicateCover = firstMedia?.blockType === 'textImage' && relationId(firstMedia.media) === relationId(service.coverImage)

  return (
    <>
      <JsonLd data={[serviceJsonLd(service, site), breadcrumbJsonLd(crumbs)].filter(Boolean) as Array<Record<string, unknown>>} />
      {!layoutHasH1(blocks) ? (
        <PageHeader title={service.title} intro={service.summary} media={duplicateCover ? null : service.coverImage} crumbs={crumbs}>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#enquiry" className="btn btn-primary" data-cta-location="service-header">
              Request a quote
            </a>
          </div>
        </PageHeader>
      ) : null}
      {service.formats?.length || service.deliverables?.length ? (
        <section className="bg-paper py-12">
          <div className="container-site grid gap-10 md:grid-cols-2">
            {service.formats?.length ? (
              <div>
                <h2 className="text-step-2">Formats</h2>
                <ul className="prose-site mt-4">{service.formats.map((f, i) => <li key={f.id ?? i}>{f.label}</li>)}</ul>
              </div>
            ) : null}
            {service.deliverables?.length ? (
              <div>
                <h2 className="text-step-2">What we deliver</h2>
                <ul className="prose-site mt-4">{service.deliverables.map((f, i) => <li key={f.id ?? i}>{f.label}</li>)}</ul>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}
      <RenderBlocks blocks={blocks} ctx={{ doc: service, collection: 'services', path: ctx.path, pageNumber: 1 }} />
      {!hasPortfolio
        ? await PortfolioGridBlock({
            block: { blockType: 'portfolioGrid', heading: 'Related work', mode: 'related', limit: 3, settings: { background: 'muted', spacing: 'default' } } as never,
            ctx: blockCtx,
          })
        : null}
      {related.length ? (
        <section aria-labelledby="related-services" className="bg-white py-14 md:py-20">
          <div className="container-site">
            <h2 id="related-services" className="mb-8 text-step-3">
              Related services
            </h2>
            <ul className="grid gap-x-10 md:grid-cols-2">
              {related.map((s) => (
                <li key={s.id}>
                  <ServiceRow service={s} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      {!hasForm ? await DefaultEnquiry({ collection: 'services', doc: service, path: ctx.path }) : null}
    </>
  )
}

export async function PostTemplate({ post, ctx }: { post: Post; ctx: Ctx }) {
  const crumbs: Crumb[] = [
    { label: 'Home', path: '/' },
    { label: 'Blog', path: '/blog' },
    { label: post.title, path: post.path ?? '/' },
  ]
  const site = await getGlobal('site-settings')
  const services = (post.relatedServices ?? []).filter((s): s is Service => typeof s === 'object')
  const more = await listPosts({ limit: 3, excludeId: post.id, displayType: post.displayType ?? 'all' })
  const author = typeof post.author === 'object' && post.author ? post.author : null
  return (
    <>
      <JsonLd data={[articleJsonLd(post, site), breadcrumbJsonLd(crumbs)].filter(Boolean) as Array<Record<string, unknown>>} />
      {post.displayType === 'campaign' ? <TrackView event="view_case_study" params={{ project: post.path ?? undefined, type: 'campaign_story' }} /> : null}
      <article>
        <header className="bg-white">
          <div className="container-site pt-8">
            <Breadcrumbs items={crumbs} />
          </div>
          <div className="container-site pt-8 pb-10">
            <div className="max-w-4xl">
              <span aria-hidden="true" className="mb-6 block h-1.5 w-16 bg-route" />
              <h1 className="text-step-4">{post.title}</h1>
              <p className="mt-5 flex flex-wrap gap-x-4 text-stone">
                <span>
                  Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </span>
                {post.contentUpdatedAt ? (
                  <span>
                    Updated <time dateTime={post.contentUpdatedAt}>{formatDate(post.contentUpdatedAt)}</time>
                  </span>
                ) : null}
                {author ? <span>By {author.name}</span> : null}
                {post.displayType === 'campaign' ? <span className="font-semibold text-signal-dark">Campaign story</span> : null}
              </p>
            </div>
          </div>
          <div className="container-site">
            <Media media={post.coverImage} priority sizes="(min-width: 1280px) 1200px, 100vw" size="hero" imgClassName="aspect-[16/8] h-auto w-full rounded-[var(--radius-sm)] object-cover" />
          </div>
        </header>
        <div className="container-site grid gap-12 py-12 lg:grid-cols-12 md:py-16">
          <RichText data={post.body} className="measure text-[1.0625rem] leading-[1.7] lg:col-span-8" />
          {services.length ? (
            <aside className="lg:col-span-3 lg:col-start-10" aria-labelledby="post-services">
              <div className="border-t-4 border-route pt-5 lg:sticky lg:top-28">
                <h2 id="post-services" className="text-step-1">
                  Related services
                </h2>
                <ul className="mt-3 space-y-2">
                  {services.map((s) => (
                    <li key={s.id}>
                      <Link href={s.path ?? '/'} className="link-text">
                        {s.navigationLabel || s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          ) : null}
        </div>
      </article>
      <RenderBlocks blocks={(post.layout ?? []) as LayoutBlock[]} ctx={{ doc: post, collection: 'posts', path: ctx.path, pageNumber: 1 }} />
      {more.docs.length ? (
        <section aria-labelledby="more-articles" className="bg-paper py-14 md:py-20">
          <div className="container-site">
            <h2 id="more-articles" className="mb-8 text-step-3">
              {post.displayType === 'campaign' ? 'More campaign stories' : 'More articles'}
            </h2>
            <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {more.docs.map((p) => (
                <li key={p.id}>
                  <PostCard post={p as Post} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      {await DefaultEnquiry({ collection: 'posts', doc: post, path: ctx.path })}
    </>
  )
}

export async function CaseStudyTemplate({ cs, ctx }: { cs: CaseStudy; ctx: Ctx }) {
  const crumbs: Crumb[] = [
    { label: 'Home', path: '/' },
    { label: 'Our work', path: '/our-work' },
    { label: cs.title, path: cs.path ?? '/' },
  ]
  const client = typeof cs.client === 'object' ? cs.client : null
  const metrics = (cs.metrics ?? []).filter((m) => m.approved && m.measurementNote)
  const services = (cs.relatedServices ?? []).filter((s): s is Service => typeof s === 'object')
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <TrackView event="view_case_study" params={{ project: cs.path ?? undefined, type: 'case_study' }} />
      <PageHeader
        title={cs.title}
        intro={cs.summary}
        media={cs.coverImage}
        crumbs={crumbs}
        meta={
          <dl className="flex flex-wrap gap-x-8 gap-y-2">
            {client ? (
              <div>
                <dt className="inline font-semibold text-ink">Client: </dt>
                <dd className="inline">{client.name}</dd>
              </div>
            ) : null}
            {cs.location ? (
              <div>
                <dt className="inline font-semibold text-ink">Location: </dt>
                <dd className="inline">{cs.location}</dd>
              </div>
            ) : null}
          </dl>
        }
      />
      <section className="bg-white pb-14">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {cs.objective ? (
              <div>
                <h2 className="text-step-3">Challenge</h2>
                <RichText data={cs.objective} className="mt-4" />
              </div>
            ) : null}
            {cs.solution ? (
              <div>
                <h2 className="text-step-3">Planning</h2>
                <RichText data={cs.solution} className="mt-4" />
              </div>
            ) : null}
            {cs.execution ? (
              <div>
                <h2 className="text-step-3">Execution</h2>
                <RichText data={cs.execution} className="mt-4" />
              </div>
            ) : null}
          </div>
          <aside className="space-y-8 lg:col-span-3 lg:col-start-10">
            {cs.deliverables?.length ? (
              <div className="border-t-4 border-route pt-5">
                <h2 className="text-step-1">Deliverables</h2>
                <ul className="prose-site mt-3">{cs.deliverables.map((d, i) => <li key={d.id ?? i}>{d.label}</li>)}</ul>
              </div>
            ) : null}
            {metrics.length ? (
              <div className="border-t-4 border-signal pt-5">
                <h2 className="text-step-1">Verified outcomes</h2>
                <dl className="mt-3 space-y-4">
                  {metrics.map((m, i) => (
                    <div key={m.id ?? i}>
                      <dd className="text-step-3 font-extrabold">{m.value}</dd>
                      <dt>{m.label}</dt>
                      <dd className="text-step--1 text-stone">{m.measurementNote}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
            {services.length ? (
              <div className="border-t-4 border-ink pt-5">
                <h2 className="text-step-1">Services used</h2>
                <ul className="mt-3 space-y-2">
                  {services.map((s) => (
                    <li key={s.id}>
                      <Link className="link-text" href={s.path ?? '/'}>
                        {s.navigationLabel || s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </section>
      {cs.gallery?.length ? (
        <RenderBlocks
          blocks={[{ blockType: 'gallery', images: cs.gallery.map((g) => ({ media: g.media, caption: g.caption })), lightbox: true, variant: 'grid', initialCount: 12, settings: { background: 'muted' } } as never]}
          ctx={{ doc: cs, collection: 'case-studies', path: ctx.path, pageNumber: 1 }}
        />
      ) : null}
      <RenderBlocks blocks={(cs.layout ?? []) as LayoutBlock[]} ctx={{ doc: cs, collection: 'case-studies', path: ctx.path, pageNumber: 1 }} />
      {await DefaultEnquiry({ collection: 'case-studies', doc: cs, path: ctx.path })}
    </>
  )
}
