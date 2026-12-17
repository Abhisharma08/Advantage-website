import Link from 'next/link'
import React from 'react'

import { TrackView } from '@/components/analytics/TrackView'
import { RenderBlocks, layoutHasH1 } from '@/components/blocks/RenderBlocks'
import { EnquiryFormBlock } from '@/components/blocks/ConversionBlocks'
import { PortfolioGridBlock } from '@/components/blocks/ListingBlocks'
import type { LayoutBlock } from '@/components/blocks/types'
import type { Crumb } from '@/components/ui/Breadcrumbs'
import { formatDate, PostCard } from '@/components/ui/Cards'
import { JsonLd } from '@/components/ui/JsonLd'
import { isMediaDoc, Media } from '@/components/ui/Media'
import { RichText } from '@/components/ui/RichText'
import { SectionHeading } from '@/components/ui/Section'
import { getFormByKey, getGlobal, listPosts, listServices, relationId, type RoutedCollection } from '@/lib/cms/queries'
import { encodePathForUrl } from '@/lib/routing/normalize'
import { articleJsonLd, breadcrumbJsonLd, organizationJsonLd, serviceJsonLd } from '@/lib/seo/jsonld'
import type { CaseStudy, Page, Post, Service, ServiceGroup } from '@/payload-types'
import { MoreServices, ServiceHero, ServiceOverview } from './ServiceSections'
import { PageBanner } from '@/components/ui/PageBanner'

type Ctx = { path: string; pageNumber: number; search?: string }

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

async function DefaultEnquiry({ collection, doc, path, heading }: { collection: RoutedCollection; doc: Service | Post | CaseStudy; path: string; heading?: string }) {
  const form = await getFormByKey('enquiry')
  if (!form) return null
  return EnquiryFormBlock({
    block: { blockType: 'enquiryForm', heading: heading ?? form.title, form: form.id, showContactDetails: true, settings: { anchorId: 'enquiry', background: 'default', spacing: 'default' } } as never,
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
      {!layoutHasH1(blocks) ? <PageBanner title={page.title} media={site.defaultBanner} crumbs={crumbs} /> : null}
      <RenderBlocks blocks={blocks} ctx={{ doc: page, collection: 'pages', path: ctx.path, pageNumber: ctx.pageNumber, search: ctx.search, crumbs: page.isHome ? undefined : crumbs }} />
    </>
  )
}

export async function ServiceTemplate({ service, ctx }: { service: Service; ctx: Ctx }) {
  const crumbs = serviceCrumbs(service)
  const allBlocks = (service.layout ?? []) as LayoutBlock[]
  const site = await getGlobal('site-settings')
  const group = typeof service.group === 'object' && service.group ? service.group : null
  const groupId = relationId(service.group)
  const siblings = groupId ? (await listServices({ groupId, limit: 60 })).filter((s) => s.id !== service.id) : []
  const explicitRelated = (service.relatedServices ?? []).filter((s): s is Service => typeof s === 'object')
  const related = (explicitRelated.length ? explicitRelated : siblings).slice(0, 6)
  const hasPortfolio = allBlocks.some((b) => b.blockType === 'portfolioGrid')
  const hasForm = allBlocks.some((b) => b.blockType === 'enquiryForm')
  const blockCtx = { doc: service, collection: 'services' as const, path: ctx.path, pageNumber: 1, isFirst: false }
  const label = service.navigationLabel || service.title

  // Hero photo: the cover, else the first section's photo/clip. When the first section is a
  // text-and-image whose media is now in the hero, it is shown as a typographic overview instead.
  const first = allBlocks[0]
  const firstMedia = first?.blockType === 'textImage' ? first.media : null
  const heroMedia = isMediaDoc(service.coverImage) ? service.coverImage : isMediaDoc(firstMedia) ? firstMedia : (service.bannerImage ?? site.defaultBanner)
  const firstIsOverview =
    first?.blockType === 'textImage' && (!isMediaDoc(firstMedia) || (isMediaDoc(heroMedia) && firstMedia.id === heroMedia.id))
  const blocks = firstIsOverview ? allBlocks.slice(1) : allBlocks
  const hasH1 = layoutHasH1(allBlocks)

  return (
    <>
      <JsonLd data={[serviceJsonLd(service, site), breadcrumbJsonLd(crumbs)].filter(Boolean) as Array<Record<string, unknown>>} />
      {!hasH1 ? <ServiceHero title={service.title} summary={service.summary} media={heroMedia} crumbs={crumbs} phone={site.phone} phoneDisplay={site.phoneDisplay} /> : null}
      {firstIsOverview && first?.blockType === 'textImage' ? <ServiceOverview block={first} /> : null}
      {service.formats?.length || service.deliverables?.length ? (
        <section className="bg-paper py-12">
          <div className="container-site grid gap-10 md:grid-cols-2">
            {service.formats?.length ? (
              <div>
                <h2 className="text-step-2">Formats</h2>
                <ul className="checklist mt-4">{service.formats.map((f, i) => <li key={f.id ?? i}>{f.label}</li>)}</ul>
              </div>
            ) : null}
            {service.deliverables?.length ? (
              <div>
                <h2 className="text-step-2">What we deliver</h2>
                <ul className="checklist mt-4">{service.deliverables.map((f, i) => <li key={f.id ?? i}>{f.label}</li>)}</ul>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}
      <RenderBlocks blocks={blocks} ctx={{ doc: service, collection: 'services', path: ctx.path, pageNumber: 1 }} />
      {!hasPortfolio
        ? await PortfolioGridBlock({
            block: { blockType: 'portfolioGrid', heading: `${label} work`, mode: 'related', limit: 3, viewAllLabel: 'See all work', settings: { background: 'default', spacing: 'default' } } as never,
            ctx: blockCtx,
          })
        : null}
      <MoreServices heading={explicitRelated.length ? 'Related services' : group?.name ? `More in ${group.name}` : 'Related services'} services={related} />
      {!hasForm ? await DefaultEnquiry({ collection: 'services', doc: service, path: ctx.path, heading: `Request a quote for ${label}` }) : null}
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
  const [more, recent] = await Promise.all([
    listPosts({ limit: 3, excludeId: post.id, displayType: post.displayType ?? 'all' }),
    listPosts({ limit: 8 }),
  ])
  const author = typeof post.author === 'object' && post.author ? post.author : null
  return (
    <>
      <JsonLd data={[articleJsonLd(post, site), breadcrumbJsonLd(crumbs)].filter(Boolean) as Array<Record<string, unknown>>} />
      {post.displayType === 'campaign' ? <TrackView event="view_case_study" params={{ project: post.path ?? undefined, type: 'campaign_story' }} /> : null}
      <article>
        <PageBanner title={post.title} media={post.bannerImage ?? site.defaultBanner} crumbs={crumbs} />
        <div className="container-site grid gap-12 py-12 md:py-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="flex flex-wrap gap-x-4 font-medium text-signal">
              <span>
                Posted on <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </span>
              {post.contentUpdatedAt ? (
                <span>
                  Updated <time dateTime={post.contentUpdatedAt}>{formatDate(post.contentUpdatedAt)}</time>
                </span>
              ) : null}
              {author ? <span className="text-stone">By {author.name}</span> : null}
              {post.displayType === 'campaign' ? <span className="text-stone">Campaign story</span> : null}
            </p>
            <Media media={post.coverImage} priority sizes="(min-width: 1024px) 760px, 100vw" size="feature" imgClassName="mt-6 h-auto w-full rounded-[var(--radius-md)]" />
            <RichText data={post.body} className="mt-10 text-[1.0625rem] leading-[1.75]" />
          </div>
          <aside className="space-y-8 lg:col-span-4" aria-label="More from the blog">
            <div className="overflow-hidden rounded-[var(--radius-md)] ring-1 ring-signal/40 lg:sticky lg:top-24">
              <form action="/blog" method="get" role="search" className="flex gap-2 border-b border-rule bg-white p-4">
                <label htmlFor="blog-search" className="sr-only">
                  Search the blog
                </label>
                <input id="blog-search" name="search" type="search" maxLength={80} placeholder="Search blogs…" className="min-w-0 flex-1 rounded-[var(--radius-sm)] border border-ink/25 px-3 py-2" />
                <button type="submit" className="btn btn-primary min-h-10 px-4 py-2 text-step--1">
                  Search
                </button>
              </form>
              <h2 className="bg-signal px-5 py-3 text-step-0 font-medium text-white">Recent posts</h2>
              <ul className="divide-y divide-rule bg-white">
                {recent.docs.map((p) => (
                  <li key={p.id}>
                    <Link href={encodePathForUrl(p.path ?? '/')} className="block px-5 py-3.5 text-ink hover:bg-signal-tint hover:text-signal" aria-current={p.id === post.id ? 'page' : undefined}>
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
              {services.length ? (
                <div className="border-t border-rule bg-signal-tint/60 px-5 py-4">
                  <h2 className="text-step-0 font-semibold text-ink">Related services</h2>
                  <ul className="mt-2 space-y-1.5">
                    {services.map((sv) => (
                      <li key={sv.id}>
                        <Link href={encodePathForUrl(sv.path ?? '/')} className="link-text">
                          {sv.navigationLabel || sv.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </article>
      <RenderBlocks blocks={(post.layout ?? []) as LayoutBlock[]} ctx={{ doc: post, collection: 'posts', path: ctx.path, pageNumber: 1 }} />
      {more.docs.length ? (
        <section aria-labelledby="more-articles" className="bg-paper py-14 md:py-20">
          <div className="container-site">
            <SectionHeading id="more-articles" heading={post.displayType === 'campaign' ? 'More campaign stories' : 'More articles'} />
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
  const site = await getGlobal('site-settings')
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <TrackView event="view_case_study" params={{ project: cs.path ?? undefined, type: 'case_study' }} />
      <PageBanner title={cs.title} subtitle={cs.summary} media={cs.bannerImage ?? cs.coverImage ?? site.defaultBanner} crumbs={crumbs} />
      {client || cs.location ? (
        <div className="container-site pt-10">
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
        </div>
      ) : null}
      <section className="bg-white py-14">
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
