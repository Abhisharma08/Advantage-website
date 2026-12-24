import type { Block } from 'payload'

import { sectionSettings } from '@/fields/sectionSettings'

export const EnquiryFormBlock: Block = {
  slug: 'enquiryForm',
  interfaceName: 'EnquiryFormBlock',
  labels: { singular: 'Contact / enquiry form', plural: 'Enquiry forms' },
  admin: { group: 'Conversion' },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      admin: { description: 'Small green label above the heading (optional).' },
    },
    { name: 'heading', type: 'text', defaultValue: 'Request a quote' },
    { name: 'intro', type: 'textarea' },
    { name: 'form', type: 'relationship', relationTo: 'forms', required: true },
    {
      name: 'showContactDetails',
      type: 'checkbox',
      label: 'Show contact details beside the form',
      defaultValue: true,
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'detailsLeft',
      options: [
        { label: 'Contact cards left, form right (home)', value: 'detailsLeft' },
        { label: 'Form left, detailed info cards right (contact page)', value: 'formLeft' },
      ],
    },
    sectionSettings,
  ],
}

export const ContactDetailsBlock: Block = {
  slug: 'contactDetails',
  interfaceName: 'ContactDetailsBlock',
  labels: { singular: 'Contact details', plural: 'Contact details' },
  admin: { group: 'Conversion' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', defaultValue: 'Contact details' },
    { name: 'intro', type: 'textarea' },
    {
      type: 'row',
      fields: [
        { name: 'showHours', type: 'checkbox', defaultValue: true, admin: { width: '33%' } },
        { name: 'showWhatsApp', type: 'checkbox', defaultValue: true, admin: { width: '33%' } },
        {
          name: 'showMap',
          type: 'checkbox',
          defaultValue: false,
          label: 'Show map (loads only when the visitor asks) and directions buttons',
          admin: { width: '33%' },
        },
      ],
    },
    sectionSettings,
  ],
}
