import { ValidationError, type CollectionBeforeValidateHook, type CollectionConfig } from 'payload'

import { publishers } from '@/access'
import { ROUTES_TAG, revalidate } from '@/lib/cms/revalidate'
import { canonicalizePath, InvalidPathError, isReservedPath, normalizedKey } from '@/lib/routing/normalize'
import { ADMIN_GROUPS } from './shared'

/**
 * Validates redirects: normalised source, internal-only targets, no self-loops,
 * no chains (target may not itself be an active redirect source), no reserved sources.
 */
const validateRedirect: CollectionBeforeValidateHook = async ({ data, originalDoc, req, context }) => {
  if (!data || context?.skipRedirectValidation) return data
  const merged = { ...(originalDoc ?? {}), ...data }
  let fromPath: string
  try {
    fromPath = canonicalizePath(String(merged.from ?? ''))
  } catch (e) {
    throw new ValidationError({ collection: 'redirects', errors: [{ path: 'from', message: e instanceof InvalidPathError ? e.message : 'Invalid path' }] })
  }
  if (fromPath === '/' || isReservedPath(fromPath)) {
    throw new ValidationError({ collection: 'redirects', errors: [{ path: 'from', message: 'This path cannot be redirected' }] })
  }
  data.from = fromPath
  data.fromKey = normalizedKey(fromPath)

  if (merged.toType === 'path') {
    let toPath: string
    try {
      toPath = canonicalizePath(String(merged.toPath ?? ''))
    } catch (e) {
      throw new ValidationError({ collection: 'redirects', errors: [{ path: 'toPath', message: e instanceof InvalidPathError ? e.message : 'Invalid path' }] })
    }
    if (!String(merged.toPath ?? '').startsWith('/')) {
      throw new ValidationError({ collection: 'redirects', errors: [{ path: 'toPath', message: 'Redirect targets must be internal paths starting with /' }] })
    }
    const toKey = normalizedKey(toPath)
    if (toKey === data.fromKey) {
      throw new ValidationError({ collection: 'redirects', errors: [{ path: 'toPath', message: 'A redirect cannot point to itself' }] })
    }
    const chain = await req.payload.find({
      collection: 'redirects',
      where: { and: [{ fromKey: { equals: toKey } }, { active: { equals: true } }, ...(originalDoc?.id ? [{ id: { not_equals: originalDoc.id } }] : [])] },
      limit: 1,
      depth: 0,
      overrideAccess: true,
      req,
    })
    if (chain.totalDocs > 0) {
      throw new ValidationError({
        collection: 'redirects',
        errors: [{ path: 'toPath', message: `${toPath} is itself redirected. Point directly at the final destination to avoid chains.` }],
      })
    }
    data.toPath = toPath
  }
  return data
}

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  labels: { singular: 'Redirect', plural: 'Redirects' },
  admin: {
    group: ADMIN_GROUPS.seo,
    useAsTitle: 'from',
    defaultColumns: ['from', 'toType', 'toPath', 'statusCode', 'reason', 'active'],
    listSearchableFields: ['from', 'toPath'],
    description: 'Permanent redirects. Content routes always take precedence over redirects. Keep redirects at least one year (preferably indefinitely).',
  },
  access: { read: publishers, create: publishers, update: publishers, delete: publishers },
  hooks: {
    beforeValidate: [validateRedirect],
    afterChange: [async ({ doc, req }) => (await revalidate(req, [ROUTES_TAG]), doc)],
    afterDelete: [async ({ doc, req }) => (await revalidate(req, [ROUTES_TAG]), doc)],
  },
  fields: [
    { name: 'from', type: 'text', required: true, admin: { description: 'Old path, e.g. /old-page. Case and trailing slashes are normalised.' } },
    { name: 'fromKey', type: 'text', unique: true, index: true, admin: { hidden: true } },
    {
      name: 'toType',
      type: 'radio',
      defaultValue: 'reference',
      options: [
        { label: 'Document on this site (follows future URL changes)', value: 'reference' },
        { label: 'Internal path', value: 'path' },
      ],
    },
    {
      name: 'toReference',
      type: 'relationship',
      relationTo: ['pages', 'services', 'posts', 'case-studies'],
      admin: { condition: (_, s) => s?.toType === 'reference' },
    },
    { name: 'toPath', type: 'text', admin: { condition: (_, s) => s?.toType === 'path' } },
    {
      type: 'row',
      fields: [
        {
          name: 'statusCode',
          type: 'select',
          defaultValue: '301',
          options: [
            { label: '301 Moved Permanently', value: '301' },
            { label: '308 Permanent Redirect', value: '308' },
          ],
          admin: { width: '33%' },
        },
        {
          name: 'reason',
          type: 'select',
          defaultValue: 'manual',
          options: [
            { label: 'Legacy migration', value: 'migration' },
            { label: 'URL normalisation', value: 'normalisation' },
            { label: 'Path changed', value: 'pathChange' },
            { label: 'Manual', value: 'manual' },
          ],
          admin: { width: '33%' },
        },
        { name: 'active', type: 'checkbox', defaultValue: true, admin: { width: '33%' } },
      ],
    },
    { name: 'notes', type: 'textarea' },
    {
      type: 'row',
      fields: [
        { name: 'lastCheckedAt', type: 'date', admin: { readOnly: true, width: '50%' } },
        { name: 'lastCheckResult', type: 'text', admin: { readOnly: true, width: '50%' } },
      ],
    },
  ],
}
