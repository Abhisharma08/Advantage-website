import type { Block } from 'payload'

import { linkGroup } from '@/fields/link'
import { contentEditor, simpleEditor } from '@/fields/richText'
import { sectionSettings } from '@/fields/sectionSettings'
import { ICON_OPTIONS } from './icons'

export const HeroBlock: Block = {
  slug: 'hero',
  dbName: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: 'Hero', plural: 'Heroes' },
  admin: { group: 'Page structure' },
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'Short label above the heading (optional).' } },
    { name: 'heading', type: 'text', required: true },
    {
      name: 'useAsPageHeading',
      type: 'checkbox',
      defaultValue: true,
      label: 'Use as the page H1',
      admin: { description: 'Each page must have exactly one H1. Untick if another block provides it.' },
    },
    { name: 'intro', type: 'textarea' },
    {
      type: 'row',
      fields: [
        {
          name: 'variant',
          type: 'select',
          defaultValue: 'split',
          options: [
            { label: 'Split (text + image)', value: 'split' },
            { label: 'Full-bleed image', value: 'fullBleed' },
            { label: 'Text only', value: 'minimal' },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'alignment',
          type: 'select',
          defaultValue: 'left',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Centre', value: 'center' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Image (focal point is set on the media item). Ignored for text-only heroes.' },
    },
    {
      name: 'video',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'video' } },
      admin: { description: 'Optional muted background video (MP4). The image is used as poster and for reduced-motion users.' },
    },
    linkGroup({ name: 'primaryCta', label: 'Primary button' }),
    linkGroup({ name: 'secondaryCta', label: 'Secondary button' }),
    sectionSettings,
  ],
}

export const CtaBlock: Block = {
  slug: 'cta',
  dbName: 'cta',
  interfaceName: 'CtaBlock',
  labels: { singular: 'Banner / call to action', plural: 'Banners / CTAs' },
  admin: { group: 'Conversion' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    {
      name: 'buttons',
      type: 'array',
      maxRows: 2,
      fields: [linkGroup({ name: 'link', withAppearance: true, required: true })],
    },
    { name: 'showContactShortcuts', type: 'checkbox', label: 'Show phone / WhatsApp / email from site settings' },
    sectionSettings,
  ],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  dbName: 'rich',
  interfaceName: 'RichTextBlock',
  labels: { singular: 'Rich text', plural: 'Rich text' },
  admin: { group: 'Content' },
  fields: [
    { name: 'content', type: 'richText', editor: contentEditor, required: true },
    {
      name: 'width',
      type: 'select',
      defaultValue: 'prose',
      options: [
        { label: 'Readable column', value: 'prose' },
        { label: 'Wide', value: 'wide' },
      ],
    },
    sectionSettings,
  ],
}

export const TextImageBlock: Block = {
  slug: 'textImage',
  dbName: 'text_img',
  interfaceName: 'TextImageBlock',
  labels: { singular: 'Text & image', plural: 'Text & image' },
  admin: { group: 'Content' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text' },
    { name: 'body', type: 'richText', editor: contentEditor },
    { name: 'media', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'imagePosition',
      type: 'select',
      defaultValue: 'right',
      options: [
        { label: 'Image right', value: 'right' },
        { label: 'Image left', value: 'left' },
      ],
    },
    linkGroup({ name: 'cta', label: 'Optional link' }),
    sectionSettings,
  ],
}

export const FeatureListBlock: Block = {
  slug: 'featureList',
  dbName: 'features',
  interfaceName: 'FeatureListBlock',
  labels: { singular: 'Feature list', plural: 'Feature lists' },
  admin: { group: 'Content' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'richText', editor: simpleEditor },
    {
      name: 'columns',
      type: 'select',
      defaultValue: '3',
      options: [
        { label: '2 columns', value: '2' },
        { label: '3 columns', value: '3' },
        { label: '4 columns', value: '4' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        {
          type: 'row',
          fields: [
            { name: 'icon', type: 'select', options: ICON_OPTIONS, admin: { width: '50%' } },
            { name: 'image', type: 'upload', relationTo: 'media', admin: { width: '50%', description: 'Optional image instead of an icon' } },
          ],
        },
        linkGroup({ name: 'link', label: 'Optional link' }),
      ],
    },
    { name: 'sideImage', type: 'upload', relationTo: 'media', admin: { description: 'Optional image shown beside the list' } },
    sectionSettings,
  ],
}

export const ProcessBlock: Block = {
  slug: 'process',
  dbName: 'process',
  interfaceName: 'ProcessBlock',
  labels: { singular: 'Process / timeline', plural: 'Process / timelines' },
  admin: { group: 'Content' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea' },
    {
      name: 'steps',
      type: 'array',
      minRows: 2,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea' },
        { name: 'media', type: 'upload', relationTo: 'media' },
      ],
    },
    sectionSettings,
  ],
}

export const FaqBlock: Block = {
  slug: 'faq',
  dbName: 'faq',
  interfaceName: 'FaqBlock',
  labels: { singular: 'FAQ', plural: 'FAQs' },
  admin: { group: 'Content' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: 'Frequently asked questions' },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      admin: { description: 'Only factual questions the business has actually answered. No invented FAQs.' },
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'richText', editor: simpleEditor, required: true },
      ],
    },
    sectionSettings,
  ],
}

export const StatsBlock: Block = {
  slug: 'stats',
  dbName: 'stats',
  interfaceName: 'StatsBlock',
  labels: { singular: 'Statistics', plural: 'Statistics' },
  admin: { group: 'Content' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      admin: { description: 'Only verified figures are shown publicly. Record the source for every figure.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'value', type: 'text', required: true, admin: { width: '33%' } },
            { name: 'unit', type: 'text', admin: { width: '33%' } },
            { name: 'label', type: 'text', required: true, admin: { width: '33%' } },
          ],
        },
        { name: 'source', type: 'text', required: true, admin: { description: 'Where this figure comes from (document, report, date).' } },
        { name: 'verified', type: 'checkbox', label: 'Verified and approved for publication', defaultValue: false },
      ],
    },
    sectionSettings,
  ],
}

export const ComparisonTableBlock: Block = {
  slug: 'comparisonTable',
  dbName: 'cmp_tbl',
  interfaceName: 'ComparisonTableBlock',
  labels: { singular: 'Comparison table', plural: 'Comparison tables' },
  admin: { group: 'Content' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'caption', type: 'text', admin: { description: 'Describes the table for screen readers.' }, required: true },
    { name: 'columns', type: 'array', minRows: 2, maxRows: 6, fields: [{ name: 'label', type: 'text', required: true }] },
    {
      name: 'rows',
      type: 'array',
      minRows: 1,
      fields: [{ name: 'cells', type: 'array', minRows: 1, maxRows: 6, fields: [{ name: 'value', type: 'text' }] }],
    },
    sectionSettings,
  ],
}

export const ImageQuoteBlock: Block = {
  slug: 'imageQuote',
  dbName: 'img_quote',
  interfaceName: 'ImageQuoteBlock',
  labels: { singular: 'Image / quote', plural: 'Image / quotes' },
  admin: { group: 'Media' },
  fields: [
    { name: 'media', type: 'upload', relationTo: 'media' },
    { name: 'quote', type: 'textarea' },
    { name: 'author', type: 'text', admin: { description: 'Only verified attributions.' } },
    { name: 'source', type: 'text' },
    { name: 'caption', type: 'text' },
    sectionSettings,
  ],
}

export const CampaignDetailsBlock: Block = {
  slug: 'campaignDetails',
  dbName: 'campaign',
  interfaceName: 'CampaignDetailsBlock',
  labels: { singular: 'Campaign details', plural: 'Campaign details' },
  admin: { group: 'Content' },
  fields: [
    { name: 'objective', type: 'textarea' },
    { name: 'formats', type: 'array', fields: [{ name: 'label', type: 'text', required: true }] },
    { name: 'locations', type: 'text' },
    { name: 'execution', type: 'richText', editor: simpleEditor },
    {
      name: 'deliverables',
      type: 'array',
      admin: { description: 'Verified deliverables only.' },
      fields: [{ name: 'label', type: 'text', required: true }],
    },
    sectionSettings,
  ],
}

export const DividerBlock: Block = {
  slug: 'divider',
  dbName: 'divider',
  interfaceName: 'DividerBlock',
  labels: { singular: 'Divider / spacing', plural: 'Dividers' },
  admin: { group: 'Page structure' },
  fields: [
    {
      name: 'style',
      type: 'select',
      defaultValue: 'line',
      options: [
        { label: 'Line', value: 'line' },
        { label: 'Space only', value: 'space' },
      ],
    },
    {
      name: 'size',
      type: 'select',
      defaultValue: 'md',
      options: [
        { label: 'Small', value: 'sm' },
        { label: 'Medium', value: 'md' },
        { label: 'Large', value: 'lg' },
      ],
    },
  ],
}
