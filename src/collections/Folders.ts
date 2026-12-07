import type { CollectionConfig } from 'payload'
import { canEditGalleries } from '@/lib/admin-roles'

export const Folders: CollectionConfig = {
  slug: 'folders',
  admin: {
    useAsTitle: 'name',
  },
  folders: true,
  access: { read: canEditGalleries, create: canEditGalleries, update: canEditGalleries, delete: canEditGalleries },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
  ],
}
