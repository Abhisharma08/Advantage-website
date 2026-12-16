import type { Field } from 'payload'

import { SLUG_PATTERN } from '@/lib/routing/normalize'

export type RouteStrategy = 'page' | 'root' | 'blog' | 'work'

export const ROUTE_PREFIX: Record<RouteStrategy, string> = {
  page: '',
  root: '',
  blog: '/blog',
  work: '/our-work',
}

/** Slug + computed, read-only path. Path ownership is enforced by the route registry hooks. */
export function routeFields(strategy: RouteStrategy): Field[] {
  const fields: Field[] = []
  if (strategy === 'page') {
    fields.push({
      name: 'isHome',
      type: 'checkbox',
      label: 'This is the home page (/)',
      access: { update: ({ req }) => Boolean((req.user as { roles?: string[] } | null)?.roles?.includes('admin')) },
      admin: { position: 'sidebar', description: 'Only one page can be the home page. Administrators only.' },
    })
    fields.push({
      name: 'parent',
      type: 'relationship',
      relationTo: 'pages',
      admin: {
        position: 'sidebar',
        condition: (data) => !data?.isHome,
        description: 'Optional. The page path becomes /parent-path/slug.',
      },
      filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
    })
  }
  fields.push(
    {
      name: 'slug',
      type: 'text',
      index: true,
      required: true,
      admin: {
        position: 'sidebar',
        condition: (data) => !data?.isHome,
        description:
          strategy === 'blog'
            ? 'URL: /blog/<slug>. Do not change the slug of a published article casually — a redirect is created automatically.'
            : strategy === 'work'
              ? 'URL: /our-work/<slug>.'
              : 'URL segment. Changing it on a published page creates a permanent redirect from the old URL.',
      },
      validate: (value: unknown, { data }: { data: Record<string, unknown> }) => {
        if (data?.isHome) return true
        if (typeof value !== 'string' || !value) return 'Slug is required'
        return SLUG_PATTERN.test(value) ? true : 'Use letters, numbers and dashes only (no spaces or slashes)'
      },
    },
    {
      name: 'path',
      type: 'text',
      index: true,
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: 'Computed public URL path.',
      },
    },
    { name: 'pathKey', type: 'text', index: true, admin: { hidden: true } },
  )
  return fields
}
