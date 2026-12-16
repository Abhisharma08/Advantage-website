import type { Field } from 'payload'

/** Shared, design-token-limited section settings for every block (master prompt §7). */
export const sectionSettings: Field = {
  name: 'settings',
  dbName: 'st',
  type: 'group',
  label: 'Section settings',
  interfaceName: 'SectionSettings',
  admin: { hideGutter: true },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'anchorId',
          type: 'text',
          label: 'Anchor ID (optional)',
          validate: (v: unknown) =>
            !v || (typeof v === 'string' && /^[a-z][a-z0-9-]{1,48}$/.test(v)) ? true : 'Lowercase letters, numbers and dashes, starting with a letter',
          admin: { width: '33%', description: 'Lets you link to #this-section' },
        },
        {
          name: 'background',
          dbName: 'bg',
          type: 'select',
          defaultValue: 'default',
          options: [
            { label: 'Default (white)', value: 'default' },
            { label: 'Soft neutral', value: 'muted' },
            { label: 'Brand tint', value: 'brand' },
            { label: 'Dark', value: 'dark' },
          ],
          admin: { width: '33%' },
        },
        {
          name: 'spacing',
          dbName: 'sp',
          type: 'select',
          defaultValue: 'default',
          options: [
            { label: 'Compact', value: 'compact' },
            { label: 'Default', value: 'default' },
            { label: 'Spacious', value: 'spacious' },
          ],
          admin: { width: '33%' },
        },
      ],
    },
  ],
}
