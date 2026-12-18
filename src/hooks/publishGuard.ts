import {
  APIError,
  type CollectionAfterChangeHook,
  type CollectionBeforeChangeHook,
  type CollectionSlug,
} from 'payload'

import { isPublisher } from '@/access'

/**
 * Publishing controls:
 * - Non-publishers (authors) cannot publish: any write carrying `_status: 'published'` is rejected,
 *   whether it arrives through REST, GraphQL or the Local API with `overrideAccess: false`.
 * - Non-publishers cannot change live content: an update to a published document must be a draft
 *   save (Payload sets `_status: 'draft'` before hooks run when saving a draft). A plain update
 *   would otherwise write straight to the published document.
 * - Non-publishers cannot unpublish: after the write, the stored main document is checked; if it
 *   flipped from published to draft, the operation throws and Payload rolls back the transaction.
 *   Draft saves never touch the main document, so they pass.
 * Trusted server code (seed/migration scripts with overrideAccess and no user) is not restricted.
 */
export const preventUnauthorisedPublish: CollectionBeforeChangeHook = ({
  data,
  operation,
  originalDoc,
  req,
}) => {
  if (!req.user) return data
  if (isPublisher(req.user)) return data
  if (operation === 'update' && originalDoc?._status === 'published' && data?._status !== 'draft') {
    throw new APIError(
      'Published content can only be changed as a draft. Save a draft and ask an editor to publish it.',
      403,
    )
  }
  if (data?._status === 'published') {
    throw new APIError(
      'You do not have permission to publish. Save a draft and ask an editor to review it.',
      403,
    )
  }
  return data
}

export const preventUnauthorisedUnpublish: CollectionAfterChangeHook = async ({
  collection,
  doc,
  previousDoc,
  req,
  operation,
}) => {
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

/**
 * Records the creating user for ownership rules (authors edit only their own documents).
 * The field cannot be set by clients (field access), so it always reflects the real creator.
 */
export const setCreatedBy: CollectionBeforeChangeHook = ({ data, operation, req }) => {
  if (operation === 'create' && req.user) data.createdBy = req.user.id
  return data
}

/**
 * Approval-gated records (clients, testimonials, team): any change by a non-publisher returns the
 * record to “pending”, so it is hidden until an editor approves it again.
 */
export const resetApprovalOnNonPublisherChange: CollectionBeforeChangeHook = ({ data, req }) => {
  if (req.user && !isPublisher(req.user)) data.approvalStatus = 'pending'
  return data
}
