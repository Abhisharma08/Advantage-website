import type { Block } from 'payload'

import { sectionSettings } from '@/fields/sectionSettings'

export const ALLOWED_VIDEO_HOSTS = [
  'www.youtube.com',
  'youtube.com',
  'youtu.be',
  'player.vimeo.com',
  'vimeo.com',
] as const

export function validateVideoUrl(value: unknown): true | string {
  if (!value) return true
  if (typeof value !== 'string') return 'Invalid URL'
  try {
    const u = new URL(value)
    if (u.protocol !== 'https:') return 'Use an https:// URL'
    return (ALLOWED_VIDEO_HOSTS as readonly string[]).includes(u.host)
      ? true
      : 'Only YouTube and Vimeo links are allowed'
  } catch {
    return 'Invalid URL'
  }
}

export const GalleryBlock: Block = {
  slug: 'gallery',
  interfaceName: 'GalleryBlock',
  labels: { singular: 'Image gallery', plural: 'Image galleries' },
  admin: { group: 'Media' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'images',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'media', type: 'upload', relationTo: 'media', required: true },
        {
          name: 'caption',
          type: 'text',
          admin: { description: 'Overrides the media caption (optional).' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'variant',
          type: 'select',
          defaultValue: 'grid',
          options: [
            { label: 'Grid', value: 'grid' },
            { label: 'Masonry', value: 'masonry' },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'lightbox',
          type: 'checkbox',
          defaultValue: true,
          label: 'Open images in a lightbox',
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'initialCount',
      type: 'number',
      min: 3,
      max: 200,
      defaultValue: 12,
      admin: { description: 'Images shown before “Show more”.' },
    },
    sectionSettings,
  ],
}

export const LogoCloudBlock: Block = {
  slug: 'logoCloud',
  interfaceName: 'LogoCloudBlock',
  labels: { singular: 'Logo cloud', plural: 'Logo clouds' },
  admin: { group: 'Media' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'mode',
      type: 'select',
      defaultValue: 'featured',
      options: [
        { label: 'Featured approved clients', value: 'featured' },
        { label: 'All approved clients', value: 'all' },
        { label: 'Choose manually', value: 'manual' },
      ],
    },
    {
      name: 'clients',
      type: 'relationship',
      relationTo: 'clients',
      hasMany: true,
      admin: { condition: (_, s) => s?.mode === 'manual' },
    },
    { name: 'limit', type: 'number', min: 1, max: 100, defaultValue: 30 },
    {
      name: 'display',
      type: 'select',
      defaultValue: 'wall',
      options: [
        { label: 'Wall (all logos in even rows)', value: 'wall' },
        { label: 'Scrolling row (logos move slowly in an endless loop)', value: 'marquee' },
      ],
    },
    sectionSettings,
  ],
}

export const VideoBlock: Block = {
  slug: 'videoEmbed',
  interfaceName: 'VideoBlock',
  labels: { singular: 'Video / embed', plural: 'Videos' },
  admin: { group: 'Media' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'source',
      type: 'select',
      defaultValue: 'upload',
      options: [
        { label: 'Uploaded video', value: 'upload' },
        { label: 'YouTube / Vimeo (loads only after the visitor clicks)', value: 'embed' },
      ],
    },
    {
      name: 'video',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'video' } },
      admin: { condition: (_, s) => s?.source === 'upload' },
    },
    {
      name: 'url',
      type: 'text',
      validate: validateVideoUrl,
      admin: { condition: (_, s) => s?.source === 'embed' },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: { description: 'Accessible title for the video.' },
    },
    { name: 'poster', type: 'upload', relationTo: 'media' },
    { name: 'caption', type: 'text' },
    sectionSettings,
  ],
}

export const DownloadCardBlock: Block = {
  slug: 'downloadCard',
  interfaceName: 'DownloadCardBlock',
  labels: { singular: 'Download card', plural: 'Download cards' },
  admin: { group: 'Conversion' },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'summary', type: 'textarea' },
    { name: 'file', type: 'upload', relationTo: 'media', required: true },
    { name: 'ctaLabel', type: 'text', defaultValue: 'Download' },
    sectionSettings,
  ],
}
