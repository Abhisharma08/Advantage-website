import type { Field } from 'payload'

import { fieldStaff } from '@/access'

/** Source provenance for migrated records. Hidden from public reads. */
export const sourceField: Field = {
  name: 'source',
  type: 'group',
  label: 'Source & migration',
  access: { read: fieldStaff },
  admin: {
    position: 'sidebar',
    description:
      'Where this record came from. Set by the importer; editors normally leave it untouched.',
  },
  fields: [
    { name: 'sourceUrl', type: 'text', admin: { readOnly: true } },
    { name: 'sourceKey', type: 'text', index: true, admin: { readOnly: true } },
    { name: 'sourceHash', type: 'text', admin: { readOnly: true } },
    { name: 'importChecksum', type: 'text', admin: { readOnly: true } },
    { name: 'importedAt', type: 'date', admin: { readOnly: true } },
    {
      name: 'editorialStatus',
      type: 'select',
      defaultValue: 'migrated',
      options: [
        { label: 'Migrated (unreviewed)', value: 'migrated' },
        { label: 'Needs review', value: 'needsReview' },
        { label: 'Reviewed', value: 'reviewed' },
        { label: 'New content', value: 'new' },
      ],
    },
    { name: 'reviewNotes', type: 'textarea' },
  ],
}

export const createdByField: Field = {
  name: 'createdBy',
  type: 'relationship',
  relationTo: 'users',
  access: { read: fieldStaff, create: () => false, update: () => false },
  admin: { position: 'sidebar', readOnly: true },
}
