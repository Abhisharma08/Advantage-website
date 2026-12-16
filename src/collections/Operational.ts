import type { CollectionConfig } from 'payload'

import { adminsOnly, authenticated, leadStaff, nobody } from '@/access'
import { ADMIN_GROUPS } from './shared'

/** Canonical route ownership table. Written only by server hooks (overrideAccess). */
export const RouteRegistry: CollectionConfig = {
  slug: 'route-registry',
  labels: { singular: 'Route', plural: 'Route registry' },
  admin: {
    group: ADMIN_GROUPS.seo,
    useAsTitle: 'path',
    defaultColumns: ['path', 'ownerCollection', 'published', 'noindex', 'lastModified'],
    description: 'Read-only. Every public content URL and its owning document. Maintained automatically on publish/rename/delete.',
  },
  access: { read: authenticated, create: nobody, update: nobody, delete: nobody },
  fields: [
    { name: 'path', type: 'text', required: true },
    { name: 'normalizedKey', type: 'text', required: true, unique: true, index: true },
    { name: 'ownerCollection', type: 'text', required: true, index: true },
    { name: 'ownerId', type: 'text', required: true, index: true },
    { name: 'owner', type: 'relationship', relationTo: ['pages', 'services', 'posts', 'case-studies'] },
    { name: 'title', type: 'text' },
    { name: 'published', type: 'checkbox', defaultValue: false, index: true },
    { name: 'noindex', type: 'checkbox', defaultValue: false },
    { name: 'lastModified', type: 'date' },
  ],
}

export const MigrationRecords: CollectionConfig = {
  slug: 'migration-records',
  labels: { singular: 'Migration record', plural: 'Migration records' },
  admin: {
    group: ADMIN_GROUPS.admin,
    useAsTitle: 'sourceKey',
    defaultColumns: ['sourceKey', 'contentType', 'destinationCollection', 'status', 'lastRunAt'],
    hidden: ({ user }) => !(user as { roles?: string[] } | null)?.roles?.includes('admin'),
  },
  access: { read: adminsOnly, create: nobody, update: adminsOnly, delete: adminsOnly },
  fields: [
    { name: 'sourceKey', type: 'text', required: true, unique: true, index: true },
    { name: 'sourceUrl', type: 'text' },
    { name: 'contentType', type: 'text' },
    { name: 'destinationCollection', type: 'text' },
    { name: 'destinationId', type: 'text' },
    { name: 'destinationPath', type: 'text' },
    {
      name: 'status',
      type: 'select',
      options: ['imported', 'updated', 'unchanged', 'skipped', 'review', 'error', 'editorModified'].map((v) => ({ label: v, value: v })),
    },
    { name: 'sourceHash', type: 'text' },
    { name: 'importChecksum', type: 'text' },
    { name: 'editorialFlags', type: 'json' },
    { name: 'decision', type: 'textarea', admin: { description: 'Human decision / approval notes.' } },
    { name: 'error', type: 'textarea' },
    { name: 'lastRunAt', type: 'date' },
  ],
}

export const DeliveryJobs: CollectionConfig = {
  slug: 'delivery-jobs',
  labels: { singular: 'Lead delivery job', plural: 'Lead delivery jobs' },
  admin: {
    group: ADMIN_GROUPS.leads,
    useAsTitle: 'id',
    defaultColumns: ['submission', 'channel', 'status', 'attempts', 'nextAttemptAt', 'updatedAt'],
    hidden: ({ user }) => !(user as { roles?: string[] } | null)?.roles?.some((r) => r === 'admin' || r === 'sales'),
  },
  access: { read: leadStaff, create: nobody, update: adminsOnly, delete: adminsOnly },
  fields: [
    { name: 'submission', type: 'relationship', relationTo: 'form-submissions', required: true, index: true },
    {
      name: 'channel',
      type: 'select',
      required: true,
      options: [
        { label: 'Email notification', value: 'email' },
        { label: 'CRM / n8n webhook', value: 'webhook' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      index: true,
      options: ['pending', 'processing', 'delivered', 'failed', 'dead', 'disabled'].map((v) => ({ label: v, value: v })),
    },
    { name: 'attempts', type: 'number', defaultValue: 0 },
    { name: 'nextAttemptAt', type: 'date', index: true },
    { name: 'lastError', type: 'text', admin: { description: 'Sanitised error (no personal data).' } },
    { name: 'deliveredAt', type: 'date' },
    { name: 'dedupeKey', type: 'text', unique: true, index: true, admin: { hidden: true } },
  ],
  timestamps: true,
}
