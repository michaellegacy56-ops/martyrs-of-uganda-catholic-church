import type { CollectionConfig } from 'payload'
import { canEditEvents, isSuperAdmin } from '@/lib/admin-roles'

export const ParishNotifications: CollectionConfig = {
  slug: 'parish-notifications',
  admin: { useAsTitle: 'title', group: 'Communication', defaultColumns: ['title', 'category', 'publishAt', 'status'] },
  access: {
    read: ({ req }) => req.user ? true : { status: { equals: 'published' } },
    create: canEditEvents,
    update: canEditEvents,
    delete: isSuperAdmin,
  },
  versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'body', type: 'textarea', required: true },
    { name: 'category', type: 'select', required: true, options: [{ label: 'Parish event', value: 'event' }, { label: 'Catholic calendar', value: 'catholic_calendar' }, { label: 'Mass and liturgy', value: 'liturgy' }, { label: 'Parish announcement', value: 'announcement' }, { label: 'Pastoral notice', value: 'pastoral' }] },
    { name: 'relatedEvent', type: 'relationship', relationTo: 'events' },
    { name: 'relatedCalendarEntry', type: 'relationship', relationTo: 'catholic-calendar' },
    { name: 'publishAt', type: 'date', required: true, index: true },
    { name: 'sendAt', type: 'date', admin: { description: 'Scheduled publication and email delivery time. Requires CRON_SECRET and Resend configuration.' } },
    { name: 'emailSentAt', type: 'date', admin: { readOnly: true, description: 'Set automatically after email delivery succeeds.' } },
    { name: 'automationKey', type: 'text', unique: true, index: true, admin: { hidden: true, description: 'Internal key preventing duplicate automatic reminders.' } },
    { name: 'channels', type: 'select', hasMany: true, options: [{ label: 'Website inbox', value: 'inbox' }, { label: 'Email', value: 'email' }, { label: 'Web push', value: 'push' }], defaultValue: ['inbox'] },
    { name: 'status', type: 'select', defaultValue: 'draft', options: [{ label: 'Draft', value: 'draft' }, { label: 'Scheduled', value: 'scheduled' }, { label: 'Published', value: 'published' }, { label: 'Sent', value: 'sent' }] },
    { name: 'audience', type: 'select', defaultValue: 'everyone', options: [{ label: 'Everyone', value: 'everyone' }, { label: 'Subscribers', value: 'subscribers' }] },
  ],
}
