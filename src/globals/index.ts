import type { Field, GlobalAfterChangeHook, GlobalConfig } from 'payload'

import { anyone, isAdmin, isPublisher } from '@/access'
import { linkGroup, validateUrl } from '@/fields/link'
import { CONTENT_TAG, globalTag, revalidate } from '@/lib/cms/revalidate'

const GROUP = 'Website Settings'
const SEO_GROUP = 'SEO & Redirects'

const bust =
  (slug: string): GlobalAfterChangeHook =>
  async ({ doc, req }) => {
    await revalidate(req, [globalTag(slug), CONTENT_TAG])
    return doc
  }

const publisherUpdate = {
  read: anyone,
  update: ({ req }: { req: { user: unknown } }) => isPublisher(req.user as never),
}
const adminUpdate = {
  read: anyone,
  update: ({ req }: { req: { user: unknown } }) => isAdmin(req.user as never),
}

const navLink = linkGroup({ name: 'link', required: true })

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header & navigation',
  admin: { group: GROUP },
  access: publisherUpdate,
  hooks: { afterChange: [bust('header')] },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      label: 'Primary navigation',
      maxRows: 10,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true, admin: { width: '50%' } },
            {
              name: 'kind',
              type: 'select',
              defaultValue: 'link',
              options: [
                { label: 'Single link', value: 'link' },
                { label: 'Menu with groups', value: 'menu' },
              ],
              admin: { width: '50%' },
            },
          ],
        },
        {
          ...linkGroup({ name: 'link' }),
          admin: { condition: (_: unknown, s: Record<string, unknown>) => s?.kind !== 'menu' },
        },
        {
          name: 'groups',
          type: 'array',
          admin: { condition: (_: unknown, s: Record<string, unknown>) => s?.kind === 'menu' },
          fields: [
            { name: 'heading', type: 'text', required: true },
            linkGroup({ name: 'headingLink', label: 'Heading link (hub page, optional)' }),
            { name: 'links', type: 'array', fields: [navLink] },
          ],
        },
      ],
    },
    linkGroup({ name: 'quoteCta', label: 'Quote button' }),
    {
      name: 'showContactShortcuts',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show phone & WhatsApp shortcuts (from Site settings)',
    },
  ],
}

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer',
  admin: { group: GROUP },
  access: publisherUpdate,
  hooks: { afterChange: [bust('footer')] },
  fields: [
    { name: 'headline', type: 'text' },
    { name: 'tagline', type: 'textarea' },
    {
      name: 'columns',
      type: 'array',
      maxRows: 4,
      fields: [
        { name: 'heading', type: 'text', required: true },
        { name: 'links', type: 'array', fields: [navLink] },
      ],
    },
    { name: 'legalLinks', type: 'array', fields: [navLink] },
    {
      name: 'copyright',
      type: 'text',
      admin: { description: 'Shown after © and the current year.' },
    },
  ],
}

const contactFields: Field[] = [
  {
    type: 'row',
    fields: [
      {
        name: 'phone',
        type: 'text',
        admin: { width: '33%', description: 'E.164, e.g. +919980168193' },
      },
      {
        name: 'phoneDisplay',
        type: 'text',
        admin: { width: '33%', description: 'As displayed, e.g. +91-9980168193' },
      },
      {
        name: 'whatsapp',
        type: 'text',
        admin: { width: '33%', description: 'Number for wa.me links (digits only)' },
      },
    ],
  },
  {
    name: 'whatsappMessage',
    type: 'text',
    admin: { description: 'Pre-filled WhatsApp message (optional)' },
  },
  { name: 'email', type: 'email' },
  {
    name: 'address',
    type: 'group',
    fields: [
      { name: 'street', type: 'text' },
      {
        type: 'row',
        fields: [
          { name: 'locality', type: 'text', admin: { width: '33%' } },
          { name: 'region', type: 'text', admin: { width: '33%' } },
          { name: 'postalCode', type: 'text', admin: { width: '33%' } },
        ],
      },
      {
        name: 'country',
        type: 'text',
        defaultValue: 'IN',
        admin: { description: 'ISO country code' },
      },
      {
        name: 'mapQuery',
        type: 'text',
        admin: { description: 'Text used for the directions / Google Maps links (optional)' },
      },
      {
        name: 'mapEmbedUrl',
        type: 'text',
        label: 'Google Maps embed link',
        admin: {
          description:
            'Google Maps → Share → Embed a map → copy only the src="…" link (starts with https://www.google.com/maps/embed).',
        },
        validate: (v: unknown) =>
          !v ||
          /^https:\/\/www\.google\.com\/maps\/embed\?/.test(String(v)) ||
          'Paste the link that starts with https://www.google.com/maps/embed?',
      },
    ],
  },
  {
    name: 'hours',
    type: 'array',
    labels: { singular: 'Opening hours row', plural: 'Opening hours' },
    fields: [
      {
        type: 'row',
        fields: [
          { name: 'label', type: 'text', required: true, admin: { width: '50%' } },
          { name: 'value', type: 'text', required: true, admin: { width: '50%' } },
        ],
      },
    ],
  },
]

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: {
    group: GROUP,
    description:
      'Verified business information. Updating it here updates the header, footer, contact page and structured data.',
  },
  access: publisherUpdate,
  hooks: { afterChange: [bust('site-settings')] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Identity',
          fields: [
            { name: 'siteName', type: 'text', required: true },
            {
              name: 'legalName',
              type: 'text',
              admin: {
                description:
                  'Registered company name (verify before publishing in structured data).',
              },
            },
            { name: 'tagline', type: 'text' },
            { name: 'description', type: 'textarea' },
            {
              type: 'row',
              fields: [
                { name: 'logo', type: 'upload', relationTo: 'media', admin: { width: '50%' } },
                {
                  name: 'logoOnDark',
                  type: 'upload',
                  relationTo: 'media',
                  admin: { width: '50%' },
                },
              ],
            },
            {
              name: 'favicon',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Square PNG, at least 64×64.' },
            },
            {
              name: 'defaultBanner',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Photo behind page titles when a page has no banner of its own.',
              },
            },
            { name: 'foundingYear', type: 'number', admin: { description: 'Only if verified.' } },
          ],
        },
        { label: 'Contact', fields: contactFields },
        {
          label: 'Markets & social',
          fields: [
            {
              name: 'marketsServed',
              type: 'array',
              fields: [{ name: 'label', type: 'text', required: true }],
            },
            {
              name: 'socialLinks',
              type: 'array',
              fields: [
                {
                  name: 'platform',
                  type: 'select',
                  required: true,
                  options: ['linkedin', 'instagram', 'facebook', 'youtube', 'x'].map((v) => ({
                    label: v,
                    value: v,
                  })),
                },
                { name: 'url', type: 'text', required: true, validate: validateUrl },
              ],
            },
            {
              name: 'corporateProfile',
              type: 'upload',
              relationTo: 'media',
              filterOptions: { mimeType: { equals: 'application/pdf' } },
            },
          ],
        },
        {
          label: 'Structured data',
          fields: [
            {
              name: 'schemaType',
              type: 'select',
              defaultValue: 'Organization',
              options: [
                { label: 'Organization', value: 'Organization' },
                { label: 'LocalBusiness (requires verified address)', value: 'LocalBusiness' },
                { label: 'ProfessionalService', value: 'ProfessionalService' },
              ],
            },
            {
              name: 'verificationNotes',
              type: 'textarea',
              access: { read: ({ req }) => isPublisher(req.user as never) },
              admin: { description: 'Internal: what has been verified with the client, and when.' },
            },
          ],
        },
      ],
    },
  ],
}

export const SeoSettings: GlobalConfig = {
  slug: 'seo-settings',
  label: 'SEO & analytics',
  admin: { group: SEO_GROUP, description: 'No secrets here — only public IDs.' },
  access: adminUpdate,
  hooks: { afterChange: [bust('seo-settings')] },
  fields: [
    {
      name: 'titleSuffix',
      type: 'text',
      defaultValue: ' | AD Vantage',
      admin: { description: 'Appended to page titles that do not already contain the brand.' },
    },
    { name: 'defaultTitle', type: 'text' },
    { name: 'defaultDescription', type: 'textarea' },
    { name: 'defaultOgImage', type: 'upload', relationTo: 'media' },
    {
      name: 'aiCrawlers',
      type: 'select',
      label: 'AI crawlers',
      defaultValue: 'allow',
      options: [
        { label: 'Allow all (AI search, answers and model training)', value: 'allow' },
        { label: 'Allow AI search and answers; block model training', value: 'blockTraining' },
        { label: 'Block all AI crawlers', value: 'blockAll' },
      ],
      admin: {
        description:
          'Rules added to robots.txt. Blocking AI search crawlers also removes the site from AI answer engines.',
      },
    },
    {
      name: 'allowIndexing',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description:
          'Production only. Staging must stay non-indexable and password-protected. The SITE_ALLOW_INDEXING environment variable must also be true.',
      },
    },
    {
      type: 'collapsible',
      label: 'Analytics (public IDs only)',
      fields: [
        {
          name: 'analyticsMode',
          type: 'select',
          defaultValue: 'none',
          options: [
            { label: 'Disabled', value: 'none' },
            { label: 'Google Tag Manager', value: 'gtm' },
            { label: 'Google Analytics 4 (gtag)', value: 'ga4' },
          ],
          admin: { description: 'Use one mechanism only, to avoid duplicate events.' },
        },
        {
          name: 'gtmId',
          type: 'text',
          validate: (v: unknown) =>
            !v || /^GTM-[A-Z0-9]{4,10}$/.test(String(v)) ? true : 'Format: GTM-XXXXXXX',
          admin: { condition: (d) => d?.analyticsMode === 'gtm' },
        },
        {
          name: 'ga4Id',
          type: 'text',
          validate: (v: unknown) =>
            !v || /^G-[A-Z0-9]{4,12}$/.test(String(v)) ? true : 'Format: G-XXXXXXXXXX',
          admin: { condition: (d) => d?.analyticsMode === 'ga4' },
        },
        {
          name: 'requireConsent',
          type: 'checkbox',
          defaultValue: true,
          label: 'Load analytics only after visitor consent',
        },
        { name: 'googleSiteVerification', type: 'text' },
      ],
    },
  ],
}

export const globals = [Header, Footer, SiteSettings, SeoSettings]
