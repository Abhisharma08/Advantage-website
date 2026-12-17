import type { CollectionConfig } from 'payload'

import { layoutField } from '@/blocks'
import { contentEditor } from '@/fields/richText'
import { routeFields } from '@/fields/route'
import { seoTab } from '@/fields/seo'
import { createdByField, sourceField } from '@/fields/source'
import { publishedAtField, routedCollectionBase } from './shared'

const base = routedCollectionBase('case-studies', 'work')

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  labels: { singular: 'Case study', plural: 'Case studies' },
  ...base,
  admin: {
    ...base.admin,
    defaultColumns: ['title', 'client', 'path', '_status', 'updatedAt'],
    description: 'New case studies (URLs /our-work/<slug>). Existing campaign blog articles stay on their /blog URLs.',
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Summary',
          fields: [
            { name: 'summary', type: 'textarea', required: true },
            { name: 'coverImage', type: 'upload', relationTo: 'media' },
            {
              type: 'row',
              fields: [
                { name: 'client', type: 'relationship', relationTo: 'clients', admin: { width: '50%' } },
                { name: 'location', type: 'text', admin: { width: '50%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'startDate', type: 'date', admin: { width: '33%' } },
                { name: 'endDate', type: 'date', admin: { width: '33%' } },
                { name: 'projectType', type: 'relationship', relationTo: 'categories', filterOptions: { type: { equals: 'project' } }, admin: { width: '33%' } },
              ],
            },
          ],
        },
        {
          label: 'Story',
          fields: [
            { name: 'objective', type: 'richText', editor: contentEditor },
            { name: 'solution', type: 'richText', editor: contentEditor },
            { name: 'execution', type: 'richText', editor: contentEditor },
            { name: 'deliverables', type: 'array', fields: [{ name: 'label', type: 'text', required: true }] },
            {
              name: 'gallery',
              type: 'array',
              fields: [
                { name: 'media', type: 'upload', relationTo: 'media', required: true },
                { name: 'caption', type: 'text' },
              ],
            },
          ],
        },
        {
          label: 'Results',
          description: 'Only verified metrics with a measurement note. Unapproved metrics are never shown publicly.',
          fields: [
            {
              name: 'metrics',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'value', type: 'text', required: true, admin: { width: '33%' } },
                    { name: 'label', type: 'text', required: true, admin: { width: '66%' } },
                  ],
                },
                { name: 'measurementNote', type: 'textarea', required: true },
                { name: 'approved', type: 'checkbox', defaultValue: false },
              ],
            },
          ],
        },
        { label: 'Extra sections', fields: [layoutField()] },
        { label: 'Relations', fields: [{ name: 'relatedServices', type: 'relationship', relationTo: 'services', hasMany: true }] },
        seoTab,
      ],
    },
    {
      name: 'bannerImage',
      type: 'upload',
      relationTo: 'media',
      admin: { position: 'sidebar', description: 'Wide photo behind the page title. Falls back to the default banner in Site settings.' },
    },
    ...routeFields('work'),
    publishedAtField,
    createdByField,
    sourceField,
  ],
}
