import type { CollectionConfig } from 'payload'
import { revalidateEditorial, revalidateEditorialDelete } from '@/hooks/revalidateParish'
import { canEditEvents, isSuperAdmin } from '@/lib/admin-roles'
import { canEditEvents, isSuperAdmin } from '@/lib/admin-roles'

export const CatholicCalendar: CollectionConfig = {
  slug: 'catholic-calendar',
  admin: {
    useAsTitle: 'title',
    group: 'Parish Content',
    defaultColumns: ['title', 'date', 'liturgicalColor', '_status'],
  },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
    create: canEditEvents,
    update: canEditEvents,
    delete: isSuperAdmin,
  },
  versions: { drafts: true },
  hooks: {
    afterChange: [revalidateEditorial('calendar')],
    afterDelete: [revalidateEditorialDelete('calendar')],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'date', type: 'date', required: true, index: true, admin: { position: 'sidebar' } },
    {
      name: 'liturgicalColor',
      type: 'select',
      required: true,
      options: ['green', 'purple', 'rose', 'white', 'red'],
      admin: { position: 'sidebar' },
    },
    { name: 'description', type: 'textarea' },
    { name: 'observanceType', type: 'select', defaultValue: 'feast', options: [{ label: 'Solemnity', value: 'solemnity' }, { label: 'Feast', value: 'feast' }, { label: 'Memorial', value: 'memorial' }, { label: 'Optional memorial', value: 'optional_memorial' }, { label: 'Liturgical season', value: 'season' }, { label: 'Other observance', value: 'other' }] },
    { name: 'reminderEnabled', type: 'checkbox', defaultValue: true, label: 'Offer calendar reminders' },
    { name: 'reminderLeadDays', type: 'select', defaultValue: '1', label: 'Reminder lead time', options: [{ label: 'On the day', value: '0' }, { label: '1 day before', value: '1' }, { label: '3 days before', value: '3' }, { label: '7 days before', value: '7' }] },
  ],
}
