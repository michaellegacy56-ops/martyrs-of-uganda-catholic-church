
import crypto from 'node:crypto'
import { isSuperAdmin } from '@/lib/admin-roles'
import type { Access, CollectionConfig, FieldAccess } from 'payload'

const isAdmin: Access = isSuperAdmin

const isAdminField: FieldAccess = ({ req }) =>
  req.user?.collection === 'admins' &&
  (req.user as { role?: string }).role === 'super_admin'

const canSubmitDonation: Access = ({ data }) => {
  if (!data) return false

  const donorName = String(data.donorName || '').trim()
  const email = String(data.email || '').trim()
  const amount = Number(data.amount)

  return (
    donorName.length >= 2 &&
    donorName.length <= 100 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    Number.isFinite(amount) &&
    amount >= 1 &&
    amount <= 100000 &&
    ['one-time', 'monthly'].includes(String(data.frequency)) &&
    ['bank-transfer', 'parish-office'].includes(
      String(data.paymentMethod),
    )
  )
}

export const DonationTransactions: CollectionConfig = {
  slug: 'donation-transactions',

  admin: {
    useAsTitle: 'transactionReference',
    group: 'Donations',
    defaultColumns: [
      'transactionReference',
      'donorName',
      'amount',
      'frequency',
      'status',
      'createdAt',
    ],
    description: 'Private donation intents and their fulfillment status.',
  },

  access: {
    create: canSubmitDonation,
    read: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },

  versions: true,

  hooks: {
    beforeChange: [
      ({ data, operation }) => {
        if (operation === 'create') {
          data.transactionReference = `MOU-${crypto
            .randomUUID()
            .slice(0, 8)
            .toUpperCase()}`

          data.status = 'pending'
          data.currency = 'GHS'
        }

        return data
      },
    ],
  },

  fields: [
    {
      name: 'transactionReference',
      type: 'text',
      index: true,
      access: {
        create: () => false,
        update: () => false,
      },
    },
    {
      name: 'donorName',
      type: 'text',
      required: true,
      maxLength: 100,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'amount',
      type: 'number',
      required: true,
      min: 1,
      max: 100000,
    },
    {
      name: 'currency',
      type: 'select',
      options: ['GHS'],
      access: {
        create: () => false,
        update: () => false,
      },
    },
    {
      name: 'frequency',
      type: 'select',
      required: true,
      options: [
        { label: 'One time', value: 'one-time' },
        { label: 'Monthly pledge', value: 'monthly' },
      ],
    },
    {
      name: 'paymentMethod',
      type: 'select',
      required: true,
      options: [
        {
          label: 'Bank transfer instructions',
          value: 'bank-transfer',
        },
        {
          label: 'Complete at parish office',
          value: 'parish-office',
        },
      ],
    },
    {
      name: 'note',
      type: 'textarea',
      maxLength: 500,
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Received', value: 'received' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
      admin: {
        position: 'sidebar',
      },
      access: {
        create: () => false,
        update: isAdminField,
      },
    },
  ],
}
