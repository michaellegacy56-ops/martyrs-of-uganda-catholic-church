
import type { CollectionConfig } from 'payload'
import {
  revalidateEditorial,
  revalidateEditorialDelete,
} from '@/hooks/revalidateParish'
import {
  canEditEvents,
  canEditEventsField,
  canEditGalleriesField,
  isSuperAdmin,
} from '@/lib/admin-roles'

export const Events: CollectionConfig = {
  slug: 'events',

  admin: {
    useAsTitle: 'title',
    group: 'Parish Content',
    defaultColumns: ['title', 'temporalStatus', 'startDate', '_status'],
    listSearchableFields: ['title', 'category', 'location'],
    description:
      'Manage parish events, event photographs, videos and social media links.',
  },

  access: {
    read: ({ req }) =>
      req.user ? true : { _status: { equals: 'published' } },
    create: canEditEvents,
    update: canEditEvents,
    delete: isSuperAdmin,
  },

  versions: {
    drafts: true,
  },

  hooks: {
    afterChange: [revalidateEditorial('events', 'event')],
    afterDelete: [revalidateEditorialDelete('events', 'event')],
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      access: { update: canEditEventsField },
    },

    {
      name: 'slug',
      type: 'slug',
      useAsSlug: 'title',
      access: { update: canEditEventsField },
    },

    {
      name: 'summary',
      type: 'textarea',
      required: true,
      access: { update: canEditEventsField },
    },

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
      access: { update: canEditEventsField },
    },

    {
      name: 'category',
      type: 'text',
      required: true,
      admin: { position: 'sidebar' },
      access: { update: canEditEventsField },
    },

    {
      name: 'startDate',
      type: 'date',
      required: true,
      index: true,
      admin: { position: 'sidebar' },
      access: { update: canEditEventsField },
    },

    {
      name: 'endDate',
      type: 'date',
      admin: { position: 'sidebar' },
      access: { update: canEditEventsField },
    },

    {
      name: 'location',
      type: 'text',
      required: true,
      access: { update: canEditEventsField },
    },

    {
      name: 'reminderEnabled',
      type: 'checkbox',
      defaultValue: true,
      label: 'Offer event reminders to subscribers',
      access: { update: canEditEventsField },
    },

    {
      name: 'reminderLeadDays',
      type: 'select',
      defaultValue: '1',
      label: 'Default reminder lead time',
      options: [
        { label: 'On the day', value: '0' },
        { label: '1 day before', value: '1' },
        { label: '3 days before', value: '3' },
        { label: '7 days before', value: '7' },
      ],
      access: { update: canEditEventsField },
    },

    {
      name: 'previewImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      filterOptions: {
        mimeType: { contains: 'image' },
      },
      admin: {
        description:
          'Choose the cover photograph displayed on the public event card.',
      },
      access: { update: canEditGalleriesField },
    },

    {
      name: 'gallery',
      type: 'array',
      labels: {
        singular: 'Gallery Item',
        plural: 'Gallery Items',
      },
      admin: {
        initCollapsed: true,
        description:
          'Attach photographs and videos belonging to this event. Select the media type before choosing a file. You can also use the Media Library to upload files in bulk.',
      },
      access: { update: canEditGalleriesField },

      fields: [
        {
          name: 'kind',
          type: 'select',
          required: true,
          defaultValue: 'image',
          label: 'Media type',
          options: [
            { label: 'Photo', value: 'image' },
            { label: 'Video', value: 'video' },
          ],
        },

        {
          name: 'media',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Select media file',

          filterOptions: ({ siblingData }) => {
            if (siblingData?.kind === 'image') {
              return {
                mimeType: {
                  contains: 'image',
                },
              }
            }

            if (siblingData?.kind === 'video') {
              return {
                mimeType: {
                  contains: 'video',
                },
              }
            }

            return true
          },

          admin: {
            description:
              'Only files matching the selected media type will be available.',
          },
        },

        {
          name: 'caption',
          type: 'text',
          required: true,
          label: 'Photo or video caption',
          admin: {
            description:
              'Write a short description that visitors will see with this item.',
          },
        },
      ],
    },

    {
      name: 'socialLinks',
      type: 'array',
      label: 'Event social media links',
      admin: {
        description:
          'Add the official post, album, livestream or event page for this particular event.',
      },
      access: { update: canEditEventsField },

      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: [
            { label: 'Facebook', value: 'facebook' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'TikTok', value: 'tiktok' },
            { label: 'X', value: 'x' },
            { label: 'WhatsApp', value: 'whatsapp' },
            { label: 'Other', value: 'other' },
          ],
        },

        {
          name: 'label',
          type: 'text',
          required: true,
          admin: {
            description:
              'Example: View the event photos on Facebook.',
          },
        },

        {
          name: 'url',
          type: 'text',
          required: true,
          admin: {
            description: 'Paste the full https:// link.',
          },
        },
      ],
    },
  ],
}
