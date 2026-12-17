import type { CollectionConfig } from 'payload'

import { layoutField } from '@/blocks'
import { routeFields } from '@/fields/route'
import { seoTab } from '@/fields/seo'
import { createdByField, sourceField } from '@/fields/source'
import { publishedAtField, routedCollectionBase } from './shared'

const base = routedCollectionBase('services', 'root')

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Service', plural: 'Services' },
  ...base,
  admin: {
    ...base.admin,
    defaultColumns: ['title', 'group', 'path', '_status', 'updatedAt'],
    description: 'Service pages keep their legacy root-level URLs (e.g. /metro-advertising).',
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Overview',
          fields: [
            { name: 'navigationLabel', type: 'text', admin: { description: 'Short name used in menus and cards (e.g. “Metro Branding”).' } },
            { name: 'summary', type: 'textarea', required: true, admin: { description: 'One or two sentences used on cards and listings.' } },
            { name: 'coverImage', type: 'upload', relationTo: 'media' },
            {
              type: 'row',
              fields: [
                {
                  name: 'formats',
                  type: 'array',
                  admin: { width: '50%', description: 'Formats offered (only if factual).' },
                  fields: [{ name: 'label', type: 'text', required: true }],
                },
                {
                  name: 'deliverables',
                  type: 'array',
                  admin: { width: '50%', description: 'Implementation scope / deliverables (only if factual).' },
                  fields: [{ name: 'label', type: 'text', required: true }],
                },
              ],
            },
          ],
        },
        { label: 'Page sections', fields: [layoutField()] },
        {
          label: 'Relations',
          fields: [
            { name: 'relatedServices', type: 'relationship', relationTo: 'services', hasMany: true, filterOptions: ({ id }) => ({ id: { not_equals: id } }) },
            {
              name: 'relatedWork',
              type: 'relationship',
              relationTo: ['case-studies', 'posts'],
              hasMany: true,
              admin: { description: 'Case studies or campaign stories that demonstrate this service.' },
            },
          ],
        },
        seoTab,
      ],
    },
    {
      name: 'bannerImage',
      type: 'upload',
      relationTo: 'media',
      admin: { position: 'sidebar', description: 'Wide photo behind the page title. Falls back to the default banner in Site settings.' },
    },
    { name: 'group', type: 'relationship', relationTo: 'service-groups', index: true, admin: { position: 'sidebar' } },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar', description: 'Lower numbers appear first.' } },
    ...routeFields('root'),
    publishedAtField,
    createdByField,
    sourceField,
  ],
}
