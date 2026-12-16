import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'

import { adminsOnly, fieldAdminsOnly, isAdmin, ROLES } from '@/access'
import { ADMIN_GROUPS } from './shared'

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
    read: ({ req }) => (isAdmin(req.user) ? true : req.user ? { id: { equals: req.user.id } } : false),
    update: ({ req }) => (isAdmin(req.user) ? true : req.user ? { id: { equals: req.user.id } } : false),
    delete: adminsOnly,
    unlock: adminsOnly,
    admin: ({ req }) => Boolean(req.user && (req.user as { active?: boolean }).active !== false),
  },
  hooks: { beforeChange: [bootstrapFirstAdmin] },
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
      admin: { position: 'sidebar', description: 'Inactive users cannot use the admin panel or API.' },
    },
  ],
  timestamps: true,
}
