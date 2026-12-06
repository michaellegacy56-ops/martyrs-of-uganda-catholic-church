'use server'

import { getPayloadClient } from '@/lib/payload'

export type DonationState = {
  success: boolean
  message: string
  reference?: string
  errors?: Record<string, string>
}

export async function submitDonation(_previous: DonationState, formData: FormData): Promise<DonationState> {
  const donorName = String(formData.get('donorName') || '').trim()
  const email = String(formData.get('email') || '').trim().toLowerCase()
  const amount = Number(formData.get('amount'))
  const frequency = String(formData.get('frequency'))
  const paymentMethod = String(formData.get('paymentMethod'))
  const note = String(formData.get('note') || '').trim()
  const website = String(formData.get('website') || '')
  const errors: Record<string, string> = {}

  if (website) return { success: true, message: 'Thank you.' }
  if (donorName.length < 2 || donorName.length > 100) errors.donorName = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.'
  if (!Number.isFinite(amount) || amount < 1 || amount > 100000) errors.amount = 'Choose an amount between GH₵1 and GH₵100,000.'
  if (!['one-time', 'monthly'].includes(frequency)) errors.frequency = 'Choose a giving frequency.'
  if (!['bank-transfer', 'parish-office'].includes(paymentMethod)) errors.paymentMethod = 'Choose how to complete your gift.'
  if (note.length > 500) errors.note = 'Keep your note under 500 characters.'
  if (Object.keys(errors).length) return { success: false, message: 'Please review the highlighted fields.', errors }

  try {
    const payload = await getPayloadClient()
    const transaction = await payload.create({
      collection: 'donation-transactions',
      overrideAccess: false,
      data: {
        donorName,
        email,
        amount,
        frequency: frequency as 'one-time' | 'monthly',
        paymentMethod: paymentMethod as 'bank-transfer' | 'parish-office',
        note: note || undefined,
      },
    })

    return {
      success: true,
      message: paymentMethod === 'bank-transfer' ? 'Your donation intention is recorded. Please contact the parish office through its verified channels for payment instructions.' : 'Your donation intention is recorded. Please quote your reference at the parish office.',
      reference: transaction.transactionReference || undefined,
    }
  } catch {
    return { success: false, message: 'We could not record your donation right now. Please contact the parish office.' }
  }
}
