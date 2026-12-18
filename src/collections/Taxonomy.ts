import type { CollectionConfig } from 'payload'

import {
  anyone,
  contentStaff,
  fieldPublishers,
  fieldStaff,
  publishers,
  readApprovedOrStaff,
} from '@/access'
import { resetApprovalOnNonPublisherChange } from '@/hooks/publishGuard'
import { simpleEditor } from '@/fields/richText'
import { validateUrl } from '@/fields/link'
import { sourceField } from '@/fields/source'
import { CONTENT_TAG, revalidate } from '@/lib/cms/revalidate'
import { ADMIN_GROUPS } from './shared'

const bust = async ({ doc, req }: { doc: unknown; req: Parameters<typeof revalidate>[0] }) => {
  await revalidate(req, [CONTENT_TAG])
  return doc
}

const approvalStatus = {
  name: 'approvalStatus',
  type: 'select' as const,
  required: true,
  defaultValue: 'pending',
  index: true,
  options: [
    { label: 'Pending approval (hidden)', value: 'pending' },
    { label: 'Approved for publication', value: 'approved' },
    { label: 'Rejected (hidden)', value: 'rejected' },
  ],
  access: { create: fieldPublishers, update: fieldPublishers },
  admin: {
    position: 'sidebar' as const,
    description: 'Only approved records are publicly visible.',
  },
}

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Category', plural: 'Categories' },
  admin: {
    group: ADMIN_GROUPS.content,
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'key', 'order'],
  },
  access: { read: anyone, create: publishers, update: publishers, delete: publishers },
  hooks: { afterChange: [bust] },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'key', type: 'text', required: true, unique: true, index: true },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'blog',
      options: [
        { label: 'Blog category', value: 'blog' },
        { label: 'Project type', value: 'project' },
        { label: 'Industry', value: 'industry' },
      ],
    },
    { name: 'description', type: 'textarea' },
    { name: 'order', type: 'number', defaultValue: 100 },
  ],
}

export const Clients: CollectionConfig = {
  slug: 'clients',
  labels: { singular: 'Client', plural: 'Clients' },
  admin: {
    group: ADMIN_GROUPS.content,
    useAsTitle: 'name',
    defaultColumns: ['name', 'approvalStatus', 'featured', 'order'],
  },
  access: {
    read: readApprovedOrStaff,
    create: contentStaff,
    update: contentStaff,
    delete: publishers,
  },
  defaultSort: 'order',
  hooks: { beforeChange: [resetApprovalOnNonPublisherChange], afterChange: [bust] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      name: 'website',
      type: 'text',
      validate: (v: unknown) => (v ? validateUrl(v) : true),
      admin: { description: 'Verified official website (optional).' },
    },
    {
      name: 'industry',
      type: 'relationship',
      relationTo: 'categories',
      filterOptions: { type: { equals: 'industry' } },
    },
    approvalStatus,
    {
      name: 'usageNotes',
      type: 'textarea',
      label: 'Logo usage permission notes',
      access: { read: fieldStaff },
    },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    sourceField,
  ],
}

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: { singular: 'Testimonial', plural: 'Testimonials' },
  admin: {
    group: ADMIN_GROUPS.content,
    useAsTitle: 'attributionName',
    defaultColumns: ['attributionName', 'company', 'approvalStatus'],
  },
  access: {
    read: readApprovedOrStaff,
    create: contentStaff,
    update: contentStaff,
    delete: publishers,
  },
  defaultSort: 'order',
  hooks: { beforeChange: [resetApprovalOnNonPublisherChange], afterChange: [bust] },
  fields: [
    { name: 'quote', type: 'textarea', required: true },
    { name: 'attributionName', type: 'text', required: true },
    { name: 'company', type: 'text', admin: { description: 'Only if verified.' } },
    { name: 'role', type: 'text', admin: { description: 'Only if verified.' } },
    { name: 'client', type: 'relationship', relationTo: 'clients' },
    { name: 'relatedService', type: 'relationship', relationTo: 'services' },
    {
      name: 'evidence',
      type: 'textarea',
      label: 'Source / evidence of consent',
      access: { read: fieldStaff },
    },
    approvalStatus,
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    sourceField,
  ],
}

export const Team: CollectionConfig = {
  slug: 'team',
  labels: { singular: 'Team member', plural: 'Team' },
  admin: {
    group: ADMIN_GROUPS.content,
    useAsTitle: 'name',
    defaultColumns: ['name', 'position', 'approvalStatus', 'order'],
  },
  access: {
    read: readApprovedOrStaff,
    create: contentStaff,
    update: contentStaff,
    delete: publishers,
  },
  defaultSort: 'order',
  hooks: { beforeChange: [resetApprovalOnNonPublisherChange], afterChange: [bust] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'position', type: 'text' },
    { name: 'bio', type: 'richText', editor: simpleEditor },
    { name: 'headshot', type: 'upload', relationTo: 'media' },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'select',
          options: ['linkedin', 'instagram', 'x', 'facebook', 'website'].map((v) => ({
            label: v,
            value: v,
          })),
        },
        { name: 'url', type: 'text', required: true, validate: validateUrl },
      ],
    },
    approvalStatus,
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    sourceField,
  ],
}
