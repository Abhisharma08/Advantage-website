import { createHash } from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { APIError, type CollectionBeforeChangeHook, type CollectionConfig } from 'payload'

import { anyone, contentStaff, publishers, updateContent } from '@/access'
import { createdByField } from '@/fields/source'
import { setCreatedBy } from '@/hooks/publishGuard'
import { CONTENT_TAG, revalidate } from '@/lib/cms/revalidate'
import { ADMIN_GROUPS } from './shared'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
  'application/pdf',
  'video/mp4',
]

const MAX_UPLOAD_BYTES = 50 * 1024 * 1024

/** Hash uploads (dedupe) and reject anything outside the allowlist, including SVG (script injection risk). */
const inspectUpload: CollectionBeforeChangeHook = ({ data, req }) => {
  const file = req.file
  if (!file) return data
  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    throw new APIError(
      `File type ${file.mimetype} is not allowed. Upload JPEG, PNG, WebP, AVIF, GIF, PDF or MP4.`,
      400,
    )
  }
  if (file.size > MAX_UPLOAD_BYTES) throw new APIError('File is larger than 50 MB.', 400)
  // Keep a caller-supplied source hash (migration dedupe); otherwise hash the upload.
  if (!data.sha256 && file.data?.length)
    data.sha256 = createHash('sha256').update(file.data).digest('hex')
  return data
}

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: ADMIN_GROUPS.content,
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'alt', 'rights', 'updatedAt'],
    listSearchableFields: ['filename', 'alt', 'caption'],
  },
  access: {
    // Media is public by design (approved site assets). Keep confidential files out of this collection.
    read: anyone,
    create: contentStaff,
    // Replacing a file changes it everywhere it is used, so authors may only edit their own uploads.
    update: updateContent,
    delete: publishers,
  },
  hooks: {
    beforeChange: [setCreatedBy, inspectUpload],
    afterChange: [async ({ doc, req }) => (await revalidate(req, [CONTENT_TAG]), doc)],
  },
  upload: {
    // Uploads on local disk (when no S3 bucket is configured). MEDIA_DIR pins it in containers.
    staticDir: process.env.MEDIA_DIR || path.resolve(dirname, '../../media'),
    mimeTypes: ALLOWED_MIME_TYPES,
    // Browsers keep files for a week, then revalidate in the background. A replaced file gets a new
    // URL from Payload only if its name changes, so keep this moderate rather than immutable.
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400')
      return headers
    },
    focalPoint: true,
    crop: true,
    adminThumbnail: 'thumbnail',
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        formatOptions: { format: 'webp', options: { quality: 78 } },
      },
      { name: 'card', width: 768, formatOptions: { format: 'webp', options: { quality: 78 } } },
      { name: 'feature', width: 1280, formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'hero', width: 1920, formatOptions: { format: 'webp', options: { quality: 80 } } },
    ],
  },
  fields: [
    createdByField,
    {
      name: 'alt',
      type: 'text',
      label: 'Alternative text',
      admin: {
        description:
          'Describe what the image shows. Required unless the image is purely decorative.',
      },
      validate: (value: unknown, { siblingData }: { siblingData: Record<string, unknown> }) => {
        const mime = String(siblingData?.mimeType ?? '')
        if (siblingData?.decorative || !mime.startsWith('image/')) return true
        return typeof value === 'string' && value.trim().length >= 3
          ? true
          : 'Alt text is required for meaningful images'
      },
    },
    {
      name: 'decorative',
      type: 'checkbox',
      label: 'Decorative (no alt text)',
      admin: { position: 'sidebar' },
    },
    { name: 'caption', type: 'text' },
    { name: 'credit', type: 'text' },
    {
      type: 'collapsible',
      label: 'Rights & provenance',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'rights',
          type: 'select',
          defaultValue: 'unverified',
          options: [
            { label: 'Owned by AD Vantage', value: 'owned' },
            { label: 'Client-supplied / client-approved', value: 'client' },
            { label: 'Licensed', value: 'licensed' },
            { label: 'Rights not yet confirmed', value: 'unverified' },
          ],
        },
        { name: 'rightsNotes', type: 'textarea', label: 'Consent / licence notes' },
        { name: 'sourceUrl', type: 'text', admin: { readOnly: true } },
        { name: 'sha256', type: 'text', index: true, admin: { readOnly: true } },
      ],
    },
  ],
}
