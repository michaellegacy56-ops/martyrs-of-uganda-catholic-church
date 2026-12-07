import type { CollectionConfig } from 'payload'
import { isSuperAdmin } from '@/lib/admin-roles'

export const NotificationSubscribers: CollectionConfig = {
  slug: 'notification-subscribers',
  admin: { useAsTitle: 'email', group: 'Communication', defaultColumns: ['email', 'name', 'emailEnabled', 'pushEnabled', 'updatedAt'] },
  access: {
    create: () => true,
    read: isSuperAdmin,
    update: isSuperAdmin,
    delete: isSuperAdmin,
  },
  fields: [
    { name: 'name', type: 'text' },
    { name: 'email', type: 'email', required: true, unique: true },
    { name: 'phone', type: 'text' },
    { name: 'emailEnabled', type: 'checkbox', defaultValue: true },
    { name: 'pushEnabled', type: 'checkbox', defaultValue: false },
    { name: 'eventReminders', type: 'checkbox', defaultValue: true },
    { name: 'catholicCalendarReminders', type: 'checkbox', defaultValue: true },
    { name: 'parishAnnouncements', type: 'checkbox', defaultValue: true },
    { name: 'consentAt', type: 'date', required: true },
    { name: 'unsubscribedAt', type: 'date' },
  ],
}
