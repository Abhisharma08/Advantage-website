import {
  APIError,
  type CollectionAfterErrorHook,
  type CollectionBeforeChangeHook,
  type CollectionBeforeLoginHook,
  type CollectionBeforeOperationHook,
  type CollectionConfig,
} from 'payload'

import { adminsOnly, fieldAdminsOnly, isAdmin, ROLES } from '@/access'
import { clientIp } from '@/lib/clientIp'
import { hashIdentifier } from '@/lib/hash'
import { rateLimit } from '@/lib/rateLimit'
import { ADMIN_GROUPS } from './shared'

const FIFTEEN_MINUTES = 15 * 60 * 1000
const ONE_HOUR = 60 * 60 * 1000

/**
 * Throttles sign-in and password-reset requests: per client address (when a trusted proxy supplies
 * it) against password spraying, and per email address against reset-email flooding. Complements
 * the per-account lockout (maxLoginAttempts).
 */
const throttleAuth: CollectionBeforeOperationHook = ({ args, operation, req }) => {
  if (operation !== 'login' && operation !== 'forgotPassword') return args
  const ip = clientIp(req.headers)
  if (ip) {
    const limit = operation === 'login' ? Number(process.env.LOGIN_RATE_LIMIT ?? 20) : 5
    if (!rateLimit(`${operation}:ip:${hashIdentifier(ip)}`, limit, FIFTEEN_MINUTES).ok) {
      throw new APIError('Too many attempts. Wait a few minutes and try again.', 429)
    }
  }
  const email = String((args as { data?: { email?: unknown } }).data?.email ?? '')
    .trim()
    .toLowerCase()
  if (
    operation === 'forgotPassword' &&
    email &&
    !rateLimit(`forgotPassword:email:${hashIdentifier(email)}`, 3, ONE_HOUR).ok
  ) {
    // Same response as a normal request, so the limit does not reveal whether the account exists.
    throw new APIError('Too many attempts. Wait a few minutes and try again.', 429)
  }
  return args
}

/** Deactivated accounts cannot sign in. */
const blockInactive: CollectionBeforeLoginHook = ({ user }) => {
  if ((user as { active?: boolean | null }).active === false) {
    throw new APIError('The email or password provided is incorrect.', 401)
  }
  return user
}

/** A locked account answers like a wrong password, so lockouts do not confirm that an account exists. */
const genericLockMessage: CollectionAfterErrorHook = ({ error }) => {
  if (error.name === 'LockedAuth') {
    return {
      status: 401,
      response: { errors: [{ message: 'The email or password provided is incorrect.' }] },
    }
  }
}

/** The very first account becomes an administrator; afterwards only admins create users. */
const bootstrapFirstAdmin: CollectionBeforeChangeHook = async ({ data, operation, req }) => {
  if (operation !== 'create') return data
  const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true, req })
  if (totalDocs === 0) {
    data.roles = ['admin']
    data.active = true
  }
  return data
}

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    group: ADMIN_GROUPS.admin,
    defaultColumns: ['name', 'email', 'roles', 'active'],
  },
  auth: {
    tokenExpiration: 60 * 60 * 8,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    cookies: {
      sameSite: 'Lax',
      secure: process.env.NODE_ENV === 'production',
    },
  },
  access: {
    // Bootstrap: Payload's create-first-user flow is only available while no users exist.
    create: adminsOnly,
    read: ({ req }) =>
      isAdmin(req.user) ? true : req.user ? { id: { equals: req.user.id } } : false,
    update: ({ req }) =>
      isAdmin(req.user) ? true : req.user ? { id: { equals: req.user.id } } : false,
    delete: adminsOnly,
    unlock: adminsOnly,
    admin: ({ req }) => Boolean(req.user && (req.user as { active?: boolean }).active !== false),
  },
  hooks: {
    beforeOperation: [throttleAuth],
    beforeLogin: [blockInactive],
    beforeChange: [bootstrapFirstAdmin],
    afterError: [genericLockMessage],
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Display name' },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      required: true,
      defaultValue: ['author'],
      options: ROLES.map((r) => ({ label: r.charAt(0).toUpperCase() + r.slice(1), value: r })),
      saveToJWT: true,
      access: { create: fieldAdminsOnly, update: fieldAdminsOnly },
      admin: {
        description:
          'Admin: everything. Editor: create/publish content. Author: drafts only (cannot publish). Sales: leads only.',
      },
    },
    {
      name: 'active',
      type: 'checkbox',
      defaultValue: true,
      saveToJWT: true,
      access: { create: fieldAdminsOnly, update: fieldAdminsOnly },
      admin: {
        position: 'sidebar',
        description: 'Inactive users cannot use the admin panel or API.',
      },
    },
  ],
  timestamps: true,
}
