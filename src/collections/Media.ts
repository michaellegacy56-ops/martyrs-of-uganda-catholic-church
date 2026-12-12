
import type { CollectionConfig } from 'payload'
import { createFolderField, createTagField } from 'payload'
import { canEditGalleries } from '@/lib/admin-roles'
import {
  revalidateAllPublicContent,
  revalidateAllPublicContentDelete,
} from '@/hooks/revalidateParish'

export const Media: CollectionConfig = {
  slug: 'media',

  access: {
    read: () => true,
    create: canEditGalleries,
    update: canEditGalleries,
    delete: canEditGalleries,
  },

  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      label: 'Image description',
    },
    {
      name: 'caption',
      type: 'textarea',
      label: 'Photo caption',
      admin: {
        description: 'Write the caption visitors will see beneath the photograph.',
      },
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'parish-events',
      options: [
        { label: 'Mass & Worship', value: 'mass-worship' },
        { label: 'Parish Events', value: 'parish-events' },
        { label: 'Celebrations', value: 'celebrations' },
        { label: 'Community & Service', value: 'community-service' },
      ],
    },
    createFolderField({ relationTo: 'folders' }),
    createTagField({ relationTo: 'tags' }),
  ],

  hooks: {
    afterChange: [revalidateAllPublicContent],
    afterDelete: [revalidateAllPublicContentDelete],
  },

  upload: {
    mimeTypes: ['image/*'],
    modifyResponseHeaders: ({ headers }) => {
      headers.set(
        'Cache-Control',
        'public, max-age=3600, s-maxage=3600',
      )
      return headers
    },
  },
}
