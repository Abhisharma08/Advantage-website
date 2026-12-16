import { APIError, type CollectionAfterChangeHook, type CollectionBeforeChangeHook, type CollectionSlug } from 'payload'

import { isPublisher } from '@/access'

/**
 * Publishing controls (master prompt §11):
 * - Non-publishers (authors) cannot publish: any write carrying `_status: 'published'` is rejected,
 *   whether it arrives through REST, GraphQL or the Local API with `overrideAccess: false`.
 * - Non-publishers cannot unpublish: after the write, the stored main document is checked; if it
 *   flipped from published to draft, the operation throws and Payload rolls back the transaction.
 *   Draft saves never touch the main document, so they pass.
 * Trusted server code (seed/migration scripts with overrideAccess and no user) is not restricted.
 */
export const preventUnauthorisedPublish: CollectionBeforeChangeHook = ({ data, req }) => {
  if (!req.user) return data
  if (isPublisher(req.user)) return data
  if (data?._status === 'published') {
    throw new APIError('You do not have permission to publish. Save a draft and ask an editor to review it.', 403)
  }
  return data
}

export const preventUnauthorisedUnpublish: CollectionAfterChangeHook = async ({ collection, doc, previousDoc, req, operation }) => {
  if (operation !== 'update' || !req.user || isPublisher(req.user)) return doc
  if (previousDoc?._status !== 'published') return doc
  const stored = (await req.payload.db.findOne({
    collection: collection.slug as CollectionSlug,
    where: { id: { equals: doc.id } },
    req,
  })) as { _status?: string } | null
  if (stored && stored._status !== 'published') {
    throw new APIError('You do not have permission to unpublish content.', 403)
  }
  return doc
}

/** Records the creating user for ownership rules (authors edit only their own documents). */
export const setCreatedBy: CollectionBeforeChangeHook = ({ data, operation, req }) => {
  if (operation === 'create' && req.user && !data.createdBy) data.createdBy = req.user.id
  return data
}
