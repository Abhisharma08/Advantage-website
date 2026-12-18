import { cache } from 'react'

import {
  findDraftByPathKey,
  getRedirect,
  getRouteEntry,
  getRoutedDocument,
  isDraftMode,
  type RoutedCollection,
  type RoutedDoc,
} from '@/lib/cms/queries'
import {
  canonicalizePath,
  InvalidPathError,
  isReservedPath,
  normalizedKey,
  safeDecode,
} from './normalize'

export type Resolution =
  | {
      kind: 'content'
      collection: RoutedCollection
      doc: RoutedDoc
      path: string
      pageNumber: number
    }
  | { kind: 'redirect'; to: string }
  | { kind: 'notFound' }

const PAGINATED = /^(.*?)\/page\/(\d{1,4})$/

/**
 * Resolution order: exact content route → case/encoding-equivalent
 * route (redirect to canonical) → redirect table → 404. Unknown paths are never sent home.
 */
export const resolvePath = cache(async (segments: string[] | undefined): Promise<Resolution> => {
  let requested: string
  try {
    requested = canonicalizePath('/' + (segments ?? []).map((s) => safeDecode(s)).join('/'))
  } catch (e) {
    if (e instanceof InvalidPathError) return { kind: 'notFound' }
    throw e
  }
  if (requested !== '/' && isReservedPath(requested)) return { kind: 'notFound' }

  // Paginated listings: /blog/page/2 → page 2 of /blog
  let basePath = requested
  let pageNumber = 1
  const m = requested.match(PAGINATED)
  if (m) {
    pageNumber = Number(m[2])
    basePath = m[1] || '/'
    if (pageNumber < 2) return { kind: 'redirect', to: basePath }
  }

  const key = normalizedKey(basePath)
  const entry = await getRouteEntry(key)
  if (entry) {
    if (entry.path !== basePath) {
      return {
        kind: 'redirect',
        to:
          pageNumber > 1
            ? `${entry.path === '/' ? '' : entry.path}/page/${pageNumber}`
            : entry.path,
      }
    }
    const doc = await getRoutedDocument(entry.ownerCollection as RoutedCollection, entry.ownerId)
    if (doc)
      return {
        kind: 'content',
        collection: entry.ownerCollection as RoutedCollection,
        doc,
        path: entry.path,
        pageNumber,
      }
  }

  if (await isDraftMode()) {
    const draft = await findDraftByPathKey(key)
    if (draft)
      return {
        kind: 'content',
        collection: draft.collection,
        doc: draft.doc,
        path: draft.doc.path ?? basePath,
        pageNumber,
      }
  }

  if (pageNumber === 1) {
    const redirect = await getRedirect(normalizedKey(requested))
    if (redirect && normalizedKey(redirect.target) !== normalizedKey(requested))
      return { kind: 'redirect', to: redirect.target }
  }
  return { kind: 'notFound' }
})
