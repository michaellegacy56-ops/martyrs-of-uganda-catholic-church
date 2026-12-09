import { getPayloadClient } from '@/lib/payload'
import { verifyUnsubscribeToken } from '@/lib/unsubscribe'
import { updateEmailPreferences } from './actions'

type Props = {
  searchParams: Promise<{ token?: string; saved?: string }>
}

export default async function EmailPreferencesPage({ searchParams }: Props) {
  const { token = '', saved } = await searchParams

  let verified

  try {
    verified = verifyUnsubscribeToken(token)
  } catch {
    verified = null
  }

  if (!verified) {
    return <main className="container py-16">
      <h1>Invalid preferences link</h1>
      <p>Please use the preferences link from your parish email.</p>
    </main>
  }

  let subscriber

  try {
    const payload = await getPayloadClient()
    subscriber = await payload.findByID({
      collection: 'notification-subscribers',
      id: verified.id,
      overrideAccess: true,
    })

    if (
      !subscriber ||
      subscriber.email.toLowerCase() !== verified.email.toLowerCase()
    ) subscriber = null
  } catch {
    subscriber = null
  }

  if (!subscriber) {
    return <main className="container py-16">
      <h1>Subscriber not found</h1>
      <p>This preferences link is invalid or no longer available.</p>
    </main>
  }

  return (
    <main className="container mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold">Email Preferences</h1>
      <p className="mt-3">
        Choose which parish emails you would like to receive.
      </p>

      <p className="mt-4 text-sm">{subscriber.email}</p>

      {saved === '1' && (
        <p className="mt-4 text-green-600">
          Your email preferences have been saved.
        </p>
      )}

      <form action={updateEmailPreferences} className="mt-8 space-y-6">
        <input type="hidden" name="token" value={token} />

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            name="eventReminders"
            defaultchecked={subscriber.eventReminders ?? true}
          />
          Event reminders
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            name="catholicCalendarReminders"
            defaultChecked={subscriber.eventReminders ?? true}
          />
          Catholic calendar reminders
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            name="parishAnnouncements"
            defaultChecked={subscriber.parishAnnouncements ?? true}
          />
          Parish announcements
        </label>

        <button
          type="submit"
          className="rounded-lg bg-primary px-6 py-3 text-white"
        >
          Save Preferences
        </button>
      </form>
    </main>
  )
}
