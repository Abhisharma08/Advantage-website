import type { Block } from 'payload'

import { sectionSettings } from '@/fields/sectionSettings'

export const EnquiryFormBlock: Block = {
  slug: 'enquiryForm',
  dbName: 'enquiry',
  interfaceName: 'EnquiryFormBlock',
  labels: { singular: 'Contact / enquiry form', plural: 'Enquiry forms' },
  admin: { group: 'Conversion' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: 'Request a quote' },
    { name: 'intro', type: 'textarea' },
    { name: 'form', type: 'relationship', relationTo: 'forms', required: true },
    { name: 'showContactDetails', type: 'checkbox', label: 'Show contact details beside the form', defaultValue: true },
    sectionSettings,
  ],
}

export const ContactDetailsBlock: Block = {
  slug: 'contactDetails',
  dbName: 'contact_det',
  interfaceName: 'ContactDetailsBlock',
  labels: { singular: 'Contact details', plural: 'Contact details' },
  admin: { group: 'Conversion' },
  fields: [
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
          label: 'Show map (loads only after the visitor clicks)',
          admin: { width: '33%' },
        },
      ],
    },
    sectionSettings,
  ],
}
