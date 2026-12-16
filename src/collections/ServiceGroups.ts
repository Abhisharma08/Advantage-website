import type { CollectionConfig } from 'payload'

import { anyone, publishers } from '@/access'
import { ICON_OPTIONS } from '@/blocks/icons'
import { CONTENT_TAG, collectionTag, revalidate } from '@/lib/cms/revalidate'
import { ADMIN_GROUPS } from './shared'

export const ServiceGroups: CollectionConfig = {
  slug: 'service-groups',
  labels: { singular: 'Service group', plural: 'Service groups' },
  admin: { group: ADMIN_GROUPS.content, useAsTitle: 'name', defaultColumns: ['name', 'key', 'order'] },
  access: { read: anyone, create: publishers, update: publishers, delete: publishers },
  hooks: { afterChange: [async ({ doc, req }) => (await revalidate(req, [CONTENT_TAG, collectionTag('service-groups')]), doc)] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'key', type: 'text', required: true, unique: true, index: true, admin: { description: 'Stable identifier, e.g. brand-activation' } },
    { name: 'description', type: 'textarea' },
    { name: 'parent', type: 'relationship', relationTo: 'service-groups' },
    { name: 'order', type: 'number', defaultValue: 100 },
    { type: 'row', fields: [{ name: 'icon', type: 'select', options: ICON_OPTIONS }, { name: 'image', type: 'upload', relationTo: 'media' }] },
    {
      name: 'hub',
      type: 'relationship',
      relationTo: ['services', 'pages'],
      admin: { description: 'The published hub page for this group (e.g. Brand Activation Services).' },
    },
  ],
}
