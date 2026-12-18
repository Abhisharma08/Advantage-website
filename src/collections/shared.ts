import type { CollectionConfig } from 'payload'

import {
  createContent,
  publishers,
  readPublishedOrStaff,
  readVersionsContent,
  updateContent,
} from '@/access'
import { type RouteStrategy } from '@/fields/route'
import {
  preventUnauthorisedPublish,
  preventUnauthorisedUnpublish,
  setCreatedBy,
} from '@/hooks/publishGuard'
import { computePath, releaseRoute, syncRoute, type RoutedCollection } from '@/hooks/routes'
import { getServerSideURL } from '@/lib/url'

export const ADMIN_GROUPS = {
  content: 'Content',
  settings: 'Website Settings',
  seo: 'SEO & Redirects',
  leads: 'Lead Management',
  admin: 'Administration',
} as const

export function previewUrl(collection: RoutedCollection) {
  return ({ data }: { data: Record<string, unknown> }) => {
    const id = data?.id
    if (!id) return null
    const params = new URLSearchParams({ collection, id: String(id) })
    return `${getServerSideURL()}/next/preview?${params.toString()}`
  }
}

/** Common config for draft-enabled, routed content collections. */
export function routedCollectionBase(
  slug: RoutedCollection,
  strategy: RouteStrategy,
): Pick<CollectionConfig, 'access' | 'hooks' | 'versions'> & {
  admin: NonNullable<CollectionConfig['admin']>
} {
  return {
    access: {
      read: readPublishedOrStaff,
      create: createContent,
      update: updateContent,
      delete: publishers,
      readVersions: readVersionsContent,
    },
    admin: {
      group: ADMIN_GROUPS.content,
      useAsTitle: 'title',
      defaultColumns: ['title', 'path', '_status', 'updatedAt'],
      listSearchableFields: ['title', 'slug', 'path'],
      livePreview: { url: previewUrl(slug) },
      preview: (data) => previewUrl(slug)({ data: data as Record<string, unknown> }),
    },
    hooks: {
      beforeValidate: [computePath(strategy, slug)],
      beforeChange: [setCreatedBy, preventUnauthorisedPublish],
      afterChange: [preventUnauthorisedUnpublish, syncRoute(slug)],
      afterDelete: [releaseRoute(slug)],
    },
    versions: {
      drafts: {
        autosave: { interval: 1500 },
        schedulePublish: process.env.ENABLE_SCHEDULED_PUBLISH === 'true',
      },
      maxPerDoc: 50,
    },
  }
}

export const publishedAtField = {
  name: 'publishedAt',
  type: 'date' as const,
  index: true,
  admin: { position: 'sidebar' as const, date: { pickerAppearance: 'dayAndTime' as const } },
  hooks: {
    beforeChange: [
      ({ siblingData, value }: { siblingData: Record<string, unknown>; value?: unknown }) =>
        !value && siblingData._status === 'published' ? new Date().toISOString() : value,
    ],
  },
}
