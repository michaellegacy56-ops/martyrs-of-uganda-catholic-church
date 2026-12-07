import type { CollectionConfig } from 'payload'
import { createFolderField, createTagField } from 'payload'
import { canEditGalleries } from '@/lib/admin-roles'
import { revalidateAllPublicContent, revalidateAllPublicContentDelete } from '@/hooks/revalidateParish'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
    create: canEditGalleries,
    update: canEditGalleries,
    delete: canEditGalleries,
  },
  fields: [
    { name: 'alt', type: 'text', required: true },
    createFolderField({ relationTo: 'folders' }),
    createTagField({ relationTo: 'tags' }),
  ],
  hooks: {
    afterChange: [revalidateAllPublicContent],
    afterDelete: [revalidateAllPublicContentDelete],
  },
  upload: {
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=3600, s-maxage=3600')
      return headers
    },
  },
}
