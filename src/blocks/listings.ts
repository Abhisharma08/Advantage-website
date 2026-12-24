import type { Block } from 'payload'

import { sectionSettings } from '@/fields/sectionSettings'

export const ServiceCardsBlock: Block = {
  slug: 'serviceCards',
  interfaceName: 'ServiceCardsBlock',
  labels: { singular: 'Service cards', plural: 'Service cards' },
  admin: { group: 'Listings' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'mode',
      type: 'select',
      defaultValue: 'group',
      options: [
        { label: 'Services in a group', value: 'group' },
        { label: 'Service groups (hubs)', value: 'groups' },
        { label: 'Choose manually', value: 'manual' },
      ],
    },
    {
      name: 'group',
      type: 'relationship',
      relationTo: 'service-groups',
      admin: { condition: (_, s) => s?.mode === 'group' },
    },
    {
      name: 'services',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      admin: { condition: (_, s) => s?.mode === 'manual' },
    },
    { name: 'limit', type: 'number', min: 1, max: 60, defaultValue: 24 },
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'cards',
      admin: {
        description:
          'Group index: each card links to the section on this page whose Anchor ID equals the group key (e.g. brand-activation).',
      },
      options: [
        { label: 'Photo tiles', value: 'tiles' },
        {
          label: 'Directory (service groups: photo, summary and their services as links)',
          value: 'panels',
        },
        { label: 'Cards with images (rows)', value: 'cards' },
        { label: 'Compact list', value: 'list' },
        { label: 'Route map (service groups only)', value: 'map' },
        {
          label:
            'Group index — photo cards that jump to sections on this page (service groups only)',
          value: 'index',
        },
      ],
    },
    sectionSettings,
  ],
}

export const PortfolioGridBlock: Block = {
  slug: 'portfolioGrid',
  interfaceName: 'PortfolioGridBlock',
  labels: { singular: 'Portfolio / case study grid', plural: 'Portfolio grids' },
  admin: { group: 'Listings' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'mode',
      type: 'select',
      defaultValue: 'recent',
      options: [
        { label: 'Most recent work', value: 'recent' },
        { label: 'Related to this service', value: 'related' },
        { label: 'Choose manually', value: 'manual' },
      ],
    },
    {
      name: 'items',
      type: 'relationship',
      relationTo: ['case-studies', 'posts'],
      hasMany: true,
      admin: {
        condition: (_, s) => s?.mode === 'manual',
        description: 'Case studies or campaign-story articles.',
      },
    },
    { name: 'limit', type: 'number', min: 1, max: 60, defaultValue: 6 },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'grid',
      options: [
        { label: 'Grid', value: 'grid' },
        { label: 'Featured (one large campaign with three listed beside it)', value: 'strip' },
      ],
    },
    { name: 'showFilters', type: 'checkbox', label: 'Show service filters', defaultValue: false },
    {
      name: 'viewAllLabel',
      type: 'text',
      admin: { description: 'Optional “view all” link label (links to /our-work).' },
    },
    sectionSettings,
  ],
}

export const ArticleFeedBlock: Block = {
  slug: 'articleFeed',
  interfaceName: 'ArticleFeedBlock',
  labels: { singular: 'Article feed', plural: 'Article feeds' },
  admin: { group: 'Listings' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'mode',
      type: 'select',
      defaultValue: 'recent',
      options: [
        { label: 'Most recent', value: 'recent' },
        { label: 'By category', value: 'category' },
        { label: 'Related to a service', value: 'service' },
        { label: 'Choose manually', value: 'manual' },
      ],
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      admin: { condition: (_, s) => s?.mode === 'category' },
    },
    {
      name: 'service',
      type: 'relationship',
      relationTo: 'services',
      admin: { condition: (_, s) => s?.mode === 'service' },
    },
    {
      name: 'posts',
      type: 'relationship',
      relationTo: 'posts',
      hasMany: true,
      admin: { condition: (_, s) => s?.mode === 'manual' },
    },
    {
      name: 'displayType',
      type: 'select',
      defaultValue: 'all',
      options: [
        { label: 'All articles', value: 'all' },
        { label: 'Insights only', value: 'insight' },
        { label: 'Campaign stories only', value: 'campaign' },
      ],
    },
    { name: 'limit', type: 'number', min: 1, max: 48, defaultValue: 3 },
    {
      name: 'paginate',
      type: 'checkbox',
      label: 'Paginate (use on the blog index)',
      admin: { description: 'Shows page links (?page=2). Use once per page.' },
    },
    { name: 'showCategoryFilter', type: 'checkbox', label: 'Show category links' },
    sectionSettings,
  ],
}

export const TestimonialsBlock: Block = {
  slug: 'testimonials',
  interfaceName: 'TestimonialsBlock',
  labels: { singular: 'Testimonial list', plural: 'Testimonial lists' },
  admin: { group: 'Listings' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'testimonials',
      type: 'relationship',
      relationTo: 'testimonials',
      hasMany: true,
      admin: { description: 'Only approved testimonials are displayed publicly.' },
    },
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'grid',
      options: [
        { label: 'Carousel (highlighted band)', value: 'carousel' },
        { label: 'Grid', value: 'grid' },
        { label: 'List', value: 'list' },
      ],
    },
    sectionSettings,
  ],
}

export const TeamGridBlock: Block = {
  slug: 'teamGrid',
  interfaceName: 'TeamGridBlock',
  labels: { singular: 'Team grid', plural: 'Team grids' },
  admin: { group: 'Listings' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'members',
      type: 'relationship',
      relationTo: 'team',
      hasMany: true,
      admin: {
        description:
          'Only approved team members are displayed publicly. Leave empty to show all approved members.',
      },
    },
    sectionSettings,
  ],
}

export const RelatedContentBlock: Block = {
  slug: 'relatedContent',
  interfaceName: 'RelatedContentBlock',
  labels: { singular: 'Related content', plural: 'Related content' },
  admin: { group: 'Listings' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: 'Related' },
    {
      name: 'mode',
      type: 'select',
      defaultValue: 'auto',
      options: [
        { label: 'Automatic (from this document’s related fields)', value: 'auto' },
        { label: 'Choose manually', value: 'manual' },
      ],
    },
    {
      name: 'items',
      type: 'relationship',
      relationTo: ['services', 'posts', 'case-studies', 'pages'],
      hasMany: true,
      admin: { condition: (_, s) => s?.mode === 'manual' },
    },
    { name: 'limit', type: 'number', defaultValue: 3, min: 1, max: 12 },
    sectionSettings,
  ],
}
