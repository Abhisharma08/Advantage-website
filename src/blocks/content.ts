import type { Block } from 'payload'

import { linkGroup } from '@/fields/link'
import { contentEditor, simpleEditor } from '@/fields/richText'
import { sectionSettings } from '@/fields/sectionSettings'
import { ICON_OPTIONS } from './icons'

export const HeroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: 'Hero', plural: 'Heroes' },
  admin: { group: 'Page structure' },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      admin: { description: 'Short label above the heading (optional).' },
    },
    { name: 'heading', type: 'text', required: true },
    {
      name: 'useAsPageHeading',
      type: 'checkbox',
      defaultValue: true,
      label: 'Use as the page H1',
      admin: {
        description: 'Each page must have exactly one H1. Untick if another block provides it.',
      },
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
            { label: 'Slider (full-bleed, multiple slides)', value: 'slider' },
            { label: 'Banner (photo background, centred title)', value: 'banner' },
            { label: 'Text only', value: 'minimal' },
            { label: 'Statement (large text, link on the right)', value: 'statement' },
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
      admin: {
        description: 'Image (focal point is set on the media item). Ignored for text-only heroes.',
      },
    },
    {
      name: 'video',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'video' } },
      admin: {
        description:
          'Optional muted background video (MP4, about 10 MB or less). Plays over the image on tablets and desktops; the image stays for visitors who prefer reduced motion or save data.',
      },
    },
    {
      name: 'videoPhone',
      type: 'upload',
      relationTo: 'media',
      label: 'Video for phones',
      filterOptions: { mimeType: { contains: 'video' } },
      admin: {
        description:
          'Optional lighter, upright version for phones (e.g. 412×640, about 4 MB). Without it, phones show the image only.',
      },
    },
    linkGroup({ name: 'primaryCta', label: 'Primary button' }),
    linkGroup({ name: 'secondaryCta', label: 'Secondary button' }),
    {
      type: 'collapsible',
      label: 'Slider',
      admin: {
        condition: (_, s) => s?.variant === 'slider',
        description:
          'The fields above are slide 1 (it carries the page H1). Add further slides here; drag to reorder.',
      },
      fields: [
        {
          name: 'slides',
          type: 'array',
          labels: { singular: 'Slide', plural: 'Additional slides' },
          maxRows: 5,
          admin: { initCollapsed: true },
          fields: [
            {
              name: 'eyebrow',
              type: 'text',
              admin: { description: 'Short label above the heading, e.g. the service name.' },
            },
            { name: 'heading', type: 'text', required: true },
            { name: 'intro', type: 'textarea' },
            {
              name: 'media',
              type: 'upload',
              relationTo: 'media',
              required: true,
              admin: {
                description:
                  'Landscape photo, at least 1600 px wide. Set the focal point on the image.',
              },
            },
            linkGroup({ name: 'primaryCta', label: 'Primary button' }),
            linkGroup({ name: 'secondaryCta', label: 'Secondary button' }),
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'autoplay',
              type: 'checkbox',
              defaultValue: true,
              label: 'Advance automatically',
              admin: {
                width: '50%',
                description:
                  'Adds a pause button (required for moving content). Always paused for visitors who prefer reduced motion, and while hovered or focused.',
              },
            },
            {
              name: 'interval',
              type: 'number',
              defaultValue: 7,
              min: 4,
              max: 20,
              label: 'Seconds per slide',
              admin: { width: '50%' },
            },
          ],
        },
      ],
    },
    sectionSettings,
  ],
}

export const CtaBlock: Block = {
  slug: 'cta',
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
    {
      name: 'showContactShortcuts',
      type: 'checkbox',
      label: 'Show phone / WhatsApp / email from site settings',
    },
    sectionSettings,
  ],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  labels: { singular: 'Rich text', plural: 'Rich text' },
  admin: { group: 'Content' },
  fields: [
    { name: 'content', type: 'richText', editor: contentEditor, required: true },
    linkGroup({ name: 'cta', label: 'Button below the text (optional)' }),
    {
      name: 'width',
      type: 'select',
      defaultValue: 'prose',
      options: [
        { label: 'Readable column', value: 'prose' },
        { label: 'Wide', value: 'wide' },
        { label: 'Long document with contents list (e.g. legal pages)', value: 'document' },
      ],
    },
    sectionSettings,
  ],
}

export const TextImageBlock: Block = {
  slug: 'textImage',
  interfaceName: 'TextImageBlock',
  labels: { singular: 'Text & image', plural: 'Text & image' },
  admin: { group: 'Content' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text' },
    { name: 'body', type: 'richText', editor: contentEditor },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Photo or short video. Leave empty to show the side panel below instead.',
      },
      validate: (value: unknown, { siblingData }: { siblingData: Record<string, unknown> }) =>
        value || siblingData?.aside ? true : 'Add a photo/video or a side panel',
    },
    {
      name: 'aside',
      type: 'richText',
      editor: simpleEditor,
      label: 'Side panel (instead of a photo)',
      admin: {
        description: 'Tinted panel, e.g. a heading and a checklist. Shown when no photo is set.',
      },
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'standard',
      options: [
        { label: 'Standard (side by side in the column)', value: 'standard' },
        { label: 'Photo bleeds to the page edge', value: 'bleed' },
      ],
    },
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
  interfaceName: 'FeatureListBlock',
  labels: { singular: 'Feature list', plural: 'Feature lists' },
  admin: { group: 'Content' },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      admin: { description: 'Small green label above the heading (optional).' },
    },
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'richText', editor: simpleEditor },
    {
      name: 'style',
      type: 'select',
      defaultValue: 'grid',
      options: [
        { label: 'Grid of cards (icon above title)', value: 'grid' },
        { label: 'List (icon beside title)', value: 'list' },
        { label: 'Green panel (white icons and text)', value: 'panel' },
        { label: 'Tinted cards beside the intro (e.g. Mission / Vision)', value: 'tintCards' },
        { label: 'Cards with green edge beside a photo (e.g. Our Story)', value: 'bordered' },
      ],
    },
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
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              admin: { width: '50%', description: 'Optional image instead of an icon' },
            },
          ],
        },
        linkGroup({ name: 'link', label: 'Optional link' }),
      ],
    },
    {
      name: 'sideImage',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional image shown beside the list' },
    },
    sectionSettings,
  ],
}

export const ProcessBlock: Block = {
  slug: 'process',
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
  interfaceName: 'FaqBlock',
  labels: { singular: 'FAQ', plural: 'FAQs' },
  admin: { group: 'Content' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: 'Frequently asked questions' },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      admin: {
        description: 'Only factual questions the business has actually answered. No invented FAQs.',
      },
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
  interfaceName: 'StatsBlock',
  labels: { singular: 'Statistics', plural: 'Statistics' },
  admin: { group: 'Content' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      admin: {
        description:
          'Only verified figures are shown publicly. Record the source for every figure.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'value', type: 'text', required: true, admin: { width: '33%' } },
            { name: 'unit', type: 'text', admin: { width: '33%' } },
            { name: 'label', type: 'text', required: true, admin: { width: '33%' } },
          ],
        },
        {
          name: 'source',
          type: 'text',
          required: true,
          admin: { description: 'Where this figure comes from (document, report, date).' },
        },
        {
          name: 'verified',
          type: 'checkbox',
          label: 'Verified and approved for publication',
          defaultValue: false,
        },
      ],
    },
    sectionSettings,
  ],
}

export const ComparisonTableBlock: Block = {
  slug: 'comparisonTable',
  interfaceName: 'ComparisonTableBlock',
  labels: { singular: 'Comparison table', plural: 'Comparison tables' },
  admin: { group: 'Content' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'caption',
      type: 'text',
      admin: { description: 'Describes the table for screen readers.' },
      required: true,
    },
    {
      name: 'columns',
      type: 'array',
      minRows: 2,
      maxRows: 6,
      fields: [{ name: 'label', type: 'text', required: true }],
    },
    {
      name: 'rows',
      type: 'array',
      minRows: 1,
      fields: [
        {
          name: 'cells',
          type: 'array',
          minRows: 1,
          maxRows: 6,
          fields: [{ name: 'value', type: 'text' }],
        },
      ],
    },
    sectionSettings,
  ],
}

export const ImageQuoteBlock: Block = {
  slug: 'imageQuote',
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
