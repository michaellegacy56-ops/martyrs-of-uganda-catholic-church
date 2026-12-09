'use server'

import { redirect } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { verifyUnsubscribeToken } from '@/lib/unsubscribe'

export async function updateEmailPreferences(formData: FormData) {
  const token = String(formData.get('token') || '')

  let subscriberToken

  try {
    subscriberToken = verifyUnsubscribeToken(token)
  } catch {
    redirect('/updates?error=preferences')
  }

  if (!subscriberToken) {
    redirect('/updates?error=preferences')
  }

  const payload = await getPayloadClient()

  try {
    const subscriber = await payload.findByID({
      collection: 'notification-subscribers',
      id: subscriberToken.id,
      overrideAccess: true,
    })

    if (
      !subscriber ||
      subscriber.email.toLowerCase() !== subscriberToken.email.toLowerCase()
    ) {
      redirect('/updates?error=preferences')
    }

    await payload.update({
      collection: 'notification-subscribers',
      id: subscriber.id,
      overrideAccess: true,
      data: {
        eventReminders: formData.get('eventReminders') === 'on',
        catholicCalendarReminders:
          formData.get('catholicCalendarReminders') === 'on',
        parishAnnouncements: formData.get('parishAnnouncements') === 'on',
      },
    })
  } catch {
    redirect('/updates?error=preferences')
  }

  redirect(
    `/updates/preferences?token=${encodeURIComponent(token)}&saved=1`,
  )
}
