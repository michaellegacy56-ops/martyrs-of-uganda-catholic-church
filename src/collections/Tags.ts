import type { CollectionConfig } from 'payload'
import { canEditGalleries } from '@/lib/admin-roles'

export const Tags: CollectionConfig = {
  slug: 'tags',
  admin: {
    useAsTitle: 'name',
  },
  tags: true,
  access: { read: canEditGalleries, create: canEditGalleries, update: canEditGalleries, delete: canEditGalleries },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
  ],
}
