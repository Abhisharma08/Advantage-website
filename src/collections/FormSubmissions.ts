import type { CollectionConfig, FieldAccess } from 'payload'

import { adminsOnly, hasRole, isLeadStaff, leadStaff, nobody } from '@/access'
import { ADMIN_GROUPS } from './shared'

/** Submitted values are immutable; sales staff may only change workflow fields. */
const immutable: FieldAccess = () => false
const workflow: FieldAccess = ({ req }) => isLeadStaff(req.user)

export const FormSubmissions: CollectionConfig = {
  slug: 'form-submissions',
  labels: { singular: 'Lead', plural: 'Leads' },
  admin: {
    group: ADMIN_GROUPS.leads,
    useAsTitle: 'leadId',
    defaultColumns: ['leadId', 'name', 'company', 'service', 'status', 'deliveryState', 'createdAt'],
    listSearchableFields: ['leadId', 'name', 'company', 'email'],
    hidden: ({ user }) => !hasRole(user as never, 'admin', 'sales'),
  },
  access: {
    read: leadStaff,
    // Leads are created only by the validated /api/enquiry endpoint (server-side, trusted).
    create: nobody,
    update: leadStaff,
    delete: adminsOnly,
  },
  fields: [
    { name: 'leadId', type: 'text', required: true, unique: true, index: true, access: { update: immutable } },
    { name: 'dedupeKey', type: 'text', required: true, unique: true, index: true, access: { update: immutable }, admin: { hidden: true } },
    {
      type: 'row',
      fields: [
        {
          name: 'status',
          type: 'select',
          defaultValue: 'new',
          index: true,
          access: { update: workflow },
          options: ['new', 'contacted', 'qualified', 'won', 'lost', 'spam'].map((v) => ({ label: v[0]!.toUpperCase() + v.slice(1), value: v })),
          admin: { width: '50%' },
        },
        {
          name: 'deliveryState',
          type: 'select',
          defaultValue: 'pending',
          index: true,
          access: { update: immutable },
          options: [
            { label: 'Pending', value: 'pending' },
            { label: 'Delivered', value: 'delivered' },
            { label: 'Partially delivered', value: 'partial' },
            { label: 'Failed (retrying)', value: 'failed' },
            { label: 'No delivery channel enabled', value: 'disabled' },
          ],
          admin: { width: '50%', readOnly: true },
        },
      ],
    },
    { name: 'internalNotes', type: 'textarea', access: { update: workflow } },
    { name: 'form', type: 'relationship', relationTo: 'forms', access: { update: immutable } },
    {
      type: 'collapsible',
      label: 'Enquiry',
      fields: [
        { name: 'name', type: 'text', access: { update: immutable } },
        { name: 'company', type: 'text', access: { update: immutable } },
        { name: 'email', type: 'email', access: { update: immutable } },
        { name: 'phone', type: 'text', access: { update: immutable } },
        { name: 'serviceLabel', type: 'text', access: { update: immutable } },
        { name: 'service', type: 'relationship', relationTo: 'services', access: { update: immutable } },
        { name: 'budget', type: 'text', access: { update: immutable } },
        { name: 'timeline', type: 'text', access: { update: immutable } },
        { name: 'message', type: 'textarea', access: { update: immutable } },
      ],
    },
    {
      type: 'collapsible',
      label: 'Consent & attribution',
      admin: { initCollapsed: true },
      fields: [
        { name: 'consentGiven', type: 'checkbox', access: { update: immutable } },
        { name: 'consentVersion', type: 'text', access: { update: immutable } },
        { name: 'consentAt', type: 'date', access: { update: immutable } },
        { name: 'sourcePath', type: 'text', access: { update: immutable } },
        { name: 'referrer', type: 'text', access: { update: immutable } },
        { name: 'ctaLocation', type: 'text', access: { update: immutable } },
        {
          name: 'utm',
          type: 'group',
          access: { update: immutable },
          fields: ['source', 'medium', 'campaign', 'term', 'content'].map((n) => ({ name: n, type: 'text' as const })),
        },
      ],
    },
  ],
  timestamps: true,
}
