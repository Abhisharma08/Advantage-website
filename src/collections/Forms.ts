import type { CollectionConfig } from 'payload'

import { anyone, fieldAdminsOnly, publishers } from '@/access'
import { simpleEditor } from '@/fields/richText'
import { CONTENT_TAG, revalidate } from '@/lib/cms/revalidate'
import { ALLOWED_FORM_FIELDS } from '@/lib/forms/schema'
import { ADMIN_GROUPS } from './shared'

export const Forms: CollectionConfig = {
  slug: 'forms',
  labels: { singular: 'Form', plural: 'Forms' },
  admin: { group: ADMIN_GROUPS.leads, useAsTitle: 'title', defaultColumns: ['title', 'key', 'updatedAt'] },
  access: { read: anyone, create: publishers, update: publishers, delete: publishers },
  hooks: { afterChange: [async ({ doc, req }) => (await revalidate(req, [CONTENT_TAG]), doc)] },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'key', type: 'text', required: true, unique: true, index: true },
    {
      name: 'fields',
      type: 'array',
      minRows: 1,
      admin: { description: 'Choose from the safe, pre-validated field set. Collect only what you need.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'select', required: true, options: ALLOWED_FORM_FIELDS.map((f) => ({ label: f, value: f })), admin: { width: '30%' } },
            { name: 'label', type: 'text', required: true, admin: { width: '40%' } },
            { name: 'required', type: 'checkbox', admin: { width: '15%' } },
            {
              name: 'width',
              type: 'select',
              defaultValue: 'full',
              options: [
                { label: 'Full', value: 'full' },
                { label: 'Half', value: 'half' },
              ],
              admin: { width: '15%' },
            },
          ],
        },
        { name: 'placeholder', type: 'text' },
        {
          name: 'options',
          type: 'array',
          admin: { condition: (_, s) => s?.name === 'budget' || s?.name === 'timeline', description: 'Choices for budget / timeline.' },
          fields: [{ name: 'label', type: 'text', required: true }],
        },
      ],
    },
    {
      name: 'services',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      admin: { description: 'Services offered in the “service” dropdown. Leave empty to offer all published services.' },
    },
    { name: 'submitLabel', type: 'text', defaultValue: 'Send enquiry' },
    { name: 'confirmationMessage', type: 'richText', editor: simpleEditor, required: true },
    {
      type: 'row',
      fields: [
        { name: 'consentText', type: 'textarea', admin: { width: '70%' } },
        { name: 'consentVersion', type: 'text', defaultValue: 'v1', admin: { width: '30%', description: 'Stored with each lead.' } },
      ],
    },
    {
      name: 'routing',
      type: 'group',
      label: 'Delivery routing (administrators only)',
      access: { read: fieldAdminsOnly, update: fieldAdminsOnly, create: fieldAdminsOnly },
      fields: [
        {
          name: 'emailRecipients',
          type: 'array',
          admin: { description: 'Lead notification recipients. Email delivery runs only when SMTP is configured and LEAD_EMAIL_ENABLED=true.' },
          fields: [{ name: 'email', type: 'email', required: true }],
        },
        {
          name: 'webhookEnabled',
          type: 'checkbox',
          admin: { description: 'POST leads to the CRM / n8n webhook configured in server environment (LEAD_WEBHOOK_URL).' },
        },
      ],
    },
  ],
}
