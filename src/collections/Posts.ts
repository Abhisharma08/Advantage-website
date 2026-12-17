import type { CollectionConfig } from 'payload'

import { layoutField } from '@/blocks'
import { contentEditor } from '@/fields/richText'
import { routeFields } from '@/fields/route'
import { seoTab } from '@/fields/seo'
import { createdByField, sourceField } from '@/fields/source'
import { routedCollectionBase } from './shared'

const base = routedCollectionBase('posts', 'blog')

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Blog article', plural: 'Blog articles' },
  ...base,
  admin: {
    ...base.admin,
    defaultColumns: ['title', 'displayType', 'publishedAt', '_status', 'updatedAt'],
    description: 'Insights and campaign stories. URLs: /blog/<slug>.',
  },
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Article',
          fields: [
            { name: 'excerpt', type: 'textarea', admin: { description: 'Shown on listings (1–2 sentences).' } },
            { name: 'coverImage', type: 'upload', relationTo: 'media' },
            { name: 'body', type: 'richText', editor: contentEditor, required: true },
          ],
        },
        { label: 'Extra sections', fields: [layoutField({ admin: { description: 'Optional sections shown after the article.' } })] },
        {
          label: 'Relations',
          fields: [
            { name: 'categories', type: 'relationship', relationTo: 'categories', hasMany: true, filterOptions: { type: { equals: 'blog' } } },
            { name: 'client', type: 'relationship', relationTo: 'clients', admin: { description: 'For campaign stories.' } },
            { name: 'relatedServices', type: 'relationship', relationTo: 'services', hasMany: true },
            { name: 'relatedCaseStudies', type: 'relationship', relationTo: 'case-studies', hasMany: true },
          ],
        },
        seoTab,
      ],
    },
    {
      name: 'displayType',
      type: 'select',
      defaultValue: 'insight',
      required: true,
      index: true,
      options: [
        { label: 'Insight article', value: 'insight' },
        { label: 'Campaign story (also listed under Our Work)', value: 'campaign' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'bannerImage',
      type: 'upload',
      relationTo: 'media',
      admin: { position: 'sidebar', description: 'Wide photo behind the page title. Falls back to the default banner in Site settings.' },
    },
    { name: 'author', type: 'relationship', relationTo: 'team', admin: { position: 'sidebar', description: 'Approved team profile (optional).' } },
    {
      name: 'publishedAt',
      type: 'date',
      required: true,
      index: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' }, description: 'Original publication date. Preserve for migrated articles.' },
    },
    {
      name: 'contentUpdatedAt',
      type: 'date',
      admin: { position: 'sidebar', description: 'Set when the article content is substantively revised (used for dateModified and sitemap).' },
    },
    ...routeFields('blog'),
    createdByField,
    sourceField,
  ],
}
