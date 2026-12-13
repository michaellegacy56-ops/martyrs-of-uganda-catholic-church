
import type { Metadata } from 'next'
import { PageHero } from '@/components/parish/PageHero'
import { Reveal } from '@/components/parish/Reveal'
import { getPayloadClient } from '@/lib/payload'
import { subscribeToParishUpdates } from './actions'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

const description =
  "Read parish announcements, Catholic calendar notices and event updates from Martyrs' of Uganda Catholic Church in Mamprobi, Accra, Ghana. Subscribe to stay connected with parish life."

export const metadata: Metadata = {
  title: 'Parish News, Announcements & Updates',
  description,

  alternates: {
    canonical: '/updates',
  },

  keywords: [
    'Catholic parish announcements Accra',
    'Church updates Mamprobi',
    'Catholic events Ghana',
    'Parish news Accra',
    'Catholic calendar notices',
    'Catholic feast day announcements',
    'Church activities Mamprobi',
    'Parish newsletter Ghana',
    'Catholic community updates',
    "Martyrs' of Uganda Catholic Church",
  ],

  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: `${siteUrl}/updates`,
    siteName: parishName,
    title: `Parish News, Announcements & Updates | ${parishName}`,
    description,
  },

  twitter: {
    card: 'summary',
    title: `Parish News & Updates | ${parishName}`,
    description,
  },
}

type SearchParams = Promise<{ subscribed?: string; error?: string }>

function formatCategory(category: unknown) {
  return String(category || 'parish announcement')
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-GH', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))
}

export default async function UpdatesPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const params = await searchParams
  const payload = await getPayloadClient()
  const now = new Date().toISOString()

  const notices = await payload.find({
    collection: 'parish-notifications',
    overrideAccess: false,
    where: {
      and: [
        { status: { equals: 'published' } },
        { publishAt: { less_than_equal: now } },
      ],
    },
    sort: '-publishAt',
    limit: 50,
    depth: 1,
  })

  const latestNotice = notices.docs[0]
  const remainingNotices = notices.docs.slice(1)

  return (
    <>
      <Reveal>
        <PageHero
          eyebrow="Stay connected"
          title="Parish news."
          accent="Never miss a moment."
          intro="Find parish announcements, Catholic calendar notices and updates about celebrations and activities at Martyrs' of Uganda Catholic Church."
        />
      </Reveal>

      {/* Latest announcements */}
      <section className="section-shell py-14 sm:py-20">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow">Stay informed</p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
                From our parish.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-current/55">
                Important messages, announcements and moments from our
                parish community.
              </p>
            </div>

            <span className="text-xs uppercase tracking-wider text-current/45">
              {notices.docs.length} published{' '}
              {notices.docs.length === 1 ? 'notice' : 'notices'}
            </span>
          </div>
        </Reveal>

        {latestNotice ? (
          <div className="space-y-6">
            <Reveal>
              <article className="rounded-3xl bg-[#e3d6c4] p-7 text-[#241f1b] sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-[#8b2635] px-4 py-2 text-[9px] font-semibold uppercase tracking-wider text-white">
                    Latest announcement
                  </span>
                  <span className="text-xs opacity-60">
                    {formatDate(latestNotice.publishAt)}
                  </span>
                </div>

                <p className="mt-7 text-[10px] font-semibold uppercase tracking-[.16em] text-[#8b2635]">
                  {formatCategory(latestNotice.category)}
                </p>

                <h3 className="mt-3 max-w-3xl font-serif text-3xl leading-tight sm:text-5xl">
                  {latestNotice.title}
                </h3>

                <p className="mt-5 max-w-3xl whitespace-pre-line text-sm leading-8 opacity-75">
                  {latestNotice.body}
                </p>
              </article>
            </Reveal>

            {remainingNotices.length > 0 && (
              <div className="grid gap-5 md:grid-cols-2">
                {remainingNotices.map((notice, index) => (
                  <Reveal key={notice.id} delay={(index % 4) * 120}>
                    <article className="h-full rounded-2xl border border-current/10 bg-current/[.025] p-6 transition hover:border-current/25 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8b2635] dark:text-[#e9bd93]">
                          {formatCategory(notice.category)}
                        </span>

                        <time className="text-xs text-current/45">
                          {formatDate(notice.publishAt)}
                        </time>
                      </div>

                      <h3 className="mt-5 font-serif text-2xl leading-tight sm:text-3xl">
                        {notice.title}
                      </h3>

                      <p className="mt-4 whitespace-pre-line text-sm leading-7 text-current/60">
                        {notice.body}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        ) : (
          <Reveal>
            <div className="rounded-3xl border border-current/10 bg-current/[.025] px-6 py-14 text-center">
              <p className="eyebrow">No new announcements</p>
              <h3 className="mt-4 font-serif text-3xl">
                A quiet moment in our parish.
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-current/55">
                There are no published notices at the moment.
                Subscribe below to keep up with future parish updates.
              </p>
            </div>
          </Reveal>
        )}
      </section>

      {/* Subscription */}
      <section className="bg-[#221e1a] py-16 text-[#f5f0e8] dark:bg-[#ebe3d7] dark:text-[#201d19] sm:py-24">
        <div className="section-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div>
              <p className="eyebrow text-[#d69e7b]">
                Parish notifications
              </p>

              <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
                Stay in the loop.
                <span className="mt-2 block italic text-[#d69e7b]">
                  Stay connected.
                </span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-current/65">
                Receive the announcements that matter to you.
                Choose your preferred updates and stay connected
                with the life of our parish.
              </p>

              <div className="mt-8 space-y-4 border-t border-current/15 pt-7 text-sm text-current/65">
                <p>01. Parish events and activities</p>
                <p>02. Catholic calendar feasts and solemnities</p>
                <p>03. Parish announcements and pastoral notices</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="rounded-3xl bg-[#e3d6c4] p-6 text-[#241f1b] sm:p-9">
              <h3 className="font-serif text-3xl">
                Subscribe to parish updates.
              </h3>

              <p className="mt-3 text-sm leading-6 opacity-65">
                Enter your details and select the information
                you would like to receive.
              </p>

              {params.subscribed && (
                <p
                  role="status"
                  className="mt-5 rounded-xl bg-white/70 p-4 text-sm"
                >
                  {params.subscribed === 'already'
                    ? 'This email address is already subscribed.'
                    : 'Thank you. Your subscription has been saved.'}
                </p>
              )}

              {params.error && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl bg-white/70 p-4 text-sm"
                >
                  Please enter a valid email address and agree
                  to receive parish updates.
                </p>
              )}

              <form action={subscribeToParishUpdates} className="mt-7 space-y-5">
                <label className="block text-xs font-semibold">
                  Your name
                  <input
                    name="name"
                    maxLength={120}
                    autoComplete="name"
                    className="mt-2 w-full rounded-xl border border-[#241f1b]/20 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[#8b2635]"
                    placeholder="Full name"
                  />
                </label>

                <label className="block text-xs font-semibold">
                  Email address
                  <input
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    className="mt-2 w-full rounded-xl border border-[#241f1b]/20 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[#8b2635]"
                    placeholder="you@example.com"
                  />
                </label>

                <label className="block text-xs font-semibold">
                  Phone (optional)
                  <input
                    name="phone"
                    type="tel"
                    maxLength={40}
                    autoComplete="tel"
                    className="mt-2 w-full rounded-xl border border-[#241f1b]/20 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[#8b2635]"
                    placeholder="Phone number"
                  />
                </label>

                <div className="space-y-4 border-y border-[#241f1b]/15 py-5 text-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider">
                    Choose your updates
                  </p>

                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="eventReminders"
                      defaultChecked
                      className="mt-1 accent-[#8b2635]"
                    />
                    <span>Upcoming parish events and activities</span>
                  </label>

                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="catholicCalendarReminders"
                      defaultChecked
                      className="mt-1 accent-[#8b2635]"
                    />
                    <span>Catholic calendar feasts and solemnities</span>
                  </label>

                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="parishAnnouncements"
                      defaultChecked
                      className="mt-1 accent-[#8b2635]"
                    />
                    <span>Parish announcements and pastoral notices</span>
                  </label>
                </div>

                <label className="flex items-start gap-3 text-xs leading-5">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    className="mt-1 accent-[#8b2635]"
                  />
                  <span>
                    I agree to receive the parish updates I selected.
                    I understand I can contact the parish to request
                    that my subscription be removed.
                  </span>
                </label>

                <div aria-hidden="true" className="hidden">
                  <label>
                    Website
                    <input
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#8b2635] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#721d2a]"
                >
                  Subscribe to parish updates
                </button>
              </form>

              <p className="mt-5 text-[11px] leading-5 opacity-55">
                Your details are stored in the parish website database
                and used for the update preferences you select.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
