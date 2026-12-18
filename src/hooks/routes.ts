/**
 * Route ownership:
 * - `computePath` derives the canonical path, rejects reserved/system routes and refuses
 *   paths already owned by a different document (any routed collection, any status).
 * - `syncRoute` runs after every write, inspects the stored *published* main document and
 *   upserts the route registry row. When a published path changes, the old path becomes a
 *   permanent redirect that targets the document itself (so later renames never chain).
 * - `releaseRoute` removes ownership when a document is deleted.
 * The registry's unique `normalizedKey` index is the final transactional guard.
 */
import {
  ValidationError,
  type CollectionAfterChangeHook,
  type CollectionAfterDeleteHook,
  type CollectionBeforeValidateHook,
  type PayloadRequest,
} from 'payload'

import { ROUTE_PREFIX, type RouteStrategy } from '@/fields/route'
import {
  CONTENT_TAG,
  ROUTES_TAG,
  SITEMAP_TAG,
  collectionTag,
  docTag,
  revalidate,
} from '@/lib/cms/revalidate'
import {
  canonicalizePath,
  InvalidPathError,
  isReservedPath,
  joinPath,
  normalizedKey,
} from '@/lib/routing/normalize'

export const ROUTED_COLLECTIONS = ['pages', 'services', 'posts', 'case-studies'] as const
export type RoutedCollection = (typeof ROUTED_COLLECTIONS)[number]

type RoutedDoc = {
  id: number | string
  slug?: string | null
  path?: string | null
  isHome?: boolean | null
  parent?: number | string | { id: number | string; path?: string | null } | null
  _status?: 'draft' | 'published' | null
  title?: string | null
  updatedAt?: string
  meta?: { noindex?: boolean | null } | null
}

const MAX_PARENT_DEPTH = 5

async function parentPath(
  req: PayloadRequest,
  parent: RoutedDoc['parent'],
  selfId?: number | string,
): Promise<string> {
  let current = parent
  const segments: string[] = []
  for (let depth = 0; current && depth < MAX_PARENT_DEPTH; depth++) {
    const id = typeof current === 'object' ? current.id : current
    if (selfId !== undefined && String(id) === String(selfId)) {
      throw new ValidationError({
        collection: 'pages',
        errors: [{ path: 'parent', message: 'A page cannot be its own parent' }],
      })
    }
    const doc = (await req.payload.findByID({
      collection: 'pages',
      id,
      depth: 0,
      draft: true,
      overrideAccess: true,
      req,
      select: { slug: true, parent: true, isHome: true },
    })) as RoutedDoc | null
    if (!doc || doc.isHome) break
    segments.unshift(doc.slug ?? '')
    current = doc.parent
  }
  return joinPath(...segments)
}

export function computePath(
  strategy: RouteStrategy,
  collection: RoutedCollection,
): CollectionBeforeValidateHook {
  return async ({ data, originalDoc, req }) => {
    if (!data) return data
    const merged = { ...(originalDoc ?? {}), ...data } as RoutedDoc
    let path: string
    try {
      if (strategy === 'page' && merged.isHome) {
        path = '/'
      } else {
        const slug = (merged.slug ?? '').trim()
        if (!slug) return data // required-field validation reports this
        const prefix =
          strategy === 'page'
            ? await parentPath(req, merged.parent, merged.id)
            : ROUTE_PREFIX[strategy]
        path = joinPath(prefix, slug)
      }
      if (path !== '/' && isReservedPath(path)) {
        throw new ValidationError({
          collection,
          errors: [{ path: 'slug', message: `"${path}" is reserved for the system` }],
        })
      }
    } catch (e) {
      if (e instanceof InvalidPathError) {
        throw new ValidationError({ collection, errors: [{ path: 'slug', message: e.message }] })
      }
      throw e
    }

    const key = normalizedKey(path)
    const selfId = originalDoc?.id
    // 1) Registry ownership (published routes)
    const owned = await req.payload.find({
      collection: 'route-registry',
      where: { normalizedKey: { equals: key } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
      req,
    })
    const owner = owned.docs[0]
    if (
      owner &&
      !(owner.ownerCollection === collection && String(owner.ownerId) === String(selfId))
    ) {
      throw new ValidationError({
        collection,
        errors: [
          {
            path: 'slug',
            message: `The URL ${path} is already used by another ${owner.ownerCollection} document`,
          },
        ],
      })
    }
    // 2) Unpublished documents in any routed collection claiming the same path
    for (const other of ROUTED_COLLECTIONS) {
      const clash = await req.payload.find({
        collection: other,
        where: {
          and: [
            { pathKey: { equals: key } },
            ...(other === collection && selfId !== undefined
              ? [{ id: { not_equals: selfId } }]
              : []),
          ],
        },
        limit: 5,
        depth: 0,
        draft: true,
        overrideAccess: true,
        req,
        select: { pathKey: true },
      })
      if (clash.totalDocs > 0) {
        throw new ValidationError({
          collection,
          errors: [
            {
              path: 'slug',
              message: `The URL ${path} is already claimed by another ${other} document`,
            },
          ],
        })
      }
    }
    // Home uniqueness
    if (strategy === 'page' && merged.isHome) {
      const homes = await req.payload.find({
        collection: 'pages',
        where: {
          and: [
            { isHome: { equals: true } },
            ...(selfId !== undefined ? [{ id: { not_equals: selfId } }] : []),
          ],
        },
        limit: 1,
        depth: 0,
        draft: true,
        overrideAccess: true,
        req,
      })
      if (homes.totalDocs > 0) {
        throw new ValidationError({
          collection,
          errors: [{ path: 'isHome', message: 'Another page is already the home page' }],
        })
      }
    }
    data.path = path
    data.pathKey = key
    return data
  }
}

async function storedPublished(
  req: PayloadRequest,
  collection: RoutedCollection,
  id: number | string,
): Promise<RoutedDoc | null> {
  const doc = (await req.payload.db.findOne({
    collection,
    where: { id: { equals: id } },
    req,
  })) as RoutedDoc | null
  return doc && doc._status === 'published' ? doc : null
}

export function syncRoute(collection: RoutedCollection): CollectionAfterChangeHook {
  return async ({ doc, req, context }) => {
    if (context?.skipRouteSync) return doc
    const published = await storedPublished(req, collection, doc.id)
    const existing = await req.payload.find({
      collection: 'route-registry',
      where: {
        and: [{ ownerCollection: { equals: collection } }, { ownerId: { equals: String(doc.id) } }],
      },
      limit: 1,
      depth: 0,
      overrideAccess: true,
      req,
    })
    const entry = existing.docs[0]
    const tags = [CONTENT_TAG, collectionTag(collection), docTag(collection, doc.id)]

    if (!published?.path) {
      if (entry?.published) {
        await req.payload.update({
          collection: 'route-registry',
          id: entry.id,
          data: { published: false },
          overrideAccess: true,
          req,
        })
        tags.push(ROUTES_TAG, SITEMAP_TAG)
      }
      await revalidate(req, tags)
      return doc
    }

    const path = canonicalizePath(published.path)
    const key = normalizedKey(path)
    const data = {
      path,
      normalizedKey: key,
      ownerCollection: collection,
      ownerId: String(doc.id),
      owner: { relationTo: collection, value: Number(doc.id) } as never,
      published: true,
      noindex: Boolean(published.meta?.noindex),
      title: published.title ?? null,
      lastModified: published.updatedAt ?? new Date().toISOString(),
    }

    if (entry) {
      const previousPath = entry.path as string
      if (entry.published && normalizedKey(previousPath) !== key && !context?.skipAutoRedirect) {
        await upsertDocRedirect(req, previousPath, collection, doc.id)
      }
      await req.payload.update({
        collection: 'route-registry',
        id: entry.id,
        data,
        overrideAccess: true,
        req,
      })
    } else {
      await req.payload.create({ collection: 'route-registry', data, overrideAccess: true, req })
    }
    // A live content route always wins: deactivate any redirect whose source is this path.
    const shadowed = await req.payload.find({
      collection: 'redirects',
      where: { and: [{ fromKey: { equals: key } }, { active: { equals: true } }] },
      depth: 0,
      overrideAccess: true,
      req,
    })
    for (const r of shadowed.docs) {
      await req.payload.update({
        collection: 'redirects',
        id: r.id,
        data: {
          active: false,
          notes: `${r.notes ? `${r.notes}\n` : ''}Deactivated: ${path} is now a published ${collection} route.`,
        },
        overrideAccess: true,
        req,
        context: { skipRedirectValidation: true },
      })
    }
    tags.push(ROUTES_TAG, SITEMAP_TAG)
    await revalidate(req, tags)
    return doc
  }
}

async function upsertDocRedirect(
  req: PayloadRequest,
  fromPath: string,
  collection: RoutedCollection,
  id: number | string,
) {
  const fromKey = normalizedKey(fromPath)
  const existing = await req.payload.find({
    collection: 'redirects',
    where: { fromKey: { equals: fromKey } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
    req,
  })
  const data = {
    from: fromPath,
    fromKey,
    toType: 'reference' as const,
    toReference: { relationTo: collection, value: Number(id) } as never,
    reason: 'pathChange' as const,
    active: true,
    notes: `Created automatically when the published URL changed (${new Date().toISOString().slice(0, 10)}).`,
  }
  if (existing.docs[0]) {
    await req.payload.update({
      collection: 'redirects',
      id: existing.docs[0].id,
      data,
      overrideAccess: true,
      req,
    })
  } else {
    await req.payload.create({ collection: 'redirects', data, overrideAccess: true, req })
  }
}

export function releaseRoute(collection: RoutedCollection): CollectionAfterDeleteHook {
  return async ({ doc, req }) => {
    await req.payload.delete({
      collection: 'route-registry',
      where: {
        and: [{ ownerCollection: { equals: collection } }, { ownerId: { equals: String(doc.id) } }],
      },
      overrideAccess: true,
      req,
    })
    await revalidate(req, [
      CONTENT_TAG,
      ROUTES_TAG,
      SITEMAP_TAG,
      collectionTag(collection),
      docTag(collection, doc.id),
    ])
    return doc
  }
}
