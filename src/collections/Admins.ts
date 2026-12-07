import type { CollectionConfig } from 'payload'
import {
  isSuperAdmin,
  isSuperAdminField,
} from '@/lib/admin-roles'

export const Admins: CollectionConfig = {
  slug: 'admins',
  auth: true,
  admin: {
    useAsTitle: 'email',
    group: 'Administration',
    defaultColumns: ['email', 'displayName', 'role', 'superAdminOffice', 'updatedAt'],
    description: 'Individual parish staff accounts. The Parish Priest and Website Owner are the two designated Super Admins.',
  },
  access: { create: isSuperAdmin, read: isSuperAdmin, update: isSuperAdmin, delete: isSuperAdmin },
  fields: [
    { name: 'displayName', type: 'text', label: 'Full name', required: true },
    {
      name: 'role', type: 'select', required: true,
      options: [
        { label: 'Super Admin — full website access', value: 'super_admin' },
        { label: 'Events Editor — events, locations and event links', value: 'event_editor' },
        { label: 'Gallery Editor — photos, videos and captions', value: 'gallery_editor' },
      ],
      access: { update: isSuperAdminField },
    },
    {
      name: 'superAdminOffice', type: 'select', label: 'Super Admin designation', unique: true,
      options: [
        { label: 'Parish Priest', value: 'parish_priest' },
        { label: 'Website Owner', value: 'website_owner' },
      ],
      admin: {
        condition: (data) => data?.role === 'super_admin',
        description: 'Assign one Super Admin account to the Parish Priest and the other to the Website Owner.',
      },
      access: { update: isSuperAdminField },
    },
  ],
  hooks: {
    beforeValidate: [async ({ data, req, originalDoc }) => {
      if (!data) return data
      if (data.role !== 'super_admin') {
        data.superAdminOffice = undefined
        return data
      }
      const office = String(data.superAdminOffice || '')
      if (!['parish_priest', 'website_owner'].includes(office)) {
        throw new Error('A Super Admin account must be designated as either Parish Priest or Website Owner.')
      }
      const existing = await req.payload.find({
        collection: 'admins',
        where: { superAdminOffice: { equals: office } },
        limit: 1,
        overrideAccess: true,
      })
      if (existing.docs.some((account) => account.id !== originalDoc?.id)) {
        throw new Error(`A ${office === 'parish_priest' ? 'Parish Priest' : 'Website Owner'} Super Admin account already exists.`)
      }
      return data
    }],
  },
  versions: false,
}
