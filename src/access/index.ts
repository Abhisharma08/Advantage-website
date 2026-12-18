/**
 * Server-side access policies. The admin UI hiding is cosmetic;
 * these functions are the enforcement point for REST, GraphQL and the Local API
 * (when called with overrideAccess: false).
 */
import type { Access, FieldAccess, PayloadRequest, Where } from 'payload'

export const ROLES = ['admin', 'editor', 'author', 'sales'] as const
export type Role = (typeof ROLES)[number]

type MaybeUser = PayloadRequest['user']

export function rolesOf(user: MaybeUser): Role[] {
  if (!user || user.collection !== 'users') return []
  const u = user as unknown as { roles?: Role[] | null; active?: boolean | null }
  if (u.active === false) return []
  return Array.isArray(u.roles) ? u.roles : []
}

export const hasRole = (user: MaybeUser, ...roles: Role[]): boolean =>
  rolesOf(user).some((r) => roles.includes(r))

export const isAdmin = (user: MaybeUser) => hasRole(user, 'admin')
export const isPublisher = (user: MaybeUser) => hasRole(user, 'admin', 'editor')
export const isContentStaff = (user: MaybeUser) => hasRole(user, 'admin', 'editor', 'author')
export const isLeadStaff = (user: MaybeUser) => hasRole(user, 'admin', 'sales')

/* ---------- collection-level ---------- */

export const anyone: Access = () => true
export const nobody: Access = () => false
export const adminsOnly: Access = ({ req }) => isAdmin(req.user)
export const publishers: Access = ({ req }) => isPublisher(req.user)
export const contentStaff: Access = ({ req }) => isContentStaff(req.user)
export const leadStaff: Access = ({ req }) => isLeadStaff(req.user)
export const authenticated: Access = ({ req }) => rolesOf(req.user).length > 0

const PUBLISHED: Where = { _status: { equals: 'published' } }

/**
 * Read for draft-enabled content: publishers see everything; authors see published
 * documents plus their own drafts; everyone else only published documents.
 */
export const readPublishedOrStaff: Access = ({ req }) => {
  if (isPublisher(req.user)) return true
  if (hasRole(req.user, 'author')) {
    return { or: [PUBLISHED, { createdBy: { equals: req.user!.id } }] }
  }
  return PUBLISHED
}

/** Read for approval-gated records (clients, testimonials, team). */
export const readApprovedOrStaff: Access = ({ req }) => {
  if (isContentStaff(req.user)) return true
  return { approvalStatus: { equals: 'approved' } }
}

/** Authors may create; publishing is blocked by `preventUnauthorisedPublish`. */
export const createContent: Access = ({ req }) => isContentStaff(req.user)

/** Publishers update anything; authors only their own documents. */
export const updateContent: Access = ({ req }) => {
  if (isPublisher(req.user)) return true
  if (hasRole(req.user, 'author')) return { createdBy: { equals: req.user!.id } }
  return false
}

/** Version history: publishers see all; authors only the history of documents they created. */
export const readVersionsContent: Access = ({ req }) => {
  if (isPublisher(req.user)) return true
  if (hasRole(req.user, 'author')) return { 'version.createdBy': { equals: req.user!.id } }
  return false
}

/* ---------- field-level ---------- */

export const fieldAdminsOnly: FieldAccess = ({ req }) => isAdmin(req.user)
export const fieldPublishers: FieldAccess = ({ req }) => isPublisher(req.user)
export const fieldStaff: FieldAccess = ({ req }) =>
  isContentStaff(req.user) || isLeadStaff(req.user)
