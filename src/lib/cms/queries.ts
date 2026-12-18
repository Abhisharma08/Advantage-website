/**
 * Frontend data access. Published reads run as the anonymous public (overrideAccess: false,
 * no user) so access control enforces published/approved constraints, and are cached with
 * tags. Draft-mode reads bypass the cache and run as the authenticated preview user.
 */
import config from '@payload-config'
import { draftMode, headers } from 'next/headers'
import { unstable_cache } from 'next/cache'
import { getPayload, type CollectionSlug, type Where } from 'payload'
import { cache } from 'react'

import type {
  CaseStudy,
  Client,
  Form,
  Page,
  Post,
  Redirect,
  RouteRegistry,
  Service,
  ServiceGroup,
  Team,
  Testimonial,
} from '@/payload-types'
import { CONTENT_TAG, ROUTES_TAG, collectionTag, docTag, globalTag } from './revalidate'

export const getPayloadClient = cache(() => getPayload({ config }))

export type RoutedCollection = 'pages' | 'services' | 'posts' | 'case-studies'
export type RoutedDoc = Page | Service | Post | CaseStudy

export const isDraftMode = cache(async () => {
  try {
    return (await draftMode()).isEnabled
  } catch {
    return false
  }
})

/** The logged-in CMS user for preview requests (null for the public). */
export const getPreviewUser = cache(async () => {
  if (!(await isDraftMode())) return null
  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: await headers() })
  return user ?? null
})

/* ---------------- routing ---------------- */

export const getRouteEntry = cache((key: string) =>
  unstable_cache(
    async (): Promise<RouteRegistry | null> => {
      const payload = await getPayloadClient()
      const res = await payload.find({
        collection: 'route-registry',
        where: { and: [{ normalizedKey: { equals: key } }, { published: { equals: true } }] },
        limit: 1,
        depth: 0,
        overrideAccess: true, // trusted server lookup; only published rows are selected
      })
      return res.docs[0] ?? null
    },
    ['route-entry', key],
    { tags: [ROUTES_TAG] },
  )(),
)

export const getRedirect = cache((key: string) =>
  unstable_cache(
    async (): Promise<{ target: string } | null> => {
      const payload = await getPayloadClient()
      const res = await payload.find({
        collection: 'redirects',
        where: { and: [{ fromKey: { equals: key } }, { active: { equals: true } }] },
        limit: 1,
        depth: 0,
        overrideAccess: true,
      })
      const r = res.docs[0] as Redirect | undefined
      if (!r) return null
      if (r.toType === 'path' && r.toPath) return { target: r.toPath }
      if (r.toType === 'reference' && r.toReference) {
        const ref = r.toReference
        const id = typeof ref.value === 'object' ? ref.value.id : ref.value
        const owner = await payload.find({
          collection: 'route-registry',
          where: {
            and: [
              { ownerCollection: { equals: ref.relationTo } },
              { ownerId: { equals: String(id) } },
              { published: { equals: true } },
            ],
          },
          limit: 1,
          depth: 0,
          overrideAccess: true,
        })
        return owner.docs[0] ? { target: owner.docs[0].path } : null
      }
      return null
    },
    ['redirect', key],
    { tags: [ROUTES_TAG] },
  )(),
)

export const listPublishedRoutes = unstable_cache(
  async (): Promise<RouteRegistry[]> => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'route-registry',
      where: { published: { equals: true } },
      limit: 2000,
      depth: 0,
      overrideAccess: true,
      sort: 'path',
    })
    return res.docs
  },
  ['published-routes'],
  { tags: [ROUTES_TAG] },
)

/** Published pages (title, path, description) for llms.txt. */
export const listPages = unstable_cache(
  async () => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'pages',
      where: { _status: { equals: 'published' } },
      limit: 200,
      depth: 0,
      overrideAccess: false,
      sort: 'title',
      select: { title: true, path: true, isHome: true, pageType: true, meta: true },
    })
    return res.docs
  },
  ['published-pages'],
  { tags: [collectionTag('pages'), CONTENT_TAG] },
)

/* ---------------- documents ---------------- */

export const getRoutedDocument = cache(
  async (collection: RoutedCollection, id: string | number): Promise<RoutedDoc | null> => {
    const payload = await getPayloadClient()
    if (await isDraftMode()) {
      const user = await getPreviewUser()
      if (!user) return null
      return (await payload
        .findByID({ collection, id, depth: 2, draft: true, overrideAccess: false, user })
        .catch(() => null)) as RoutedDoc | null
    }
    return unstable_cache(
      async () =>
        (await payload
          .findByID({ collection, id, depth: 2, draft: false, overrideAccess: false })
          .catch(() => null)) as RoutedDoc | null,
      ['doc', collection, String(id)],
      { tags: [docTag(collection, id), collectionTag(collection), CONTENT_TAG] },
    )()
  },
)

/** In draft mode, unpublished documents are not in the registry yet: find them by path. */
export const findDraftByPathKey = cache(
  async (key: string): Promise<{ collection: RoutedCollection; doc: RoutedDoc } | null> => {
    const user = await getPreviewUser()
    if (!user) return null
    const payload = await getPayloadClient()
    for (const collection of ['pages', 'services', 'posts', 'case-studies'] as const) {
      const res = await payload.find({
        collection,
        where: { pathKey: { equals: key } },
        draft: true,
        limit: 1,
        depth: 2,
        overrideAccess: false,
        user,
      })
      if (res.docs[0]) return { collection, doc: res.docs[0] as RoutedDoc }
    }
    return null
  },
)

/* ---------------- globals ---------------- */

export const getGlobal = cache(
  <T extends 'header' | 'footer' | 'site-settings' | 'seo-settings'>(slug: T) =>
    unstable_cache(
      async () => {
        const payload = await getPayloadClient()
        return payload.findGlobal({ slug, depth: 2, overrideAccess: false })
      },
      ['global', slug],
      { tags: [globalTag(slug), CONTENT_TAG] },
    )(),
)

/* ---------------- listings ---------------- */

function cached<TArgs extends unknown[], TResult>(
  name: string,
  fn: (...args: TArgs) => Promise<TResult>,
  tags: string[],
) {
  return cache((...args: TArgs) =>
    unstable_cache(() => fn(...args), [name, JSON.stringify(args)], {
      tags: [...tags, CONTENT_TAG],
    })(),
  )
}

export const listServiceGroups = cached(
  'service-groups',
  async (): Promise<ServiceGroup[]> => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'service-groups',
      sort: 'order',
      limit: 50,
      depth: 1,
      overrideAccess: false,
    })
    return res.docs
  },
  [collectionTag('service-groups')],
)

export const listServices = cached(
  'services',
  async (
    opts: { groupId?: number | null; ids?: number[]; limit?: number } = {},
  ): Promise<Service[]> => {
    const payload = await getPayloadClient()
    const where: Where[] = []
    if (opts.groupId) where.push({ group: { equals: opts.groupId } })
    if (opts.ids?.length) where.push({ id: { in: opts.ids } })
    const res = await payload.find({
      collection: 'services',
      where: where.length ? { and: where } : undefined,
      sort: ['order', 'title'],
      limit: opts.limit ?? 100,
      depth: 1,
      overrideAccess: false,
      select: {
        title: true,
        navigationLabel: true,
        summary: true,
        coverImage: true,
        bannerImage: true,
        path: true,
        group: true,
        order: true,
      },
    })
    if (opts.ids?.length) {
      const order = new Map(opts.ids.map((id, i) => [id, i]))
      return [...res.docs].sort(
        (a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0),
      ) as Service[]
    }
    return res.docs as Service[]
  },
  [collectionTag('services')],
)

export type PostListOptions = {
  page?: number
  limit?: number
  displayType?: 'all' | 'insight' | 'campaign'
  categoryId?: number | null
  serviceId?: number | null
  ids?: number[]
  excludeId?: number | null
  search?: string
}

async function findPosts(opts: PostListOptions = {}) {
  const payload = await getPayloadClient()
  const where: Where[] = []
  if (opts.displayType && opts.displayType !== 'all')
    where.push({ displayType: { equals: opts.displayType } })
  if (opts.categoryId) where.push({ categories: { in: [opts.categoryId] } })
  if (opts.serviceId) where.push({ relatedServices: { in: [opts.serviceId] } })
  if (opts.ids?.length) where.push({ id: { in: opts.ids } })
  if (opts.excludeId) where.push({ id: { not_equals: opts.excludeId } })
  if (opts.search)
    where.push({ or: [{ title: { like: opts.search } }, { excerpt: { like: opts.search } }] })
  return payload.find({
    collection: 'posts',
    where: where.length ? { and: where } : undefined,
    sort: '-publishedAt',
    page: opts.page ?? 1,
    limit: opts.limit ?? 9,
    depth: 1,
    overrideAccess: false,
    select: {
      title: true,
      excerpt: true,
      coverImage: true,
      path: true,
      publishedAt: true,
      displayType: true,
      categories: true,
      client: true,
      relatedServices: true,
    },
  })
}

const listPostsCached = cached('posts', (opts: PostListOptions = {}) => findPosts(opts), [
  collectionTag('posts'),
])

/**
 * Published posts. Search results are not cached: every distinct search term would otherwise add a
 * persistent cache entry, which visitors could use to fill the server's disk.
 */
export function listPosts(opts: PostListOptions = {}) {
  return opts.search ? findPosts(opts) : listPostsCached(opts)
}

export const listCaseStudies = cached(
  'case-studies',
  async (opts: { limit?: number; ids?: number[] } = {}) => {
    const payload = await getPayloadClient()
    return payload.find({
      collection: 'case-studies',
      where: opts.ids?.length ? { id: { in: opts.ids } } : undefined,
      sort: '-publishedAt',
      limit: opts.limit ?? 12,
      depth: 1,
      overrideAccess: false,
      select: {
        title: true,
        summary: true,
        coverImage: true,
        path: true,
        client: true,
        relatedServices: true,
        publishedAt: true,
      },
    })
  },
  [collectionTag('case-studies')],
)

export const listClients = cached(
  'clients',
  async (
    opts: { featuredOnly?: boolean; ids?: number[]; limit?: number } = {},
  ): Promise<Client[]> => {
    const payload = await getPayloadClient()
    const where: Where[] = []
    if (opts.featuredOnly) where.push({ featured: { equals: true } })
    if (opts.ids?.length) where.push({ id: { in: opts.ids } })
    const res = await payload.find({
      collection: 'clients',
      where: where.length ? { and: where } : undefined,
      sort: 'order',
      limit: opts.limit ?? 100,
      depth: 1,
      overrideAccess: false, // only approved clients are readable publicly
    })
    return res.docs
  },
  [collectionTag('clients')],
)

export const listTestimonials = cached(
  'testimonials',
  async (ids: number[]): Promise<Testimonial[]> => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'testimonials',
      where: ids.length ? { id: { in: ids } } : undefined,
      sort: 'order',
      limit: 50,
      depth: 1,
      overrideAccess: false,
    })
    return res.docs
  },
  [collectionTag('testimonials')],
)

export const listTeam = cached(
  'team',
  async (ids: number[]): Promise<Team[]> => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'team',
      where: ids.length ? { id: { in: ids } } : undefined,
      sort: 'order',
      limit: 50,
      depth: 1,
      overrideAccess: false,
    })
    return res.docs
  },
  [collectionTag('team')],
)

export const getForm = cached(
  'form',
  async (id: number): Promise<Form | null> => {
    const payload = await getPayloadClient()
    return payload
      .findByID({ collection: 'forms', id, depth: 1, overrideAccess: false })
      .catch(() => null)
  },
  [collectionTag('forms')],
)

export const getFormByKey = cached(
  'form-key',
  async (key: string): Promise<Form | null> => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'forms',
      where: { key: { equals: key } },
      limit: 1,
      depth: 1,
      overrideAccess: false,
    })
    return res.docs[0] ?? null
  },
  [collectionTag('forms')],
)

export function relationId(value: unknown): number | null {
  if (typeof value === 'number') return value
  if (value && typeof value === 'object' && 'id' in value) return (value as { id: number }).id
  return null
}

export function isPopulated<T extends { id: number }>(
  value: number | T | null | undefined,
): value is T {
  return typeof value === 'object' && value !== null
}

export type { CollectionSlug }
