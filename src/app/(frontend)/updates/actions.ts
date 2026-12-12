
'use server'

import { redirect } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'

export async function subscribeToParishUpdates(formData: FormData) {
  const name = String(formData.get('name') || '').trim().slice(0, 120)
  const email = String(formData.get('email') || '').trim().toLowerCase().slice(0, 254)
  const phone = String(formData.get('phone') || '').trim().slice(0, 40)
  const website = String(formData.get('website') || '').trim()

  if (website) redirect('/updates?subscribed=1')

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    formData.get('consent') !== 'on'
  ) {
    redirect('/updates?error=details')
  }

  const preferences = {
    emailEnabled: true,
    pushEnabled: false,
    eventReminders: formData.get('eventReminders') === 'on',
    catholicCalendarReminders:
      formData.get('catholicCalendarReminders') === 'on',
    parishAnnouncements: formData.get('parishAnnouncements') === 'on',
  }

  try {
    const payload = await getPayloadClient()

    const existing = await payload.find({
      collection: 'notification-subscribers',
      where: { email: { equals: email } },
      limit: 1,
      overrideAccess: true,
    })

    if (existing.docs.length) {
      const subscriber = existing.docs[0]

      if (subscriber.unsubscribedAt || !subscriber.emailEnabled) {
        await payload.update({
          collection: 'notification-subscribers',
          id: subscriber.id,
          overrideAccess: true,
          data: {
            name,
            phone,
            ...preferences,
            unsubscribedAt: null,
            consentAt: new Date().toISOString(),
          },
        })

        redirect('/updates?subscribed=1')
      }

      redirect('/updates?subscribed=already')
    }

    await payload.create({
      collection: 'notification-subscribers',
      overrideAccess: true,
      data: {
        name,
        email,
        phone,
        ...preferences,
        consentAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    if (error && typeof error === 'object' && 'digest' in error) {
      throw error
    }

    redirect('/updates?error=server')
  }

  redirect('/updates?subscribed=1')
}
