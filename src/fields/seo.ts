import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import type { Field, Tab } from 'payload'

import { canonicalizePath, InvalidPathError } from '@/lib/routing/normalize'

/**
 * Shared SEO controls. Uses the official SEO plugin field components
 * for the admin preview/length checks, plus robots flags, a restricted canonical override
 * and optional social overrides.
 */
export const seoFields: Field[] = [
  OverviewField({
    titlePath: 'meta.title',
    descriptionPath: 'meta.description',
    imagePath: 'meta.image',
  }),
  MetaTitleField({
    hasGenerateFn: true,
    overrides: {
      admin: {
        description:
          'Recommended 50–60 characters. Leave empty to use the page title + site suffix.',
      },
    },
  }),
  MetaDescriptionField({
    hasGenerateFn: true,
    overrides: {
      admin: {
        description:
          'Recommended 120–160 characters. Describe the page honestly; no keyword stuffing.',
      },
    },
  }),
  MetaImageField({ relationTo: 'media' }),
  PreviewField({
    hasGenerateFn: true,
    titlePath: 'meta.title',
    descriptionPath: 'meta.description',
  }),
  {
    type: 'collapsible',
    label: 'Advanced: robots, canonical & social',
    admin: { initCollapsed: true },
    fields: [
      {
        type: 'row',
        fields: [
          {
            name: 'noindex',
            type: 'checkbox',
            label: 'noindex (hide from search & sitemap)',
            admin: { width: '50%' },
          },
          { name: 'nofollow', type: 'checkbox', label: 'nofollow', admin: { width: '50%' } },
        ],
      },
      {
        name: 'canonicalOverride',
        type: 'text',
        label: 'Canonical override (internal path)',
        admin: {
          description:
            'Only set when this page duplicates another page on this site. Must be an internal path such as /services. External canonicals are not allowed.',
        },
        validate: (value: unknown) => {
          if (!value) return true
          if (typeof value !== 'string' || !value.startsWith('/'))
            return 'Use an internal path beginning with /'
          try {
            canonicalizePath(value)
            return true
          } catch (e) {
            return e instanceof InvalidPathError ? e.message : 'Invalid path'
          }
        },
      },
      { name: 'ogTitle', type: 'text', label: 'Social title (optional)' },
      { name: 'ogDescription', type: 'textarea', label: 'Social description (optional)' },
    ],
  },
]

export const seoTab: Tab = {
  name: 'meta',
  label: 'SEO',
  fields: seoFields,
}
