import { APIError, type CollectionBeforeDeleteHook, type CollectionConfig } from 'payload'

import { layoutField } from '@/blocks'
import { routeFields } from '@/fields/route'
import { seoTab } from '@/fields/seo'
import { createdByField, sourceField } from '@/fields/source'
import { publishedAtField, routedCollectionBase } from './shared'

const protectHome: CollectionBeforeDeleteHook = async ({ id, req, context }) => {
  // Trusted server tooling (test reset) may pass allowHomeDelete; never reachable from the API.
  if (context?.allowHomeDelete && !req.user) return
  const doc = await req.payload.findByID({ collection: 'pages', id, depth: 0, overrideAccess: true, req, draft: true })
  if (doc?.isHome) throw new APIError('The home page cannot be deleted.', 400)
}

const base = routedCollectionBase('pages', 'page')

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
  ...base,
  admin: {
    ...base.admin,
    defaultColumns: ['title', 'path', 'pageType', '_status', 'updatedAt'],
    description: 'Core and landing pages. Build each page from reusable sections.',
  },
  hooks: { ...base.hooks, beforeDelete: [protectHome] },
  disableDuplicate: false,
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'tabs',
      tabs: [
        { label: 'Content', fields: [layoutField()] },
        {
          label: 'Relations',
          fields: [
            {
              name: 'relatedContent',
              type: 'relationship',
              relationTo: ['services', 'posts', 'case-studies', 'pages'],
              hasMany: true,
              admin: { description: 'Used by “Related content” sections in automatic mode.' },
            },
          ],
        },
        seoTab,
      ],
    },
    ...routeFields('page'),
    {
      name: 'pageType',
      type: 'select',
      defaultValue: 'standard',
      options: [
        { label: 'Standard', value: 'standard' },
        { label: 'Hub / listing', value: 'hub' },
        { label: 'Landing', value: 'landing' },
        { label: 'Legal', value: 'legal' },
      ],
      admin: { position: 'sidebar' },
    },
    publishedAtField,
    createdByField,
    sourceField,
  ],
}
