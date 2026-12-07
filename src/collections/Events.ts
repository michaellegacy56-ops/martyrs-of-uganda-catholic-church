import type { CollectionConfig } from 'payload'
import { revalidateEditorial, revalidateEditorialDelete } from '@/hooks/revalidateParish'
import { canEditEvents, canEditGalleries, isSuperAdmin } from '@/lib/admin-roles'

export const Events: CollectionConfig = {
  slug: 'events',
  admin: {
    useAsTitle: 'title',
    group: 'Parish Content',
    defaultColumns: ['title', 'temporalStatus', 'startDate', '_status'],
    listSearchableFields: ['title', 'category', 'location'],
  },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
    create: canEditEvents,
    update: canEditGalleries,
    delete: isSuperAdmin,
  },
  versions: { drafts: true },
  hooks: {
    afterChange: [revalidateEditorial('events', 'event')],
    afterDelete: [revalidateEditorialDelete('events', 'event')],
  },
  fields: [
    { name: 'title', type: 'text', required: true, access: { update: canEditEvents } },
    { name: 'slug', type: 'slug', useAsSlug: 'title', access: { update: canEditEvents } },
    { name: 'summary', type: 'textarea', required: true, access: { update: canEditEvents } },
    {
      name: 'temporalStatus',
      type: 'select',
      required: true,
      defaultValue: 'future',
      options: [
        { label: 'Past event', value: 'past' },
        { label: 'Happening now', value: 'present' },
        { label: 'Future event', value: 'future' },
      ],
      admin: { position: 'sidebar' },
      index: true,
      access: { update: canEditEvents },
    },
    { name: 'category', type: 'text', required: true, admin: { position: 'sidebar' }, access: { update: canEditEvents } },
    { name: 'startDate', type: 'date', required: true, index: true, admin: { position: 'sidebar' }, access: { update: canEditEvents } },
    { name: 'endDate', type: 'date', admin: { position: 'sidebar' }, access: { update: canEditEvents } },
    { name: 'location', type: 'text', required: true, access: { update: canEditEvents } },
    { name: 'reminderEnabled', type: 'checkbox', defaultValue: true, label: 'Offer event reminders to subscribers', access: { update: canEditEvents } },
    { name: 'reminderLeadDays', type: 'select', defaultValue: '1', label: 'Default reminder lead time', options: [{ label: 'On the day', value: '0' }, { label: '1 day before', value: '1' }, { label: '3 days before', value: '3' }, { label: '7 days before', value: '7' }], access: { update: canEditEvents } },
    {
      name: 'previewImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      filterOptions: { mimeType: { contains: 'image' } },
      access: { update: canEditGalleries },
    },
    {
      name: 'gallery',
      type: 'array',
      labels: { singular: 'Gallery Item', plural: 'Gallery Items' },
      admin: { initCollapsed: true },
      access: { update: canEditGalleries },
      fields: [
        {
          name: 'kind',
          type: 'select',
          required: true,
          defaultValue: 'image',
          options: [
            { label: 'Photo', value: 'image' },
            { label: 'Video', value: 'video' },
          ],
        },
        { name: 'media', type: 'upload', relationTo: 'media', required: true },
        { name: 'caption', type: 'text', required: true },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Event social media links',
      admin: { description: 'Add the official post, album, livestream or event page for this particular event.' },
      access: { update: canEditEvents },
      fields: [
        { name: 'platform', type: 'select', required: true, options: [
          { label: 'Facebook', value: 'facebook' },
          { label: 'Instagram', value: 'instagram' },
          { label: 'YouTube', value: 'youtube' },
          { label: 'TikTok', value: 'tiktok' },
          { label: 'X', value: 'x' },
          { label: 'WhatsApp', value: 'whatsapp' },
          { label: 'Other', value: 'other' },
        ] },
        { name: 'label', type: 'text', required: true, admin: { description: 'Example: View the event photos on Facebook' } },
        { name: 'url', type: 'text', required: true, admin: { description: 'Paste the full https:// link' } },
      ],
    },
  ],
}
