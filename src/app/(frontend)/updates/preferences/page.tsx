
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
    return (
      <main className="section-shell py-16 sm:py-24">
        <div className="mx-auto max-w-lg rounded-3xl border border-current/10 bg-current/[.03] p-7 sm:p-9">
          <p className="eyebrow">Parish communications</p>
          <h1 className="mt-3 font-serif text-3xl font-bold">
            Invalid preferences link
          </h1>
          <p className="mt-4 text-sm leading-6 text-current/65">
            Please use the email preferences link provided in your parish email.
          </p>
        </div>
      </main>
    )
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
    ) {
      subscriber = null
    }
  } catch {
    subscriber = null
  }

  if (!subscriber) {
    return (
      <main className="section-shell py-16 sm:py-24">
        <div className="mx-auto max-w-lg rounded-3xl border border-current/10 bg-current/[.03] p-7 sm:p-9">
          <p className="eyebrow">Parish communications</p>
          <h1 className="mt-3 font-serif text-3xl font-bold">
            Subscriber not found
          </h1>
          <p className="mt-4 text-sm leading-6 text-current/65">
            This preferences link is invalid or is no longer available.
          </p>
        </div>
      </main>
    )
  }

  const preferences = [
    {
      name: 'eventReminders',
      title: 'Event reminders',
      description: 'Receive updates about upcoming parish events and activities.',
      checked: subscriber.eventReminders ?? true,
    },
    {
      name: 'catholicCalendarReminders',
      title: 'Catholic calendar reminders',
      description: 'Stay informed about feast days and important Catholic dates.',
      checked: subscriber.catholicCalendarReminders ?? true,
    },
    {
      name: 'parishAnnouncements',
      title: 'Parish announcements',
      description: 'Receive important news and announcements from the parish.',
      checked: subscriber.parishAnnouncements ?? true,
    },
  ]

  return (
    <main className="section-shell py-16 sm:py-24">
      <div className="mx-auto max-w-lg">
        <div className="rounded-3xl border border-current/10 bg-current/[.03] p-7 shadow-sm sm:p-9">
          <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#8b2635]/10 text-2xl text-[#8b2635]">
            ✉
          </div>

          <p className="eyebrow">Martyrs' of Uganda Catholic Church</p>

          <h1 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
            Email Preferences
          </h1>

          <p className="mt-4 text-sm leading-6 text-current/65">
            Choose the parish updates you would like to receive. You can change
            these preferences whenever you wish.
          </p>

          <div className="mt-6 rounded-xl border border-current/10 bg-current/[.03] px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-current/50">
              Subscribed email
            </p>
            <p className="mt-1 break-all text-sm font-medium">
              {subscriber.email}
            </p>
          </div>

          {saved === '1' && (
            <div className="mt-6 rounded-xl border border-green-600/20 bg-green-600/10 px-4 py-3 text-sm text-green-700">
              Your email preferences have been saved successfully.
            </div>
          )}

          <form action={updateEmailPreferences} className="mt-8">
            <input type="hidden" name="token" value={token} />

            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-current/55">
              Your notification choices
            </h2>

            <div className="space-y-3">
              {preferences.map((preference) => (
                <label
                  key={preference.name}
                  className="flex cursor-pointer items-start gap-4 rounded-2xl border border-current/10 bg-white/50 p-4 transition hover:border-[#8b2635]/40 hover:bg-[#8b2635]/[.04]"
                >
                  <input
                    type="checkbox"
                    name={preference.name}
                    defaultChecked={preference.checked}
                    className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#8b2635]"
                  />

                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">
                      {preference.title}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-current/60">
                      {preference.description}
                    </span>
                  </span>
                </label>
              ))}
            </div>

      
            <button
              type="submit"
              className="mt-8 w-full rounded-full bg-[#8b2635] px-6 py-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#721d2a] focus:outline-none focus:ring-2 focus:ring-[#8b2635] focus:ring-offset-2"
            >
              Save My Preferences
            </button>
          </form>

          <p className="mt-6 text-center text-xs leading-5 text-current/50">
            Thank you for staying connected with our parish community.
          </p>
        </div>
      </div>
    </main>
  )
}
