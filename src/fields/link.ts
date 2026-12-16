import type { Field, GroupField } from 'payload'

import { canonicalizePath, InvalidPathError } from '@/lib/routing/normalize'

export const LINKABLE_COLLECTIONS = ['pages', 'services', 'posts', 'case-studies'] as const

/** Allows http(s) URLs, mailto:, tel:, WhatsApp and validated internal paths. Rejects javascript:/data: etc. */
export function validateUrl(value: unknown): true | string {
  if (typeof value !== 'string' || !value.trim()) return 'A URL is required'
  const v = value.trim()
  if (/^(mailto:[^\s@]+@[^\s@]+|tel:\+?[0-9\-\s()]{6,20})$/i.test(v)) return true
  if (v.startsWith('/')) {
    try {
      canonicalizePath(v.split('#')[0]!.split('?')[0]!)
      return true
    } catch (e) {
      return e instanceof InvalidPathError ? e.message : 'Invalid internal path'
    }
  }
  if (v.startsWith('#')) return /^#[A-Za-z][\w-]*$/.test(v) ? true : 'Invalid anchor'
  try {
    const u = new URL(v)
    return u.protocol === 'https:' || u.protocol === 'http:' ? true : 'Only http(s), mailto: and tel: links are allowed'
  } catch {
    return 'Enter a full URL (https://…) or an internal path starting with /'
  }
}

type LinkOptions = { name?: string; label?: string; required?: boolean; withAppearance?: boolean }

export function linkGroup({ name = 'link', label = 'Link', required = false, withAppearance = false }: LinkOptions = {}): GroupField {
  const fields: Field[] = [
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'radio',
          defaultValue: 'reference',
          options: [
            { label: 'Page on this site', value: 'reference' },
            { label: 'Custom URL', value: 'custom' },
          ],
          admin: { layout: 'horizontal', width: '50%' },
        },
        { name: 'newTab', type: 'checkbox', label: 'Open in new tab', admin: { width: '50%', style: { alignSelf: 'flex-end' } } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'reference',
          type: 'relationship',
          relationTo: [...LINKABLE_COLLECTIONS],
          required,
          maxDepth: 1,
          admin: { condition: (_, s) => s?.type === 'reference', width: '50%' },
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL',
          required,
          validate: (value: unknown, { siblingData }: { siblingData: Record<string, unknown> }) =>
            siblingData?.type === 'custom' ? validateUrl(value) : true,
          admin: { condition: (_, s) => s?.type === 'custom', width: '50%', description: 'https://…, /internal-path, mailto: or tel:' },
        },
        { name: 'label', type: 'text', required, admin: { width: '50%' } },
      ],
    },
  ]
  if (withAppearance) {
    fields.push({
      name: 'appearance',
      type: 'select',
      defaultValue: 'primary',
      options: [
        { label: 'Primary button', value: 'primary' },
        { label: 'Secondary button', value: 'secondary' },
        { label: 'Text link', value: 'text' },
      ],
    })
  }
  return { name, label, type: 'group', interfaceName: withAppearance ? 'ButtonLink' : 'CMSLink', fields }
}
