import Link from 'next/link'
import React from 'react'

import {
  PostCard,
  ServiceRow,
  ServiceTile,
  WorkCard,
  workFromCase,
  workFromPost,
  type WorkItem,
} from '@/components/ui/Cards'
import { Icon } from '@/components/ui/Icon'
import { isMediaDoc, Media } from '@/components/ui/Media'
import { RichText } from '@/components/ui/RichText'
import { Section, SectionHeading, SplitHeading } from '@/components/ui/Section'
import {
  listCaseStudies,
  listPosts,
  listServiceGroups,
  listServices,
  listTeam,
  listTestimonials,
  relationId,
} from '@/lib/cms/queries'
import { encodePathForUrl, slugify } from '@/lib/routing/normalize'
import type { CaseStudy, Post, Service, ServiceGroup } from '@/payload-types'
import type { BlockProps } from './types'
import { TestimonialCarouselClient } from './TestimonialCarouselClient'
import { WorkFilterClient } from './WorkFilterClient'

const LINE_COLOURS = ['bg-signal', 'bg-route', 'bg-stone'] as const
const STOP_RING = ['border-signal', 'border-route', 'border-stone'] as const

function hubPath(group: ServiceGroup): string | null {
  const hub = group.hub
  if (!hub || typeof hub.value !== 'object' || !hub.value) return null
  return (hub.value as { path?: string | null }).path ?? null
}

/**
 * Service route map — the services index drawn as transit lines. Each service group is a
 * line (colour band + identity on the left), each service a station (right). It doubles as
 * the site's service finder.
 */
async function RouteMap({
  heading,
  intro,
  settings,
}: {
  heading?: string | null
  intro?: string | null
  settings: BlockProps<'serviceCards'>['block']['settings']
}) {
  const [groups, services] = await Promise.all([listServiceGroups(), listServices({ limit: 200 })])
  const byGroup = new Map<number, Service[]>()
  for (const s of services) {
    const gid = relationId(s.group)
    if (!gid) continue
    byGroup.set(gid, [...(byGroup.get(gid) ?? []), s])
  }
  const lines = groups.filter((g) => byGroup.get(g.id)?.length)
  const id = heading ? `h-${slugify(heading).slice(0, 40)}` : undefined
  const LineHeading = heading ? 'h3' : 'h2'
  return (
    <Section settings={settings} labelledBy={id}>
      <div className="container-site">
        <SectionHeading id={id} heading={heading} intro={intro} />
        <div className="border-t border-rule">
          {lines.map((group, gi) => {
            const hub = hubPath(group)
            const groupServices = byGroup.get(group.id) ?? []
            const hubService = groupServices.find((s) => s.path === hub)
            const others = groupServices.filter((s) => s.path !== hub)
            const stations = others.length ? others : hubService ? [hubService] : []
            const line = LINE_COLOURS[gi % LINE_COLOURS.length]
            const ring = STOP_RING[gi % STOP_RING.length]
            const columns =
              stations.length > 14
                ? 'grid-cols-2 xl:grid-cols-3'
                : stations.length > 5
                  ? 'grid-cols-2'
                  : ''
            return (
              <nav
                key={group.id}
                aria-label={`${group.name} services`}
                className="grid gap-8 border-b border-rule py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
              >
                <div className="relative pl-6 lg:col-span-4">
                  <span
                    aria-hidden="true"
                    className={`absolute top-1 bottom-1 left-0 w-1.5 rounded-full ${line}`}
                  />
                  <LineHeading className="text-step-2">
                    {hub ? (
                      <Link
                        href={encodePathForUrl(hub)}
                        className="underline-offset-4 hover:underline"
                      >
                        {group.name}
                      </Link>
                    ) : (
                      group.name
                    )}
                  </LineHeading>
                  <p className="mt-2 text-step--1 font-semibold text-stone">
                    {groupServices.length} {groupServices.length === 1 ? 'service' : 'services'}
                  </p>
                  {hubService?.summary ? (
                    <p className="mt-4 text-stone">{hubService.summary}</p>
                  ) : null}
                  {hub ? (
                    <Link href={encodePathForUrl(hub)} className="link-text mt-5 inline-block">
                      Explore {group.name.toLowerCase()}
                    </Link>
                  ) : null}
                </div>
                <ol className={['grid gap-x-4 sm:gap-x-8 lg:col-span-8', columns].join(' ')}>
                  {stations.map((s) => (
                    <li key={s.id} className="relative border-b border-rule/70">
                      <Link
                        href={encodePathForUrl(s.path ?? '/')}
                        className="group flex min-h-12 items-center gap-2.5 py-2 text-step--1 font-semibold underline-offset-4 hover:text-signal-dark sm:gap-3 sm:text-step-0"
                      >
                        <span
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 shrink-0 rounded-full border-[3px] bg-white transition-colors group-hover:bg-current ${ring}`}
                        />
                        <span className="group-hover:underline">
                          {s.navigationLabel || s.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </nav>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

/** “What we do” cards: photo, overlapping green icon badge, green uppercase title. */
/** Services-hub index: one photo card per group with its service count, jumping to the group's section. */
async function GroupIndex({
  heading,
  intro,
  settings,
}: {
  heading?: string | null
  intro?: string | null
  settings: BlockProps<'serviceCards'>['block']['settings']
}) {
  const [groups, services] = await Promise.all([listServiceGroups(), listServices({ limit: 200 })])
  if (!groups.length) return null
  const count = (g: ServiceGroup) => services.filter((s) => relationId(s.group) === g.id).length
  const id = heading ? `h-${slugify(heading).slice(0, 40)}` : undefined
  return (
    <Section settings={settings} labelledBy={id}>
      <div className="container-site">
        <SectionHeading id={id} heading={heading} intro={intro} />
        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {groups.map((g) => {
            const n = count(g)
            return (
              <li key={g.id}>
                <a
                  href={`#${g.key}`}
                  className="group relative isolate flex h-44 flex-col justify-end overflow-hidden rounded-[var(--radius-md)] bg-ink p-6 text-white md:h-72"
                >
                  {isMediaDoc(g.image) ? (
                    <div className="absolute inset-0 -z-20">
                      <Media
                        media={g.image}
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        size="card"
                        className="h-full w-full"
                        imgClassName="transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                        alt=""
                      />
                    </div>
                  ) : null}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-night/90 via-night/45 to-night/5"
                  />
                  <span className="text-step-2 font-bold leading-tight">{g.name}</span>
                  <span className="mt-1 flex items-center gap-2 text-white/85">
                    {n} {n === 1 ? 'service' : 'services'}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="h-4 w-4 transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        d="M8 3v10M3.5 8.5L8 13l4.5-4.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-1.5 w-1/4 bg-route transition-[width] duration-300 group-hover:w-1/2 motion-reduce:transition-none"
                  />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}

/**
 * Service groups as tall photo panels: the group's name sits on its photo above a green placement
 * bar, the description and link below. Uses the hub service's cover photo when there is one
 * (larger than the group's own card image).
 */
async function GroupPanels({
  heading,
  intro,
  settings,
}: {
  heading?: string | null
  intro?: string | null
  settings: BlockProps<'serviceCards'>['block']['settings']
}) {
  const groups = (await listServiceGroups()).filter((g) => hubPath(g))
  if (!groups.length) return null
  const hubIds = groups
    .map((g) => (g.hub && typeof g.hub.value === 'object' && g.hub.value ? g.hub.value.id : null))
    .filter((x): x is number => typeof x === 'number')
  const hubs = hubIds.length ? await listServices({ ids: hubIds, limit: hubIds.length }) : []
  const photoFor = (g: ServiceGroup) => {
    const hubId = g.hub && typeof g.hub.value === 'object' && g.hub.value ? g.hub.value.id : null
    const cover = hubs.find((h) => h.id === hubId)?.coverImage
    return isMediaDoc(cover) && !cover.mimeType?.startsWith('video/') ? cover : g.image
  }
  const members = await Promise.all(groups.map((g) => listServices({ groupId: g.id })))
  const id = heading ? `h-${slugify(heading).slice(0, 40)}` : undefined
  const SHOWN = 6
  return (
    <Section settings={settings} labelledBy={id}>
      <div className="container-site">
        <SplitHeading id={id} heading={heading} intro={intro} />
        {/* A directory of what the business does: each group with its own services as links. */}
        <ul className="border-t border-ink/15">
          {groups.map((g, gi) => {
            const photo = photoFor(g)
            const hubId =
              g.hub && typeof g.hub.value === 'object' && g.hub.value ? g.hub.value.id : null
            const services = members[gi].filter((m) => m.id !== hubId && m.path)
            const href = encodePathForUrl(hubPath(g)!)
            return (
              <li
                key={g.id}
                className="grid gap-x-10 gap-y-6 border-b border-ink/15 py-10 md:grid-cols-12 md:py-12"
              >
                <div className="md:col-span-3">
                  <div className="overflow-hidden rounded-[var(--radius-md)] bg-paper">
                    {isMediaDoc(photo) ? (
                      <Media
                        media={photo}
                        sizes="(min-width: 768px) 22vw, 100vw"
                        size="card"
                        imgClassName="aspect-[2/1] h-auto w-full object-cover md:aspect-[4/3]"
                        alt=""
                      />
                    ) : (
                      <div className="aspect-[2/1] md:aspect-[4/3]" />
                    )}
                  </div>
                </div>
                <div className={services.length ? 'md:col-span-4' : 'md:col-span-7'}>
                  <h3 className="text-[clamp(1.6rem,1.3rem+1.1vw,2.25rem)] leading-tight">
                    <Link
                      href={href}
                      className="hover:underline hover:decoration-2 hover:underline-offset-4"
                    >
                      {g.name}
                    </Link>
                  </h3>
                  {g.description ? (
                    <p
                      className={[
                        'mt-3 line-clamp-3 text-body',
                        services.length ? 'max-w-[52ch]' : 'max-w-[68ch]',
                      ].join(' ')}
                    >
                      {g.description}
                    </p>
                  ) : null}
                  <Link href={href} className="link-text btn-more mt-5 inline-block font-semibold">
                    Explore {g.name.toLowerCase()}
                  </Link>
                </div>
                {services.length ? (
                  <div className="md:col-span-5">
                    <p className="text-step--1 font-medium text-stone">
                      {services.length} {services.length === 1 ? 'service' : 'services'}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {services.slice(0, SHOWN).map((m) => (
                        <li key={m.id}>
                          <Link
                            href={encodePathForUrl(m.path!)}
                            className="inline-flex min-h-10 items-center rounded-full border border-ink/15 px-4 text-step--1 text-ink transition-colors hover:border-signal hover:bg-tint motion-reduce:transition-none"
                          >
                            {m.navigationLabel || m.title}
                          </Link>
                        </li>
                      ))}
                      {services.length > SHOWN ? (
                        <li>
                          <Link
                            href={href}
                            className="inline-flex min-h-10 items-center rounded-full px-4 text-step--1 font-semibold text-signal hover:underline hover:underline-offset-4"
                          >
                            {services.length - SHOWN} more
                            <span className="sr-only"> {g.name.toLowerCase()} services</span>
                          </Link>
                        </li>
                      ) : null}
                    </ul>
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}

async function GroupCards({
  heading,
  intro,
  settings,
}: {
  heading?: string | null
  intro?: string | null
  settings: BlockProps<'serviceCards'>['block']['settings']
}) {
  const groups = (await listServiceGroups()).filter((g) => hubPath(g))
  if (!groups.length) return null
  const id = heading ? `h-${slugify(heading).slice(0, 40)}` : undefined
  return (
    <Section settings={settings} labelledBy={id}>
      <div className="container-site">
        <SectionHeading id={id} heading={heading} intro={intro} />
        <ul className="grid gap-8 md:grid-cols-3">
          {groups.map((g) => (
            <li key={g.id}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] bg-white text-center shadow-[0_18px_40px_-24px_rgba(5,7,72,0.35)] ring-1 ring-rule">
                <div className="relative">
                  {isMediaDoc(g.image) ? (
                    <Media
                      media={g.image}
                      sizes="(min-width: 768px) 30vw, 100vw"
                      size="card"
                      imgClassName="aspect-[3/2] h-auto w-full object-cover"
                      alt=""
                    />
                  ) : (
                    <div className="aspect-[3/2] bg-signal-tint" />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-8 left-1/2 grid h-16 w-16 -translate-x-1/2 place-items-center rounded-2xl bg-route text-white shadow-[0_10px_24px_-10px_rgba(74,188,30,0.9)]"
                  >
                    <Icon name={g.icon} className="h-8 w-8" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-6 pt-12 pb-8">
                  <h3 className="text-step-1 font-semibold uppercase tracking-[0.02em] text-signal">
                    <Link
                      href={encodePathForUrl(hubPath(g)!)}
                      className="after:absolute after:inset-0 hover:underline"
                    >
                      {g.name}
                    </Link>
                  </h3>
                  {g.description ? <p className="mt-3 text-body">{g.description}</p> : null}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export async function ServiceCardsBlock({ block }: BlockProps<'serviceCards'>) {
  if (block.mode === 'groups' && block.variant === 'panels')
    return <GroupPanels heading={block.heading} intro={block.intro} settings={block.settings} />
  if (block.mode === 'groups' && block.variant === 'index')
    return <GroupIndex heading={block.heading} intro={block.intro} settings={block.settings} />
  if (block.mode === 'groups' && block.variant === 'map')
    return <RouteMap heading={block.heading} intro={block.intro} settings={block.settings} />
  if (block.mode === 'groups')
    return <GroupCards heading={block.heading} intro={block.intro} settings={block.settings} />
  const ids =
    block.mode === 'manual'
      ? (block.services ?? []).map(relationId).filter((x): x is number => x !== null)
      : undefined
  const groupId = block.mode === 'group' ? relationId(block.group) : null
  if (block.mode === 'manual' && !ids?.length) return null
  const services = await listServices({ ids, groupId, limit: block.limit ?? 24 })
  if (!services.length) return null
  const id = block.heading ? `h-${slugify(block.heading).slice(0, 40)}` : undefined
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className="container-site">
        <SectionHeading id={id} heading={block.heading} intro={block.intro} />
        {block.variant === 'tiles' ? (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.id}>
                <ServiceTile service={s} headingLevel={block.heading ? 3 : 2} />
              </li>
            ))}
          </ul>
        ) : block.variant === 'list' ? (
          <ul className="columns-1 gap-10 sm:columns-2 lg:columns-3">
            {services.map((s) => (
              <li key={s.id} className="break-inside-avoid border-t border-rule py-3">
                <Link
                  href={encodePathForUrl(s.path ?? '/')}
                  className="font-semibold underline-offset-4 hover:underline"
                >
                  {s.navigationLabel || s.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="grid gap-x-10 md:grid-cols-2">
            {services.map((s) => (
              <li key={s.id}>
                <ServiceRow service={s} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}

async function collectWork(
  block: BlockProps<'portfolioGrid'>['block'],
  ctx: BlockProps<'portfolioGrid'>['ctx'],
): Promise<WorkItem[]> {
  const limit = block.limit ?? 6
  if (block.mode === 'manual') {
    const postIds: number[] = []
    const caseIds: number[] = []
    for (const it of block.items ?? []) {
      const id = relationId(it.value)
      if (!id) continue
      ;(it.relationTo === 'posts' ? postIds : caseIds).push(id)
    }
    const [posts, cases] = await Promise.all([
      postIds.length ? listPosts({ ids: postIds, limit: postIds.length }) : null,
      caseIds.length ? listCaseStudies({ ids: caseIds, limit: caseIds.length }) : null,
    ])
    const map = new Map<string, WorkItem>()
    for (const p of posts?.docs ?? []) map.set(`posts:${p.id}`, workFromPost(p as Post))
    for (const c of cases?.docs ?? []) map.set(`case-studies:${c.id}`, workFromCase(c as CaseStudy))
    return (block.items ?? [])
      .map((it) => map.get(`${it.relationTo}:${relationId(it.value)}`))
      .filter((x): x is WorkItem => !!x)
  }
  if (block.mode === 'related' && ctx.collection === 'services') {
    const related = ((ctx.doc as Service).relatedWork ?? []).map((r) => ({
      relationTo: r.relationTo,
      value: r.value,
    }))
    const fromService = await listPosts({ serviceId: ctx.doc.id, displayType: 'campaign', limit })
    const items: WorkItem[] = []
    for (const r of related) {
      if (typeof r.value !== 'object') continue
      items.push(
        r.relationTo === 'posts'
          ? workFromPost(r.value as Post)
          : workFromCase(r.value as CaseStudy),
      )
    }
    for (const p of fromService.docs)
      if (!items.some((i) => i.key === `posts:${p.id}`)) items.push(workFromPost(p as Post))
    return items.slice(0, limit)
  }
  const [cases, posts] = await Promise.all([
    listCaseStudies({ limit }),
    listPosts({ displayType: 'campaign', limit }),
  ])
  return [
    ...cases.docs.map((c) => workFromCase(c as CaseStudy)),
    ...posts.docs.map((p) => workFromPost(p as Post)),
  ]
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
    .slice(0, limit)
}

/** A large work card for the strip: the campaign image uncropped at 16:9, client and title. */
/** Large lead campaign: the image carries its own headline, so only client and title are added. */
function FeatureCard({ item }: { item: WorkItem }) {
  return (
    <article className="group relative">
      <div className="overflow-hidden rounded-[var(--radius-md)] bg-white/5 ring-1 ring-white/10">
        <Media
          media={item.cover as never}
          sizes="(min-width: 1024px) 56vw, 100vw"
          size="feature"
          imgClassName="aspect-video h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </div>
      {item.clientName ? (
        <p className="mt-5 text-step--1 font-medium text-route">{item.clientName}</p>
      ) : null}
      <h3 className="mt-1 max-w-[40ch] text-step-1 leading-snug font-medium tracking-normal text-white">
        <Link
          href={encodePathForUrl(item.path)}
          className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4"
          data-track="view_case_study"
        >
          {item.title}
        </Link>
      </h3>
    </article>
  )
}

/** Compact campaign row beside the lead one: thumbnail, client, two-line title. */
function ListCard({ item }: { item: WorkItem }) {
  return (
    <article className="group relative grid grid-cols-[7rem_1fr] items-start gap-4 sm:grid-cols-[11rem_1fr] sm:gap-5">
      <div className="overflow-hidden rounded-[var(--radius-sm)] bg-white/5 ring-1 ring-white/10">
        <Media
          media={item.cover as never}
          sizes="(min-width: 640px) 176px, 136px"
          size="card"
          imgClassName="aspect-video h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div>
        {item.clientName ? (
          <p className="text-step--1 font-medium text-route">{item.clientName}</p>
        ) : null}
        <h3 className="mt-1 line-clamp-3 text-step-0 leading-snug font-medium tracking-normal text-white sm:line-clamp-2">
          <Link
            href={encodePathForUrl(item.path)}
            className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4"
            data-track="view_case_study"
          >
            {item.title}
          </Link>
        </h3>
      </div>
    </article>
  )
}

export async function PortfolioGridBlock({ block, ctx }: BlockProps<'portfolioGrid'>) {
  const items = await collectWork(block, ctx)
  if (!items.length) return null
  const id = block.heading ? `h-${slugify(block.heading).slice(0, 40)}` : undefined
  let filters: Array<{ id: number; label: string }> = []
  if (block.showFilters) {
    const serviceIds = [...new Set(items.flatMap((i) => i.serviceIds))]
    const services = serviceIds.length
      ? await listServices({ ids: serviceIds, limit: serviceIds.length })
      : []
    filters = services.map((s) => ({ id: s.id, label: s.navigationLabel || s.title }))
  }
  if (block.layout === 'strip') {
    return (
      <Section settings={block.settings} labelledBy={id}>
        <div className="container-site">
          <SplitHeading
            id={id}
            heading={block.heading}
            intro={block.intro}
            action={
              block.viewAllLabel ? (
                <Link href="/our-work" className="link-text btn-more font-semibold">
                  {block.viewAllLabel}
                </Link>
              ) : null
            }
          />
          <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <FeatureCard item={items[0]} />
            </div>
            {items.length > 1 ? (
              <ul className="flex flex-col gap-7 lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-12">
                {items.slice(1, 4).map((i) => (
                  <li key={i.key}>
                    <ListCard item={i} />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </Section>
    )
  }
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className="container-site">
        <SplitHeading
          id={id}
          heading={block.heading}
          intro={block.intro}
          action={
            block.viewAllLabel ? (
              <Link href="/our-work" className="link-text btn-more font-semibold">
                {block.viewAllLabel}
              </Link>
            ) : null
          }
        />
        <WorkFilterClient
          filters={filters}
          items={items.map((i) => ({
            key: i.key,
            serviceIds: i.serviceIds,
            node: <WorkCard item={i} headingLevel={block.heading ? 3 : 2} />,
          }))}
        />
      </div>
    </Section>
  )
}

export async function ArticleFeedBlock({ block, ctx }: BlockProps<'articleFeed'>) {
  const limit = block.limit ?? 3
  const page = block.paginate ? ctx.pageNumber : 1
  const search = block.paginate ? ctx.search : undefined
  const result = await listPosts({
    page,
    limit,
    search,
    displayType: block.displayType ?? 'all',
    categoryId: block.mode === 'category' ? relationId(block.category) : null,
    serviceId: block.mode === 'service' ? relationId(block.service) : null,
    ids:
      block.mode === 'manual'
        ? (block.posts ?? []).map(relationId).filter((x): x is number => x !== null)
        : undefined,
  })
  if (!result.docs.length && !search) return null
  const id = block.heading ? `h-${slugify(block.heading).slice(0, 40)}` : undefined
  const base = ctx.path === '/' ? '' : ctx.path
  const pageHref = (n: number) =>
    encodePathForUrl(n === 1 ? ctx.path : `${base}/page/${n}`) +
    (search ? `?search=${encodeURIComponent(search)}` : '')
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className="container-site">
        <SectionHeading id={id} heading={block.heading} intro={block.intro} />
        {block.paginate ? (
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <form
              action={encodePathForUrl(ctx.path)}
              method="get"
              role="search"
              className="flex w-full max-w-md gap-2"
            >
              <label htmlFor="feed-search" className="sr-only">
                Search articles
              </label>
              <input
                id="feed-search"
                name="search"
                type="search"
                defaultValue={search}
                maxLength={80}
                placeholder="Search blogs…"
                className="min-w-0 flex-1 rounded-full border border-ink/25 bg-white px-5 py-2.5"
              />
              <button type="submit" className="btn btn-primary min-h-11 px-5 py-2">
                Search
              </button>
            </form>
            {search ? (
              <p role="status" className="text-body">
                {result.totalDocs} {result.totalDocs === 1 ? 'article' : 'articles'} for “{search}”.{' '}
                <Link href={encodePathForUrl(ctx.path)} className="link-text">
                  Show all articles
                </Link>
              </p>
            ) : null}
          </div>
        ) : null}
        {search && !result.docs.length ? (
          <p className="rounded-[var(--radius-md)] bg-signal-tint px-6 py-8 text-center text-body">
            No articles match “{search}”. Try a shorter word, such as “retail” or “metro”.
          </p>
        ) : null}
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {result.docs.map((p) => (
            <li key={p.id}>
              <PostCard post={p as Post} headingLevel={block.heading ? 3 : 2} />
            </li>
          ))}
        </ul>
        {block.paginate && result.totalPages > 1 ? (
          <nav aria-label="Article pages" className="mt-14 flex flex-wrap items-center gap-2">
            {result.hasPrevPage && result.prevPage ? (
              <Link className="btn btn-secondary" href={pageHref(result.prevPage)} rel="prev">
                Newer articles
              </Link>
            ) : null}
            <ol className="flex flex-wrap gap-1">
              {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((n) => (
                <li key={n}>
                  <Link
                    href={pageHref(n)}
                    aria-current={n === page ? 'page' : undefined}
                    className={[
                      'grid h-11 min-w-11 place-items-center rounded-[var(--radius-sm)] px-3 font-semibold',
                      n === page ? 'bg-ink text-white' : 'hover:bg-rule',
                    ].join(' ')}
                  >
                    <span className="sr-only">Page </span>
                    {n}
                  </Link>
                </li>
              ))}
            </ol>
            {result.hasNextPage && result.nextPage ? (
              <Link className="btn btn-secondary" href={pageHref(result.nextPage)} rel="next">
                Older articles
              </Link>
            ) : null}
          </nav>
        ) : null}
      </div>
    </Section>
  )
}

export async function TestimonialsBlock({ block }: BlockProps<'testimonials'>) {
  const ids = (block.testimonials ?? []).map(relationId).filter((x): x is number => x !== null)
  if (!ids.length) return null
  const items = await listTestimonials(ids) // approved only (access control)
  if (!items.length) return null
  const id = block.heading ? `h-${slugify(block.heading).slice(0, 40)}` : undefined
  if (block.variant === 'carousel') {
    // A navy panel on a white band: stands apart from dark and tinted sections on either side.
    return (
      <section
        id={block.settings?.anchorId || undefined}
        aria-labelledby={id}
        className="bg-white py-14 md:py-20"
      >
        <div className="container-site">
          <div className="on-dark relative isolate overflow-hidden rounded-[var(--radius-md)] bg-ink px-6 py-12 sm:px-10 md:py-16 lg:px-16">
            <span aria-hidden="true" className="absolute top-0 left-0 h-full w-1.5 bg-route" />
            <TestimonialCarouselClient
              heading={block.heading}
              headingId={id}
              items={items.map((t) => ({
                id: t.id,
                quote: t.quote,
                name: t.attributionName,
                detail: [t.role, t.company].filter(Boolean).join(', ') || null,
              }))}
            />
          </div>
        </div>
      </section>
    )
  }
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className="container-site">
        <SectionHeading id={id} heading={block.heading} />
        <ul
          className={
            block.variant === 'list' ? 'space-y-10' : 'grid gap-10 md:grid-cols-2 lg:grid-cols-3'
          }
        >
          {items.map((t) => (
            <li key={t.id}>
              <figure className="border-l-4 border-route pl-6">
                <blockquote className="text-step-1">{t.quote}</blockquote>
                <figcaption className="mt-4 text-stone">
                  <span className="font-semibold text-ink [.on-dark_&]:text-white">
                    {t.attributionName}
                  </span>
                  {t.role || t.company ? `, ${[t.role, t.company].filter(Boolean).join(', ')}` : ''}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export async function TeamGridBlock({ block }: BlockProps<'teamGrid'>) {
  const ids = (block.members ?? []).map(relationId).filter((x): x is number => x !== null)
  const members = await listTeam(ids) // approved only
  if (!members.length) return null
  const id = block.heading ? `h-${slugify(block.heading).slice(0, 40)}` : undefined
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className="container-site">
        <SectionHeading id={id} heading={block.heading} />
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m) => (
            <li key={m.id}>
              {isMediaDoc(m.headshot) ? (
                <Media
                  media={m.headshot}
                  sizes="(min-width: 1024px) 30vw, 50vw"
                  size="card"
                  imgClassName="aspect-[4/5] h-auto w-full object-cover"
                />
              ) : null}
              <h3 className="mt-4 text-step-1">{m.name}</h3>
              {m.position ? <p className="text-stone">{m.position}</p> : null}
              <RichText data={m.bio} className="mt-3 text-step--1" />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export async function RelatedContentBlock({ block, ctx }: BlockProps<'relatedContent'>) {
  type Item = { key: string; title: string; path: string; summary?: string | null; cover?: unknown }
  const items: Item[] = []
  const push = (relationTo: string, value: unknown) => {
    if (!value || typeof value !== 'object') return
    const v = value as {
      id: number
      title?: string
      path?: string | null
      summary?: string | null
      excerpt?: string | null
      coverImage?: unknown
    }
    if (!v.path || !v.title) return
    items.push({
      key: `${relationTo}:${v.id}`,
      title: v.title,
      path: v.path,
      summary: v.summary ?? v.excerpt,
      cover: v.coverImage,
    })
  }
  if (block.mode === 'manual') {
    for (const r of block.items ?? []) push(r.relationTo, r.value)
  } else {
    const d = ctx.doc as unknown as Record<string, unknown>
    const rel = (d.relatedContent ?? []) as Array<{ relationTo: string; value: unknown }>
    for (const r of rel) push(r.relationTo, r.value)
    for (const s of (d.relatedServices ?? []) as unknown[]) push('services', s)
    for (const c of (d.relatedCaseStudies ?? []) as unknown[]) push('case-studies', c)
  }
  const unique = items
    .filter((it, i) => items.findIndex((x) => x.key === it.key) === i)
    .slice(0, block.limit ?? 3)
  if (!unique.length) return null
  return (
    <Section settings={block.settings}>
      <div className="container-site">
        {block.heading ? <h2 className="mb-8 text-step-3">{block.heading}</h2> : null}
        <ul className="grid gap-8 md:grid-cols-3">
          {unique.map((it) => (
            <li key={it.key} className="group relative border-t-2 border-ink pt-4">
              <h3 className="text-step-1">
                <Link
                  href={encodePathForUrl(it.path)}
                  className="after:absolute after:inset-0 group-hover:underline"
                >
                  {it.title}
                </Link>
              </h3>
              {it.summary ? <p className="mt-2 line-clamp-3 text-stone">{it.summary}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
