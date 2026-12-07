import type { CollectionConfig } from 'payload'
import { revalidateEditorial, revalidateEditorialDelete } from '@/hooks/revalidateParish'
import { isSuperAdmin } from '@/lib/admin-roles'

export const Liturgies: CollectionConfig = {
  slug: 'liturgies',
  orderable: true,
  admin: {
    useAsTitle: 'name',
    group: 'Parish Content',
    defaultColumns: ['name', '_status', 'updatedAt'],
  },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
    create: isSuperAdmin,
    update: isSuperAdmin,
    delete: isSuperAdmin,
  },
  versions: { drafts: true },
  hooks: {
    afterChange: [revalidateEditorial('liturgies')],
    afterDelete: [revalidateEditorialDelete('liturgies')],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'description', type: 'textarea', required: true },
    {
      name: 'times',
      type: 'array',
      minRows: 1,
      fields: [{ name: 'label', type: 'text', required: true }],
    },
  ],
}
