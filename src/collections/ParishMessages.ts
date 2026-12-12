
import type { CollectionConfig } from 'payload'
import {
  isSuperAdmin,
  isSuperAdminField,
} from '@/lib/admin-roles'

export const ParishMessages: CollectionConfig = {
  slug: 'parish-messages',

  admin: {
    useAsTitle: 'subject',
    group: 'Communication',
    defaultColumns: [
      'subject',
      'senderName',
      'senderEmail',
      'status',
      'createdAt',
    ],
  },

  access: {
    // Visitors can submit messages.
    // Only Super Admins can access and manage the inbox.
    create: () => true,
    read: isSuperAdmin,
    update: isSuperAdmin,
    delete: isSuperAdmin,
  },

  fields: [
    {
      name: 'senderName',
      type: 'text',
      required: true,
    },
    {
      name: 'senderEmail',
      type: 'email',
      required: true,
    },
    {
      name: 'senderPhone',
      type: 'text',
    },
    {
      name: 'subject',
      type: 'text',
      required: true,
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'unread',
      access: {
        update: isSuperAdminField,
      },
      options: [
        { label: 'Unread', value: 'unread' },
        { label: 'Read', value: 'read' },
        { label: 'Replied', value: 'replied' },
        { label: 'Archived', value: 'archived' },
      ],
    },
    {
      name: 'internalNotes',
      type: 'textarea',
      access: {
        read: isSuperAdminField,
        update: isSuperAdminField,
      },
    },
  ],

  timestamps: true,
}
