import type { CollectionConfig } from 'payload'
import { revalidateEditorial, revalidateEditorialDelete } from '@/hooks/revalidateParish'
import { isSuperAdmin } from '@/lib/admin-roles'

export const ParishPages: CollectionConfig = {
  slug: 'parish-pages',
  labels: { singular: 'Parish Page', plural: 'Parish Pages' },
  admin: {
    useAsTitle: 'title',
    group: 'Parish Content',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
  },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
    create: isSuperAdmin,
    update: isSuperAdmin,
    delete: isSuperAdmin,
  },
  versions: { drafts: true },
  hooks: {
    afterChange: [revalidateEditorial('parish-pages', 'parish-page')],
    afterDelete: [revalidateEditorialDelete('parish-pages', 'parish-page')],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'slug', useAsSlug: 'title' },
    { name: 'eyebrow', type: 'text', required: true },
    { name: 'accent', type: 'text' },
    { name: 'introduction', type: 'textarea', required: true },
    { name: 'body', type: 'textarea' },
    {
      name: 'featureImage',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
    },
  ],
}
