
import Link from 'next/link'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Arrow } from '@/components/parish/Icons'
import { MediaImage } from '@/components/parish/MediaImage'
import { PageHero } from '@/components/parish/PageHero'
import { Reveal } from '@/components/parish/Reveal'
import { getEvents, getParishPage } from '@/lib/parish-data'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

const fallbackDescription =
  "Discover upcoming Catholic parish events, celebrations, gatherings and community activities at Martyrs' of Uganda Catholic Church in Mamprobi, Accra, Ghana."

export async function generateMetadata(): Promise<Metadata> {
  const page = await getParishPage('events')

  const pageTitle = page?.title
    ? `${page.title}${page.accent ? ` ${page.accent}` : ''}`
    : 'Parish Events & Celebrations'

  const description = (
    page?.introduction || fallbackDescription
  )
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160)

  return {
    title: pageTitle,
    description,

    alternates: {
      canonical: '/events',
    },

    keywords: [
      'Catholic parish events Accra',
      'Catholic events Mamprobi',
      'Church celebrations Ghana',
      'Catholic community activities Accra',
      'Upcoming Catholic events',
      'Parish gatherings Mamprobi',
      'Catholic Church calendar Ghana',
      "Martyrs' of Uganda Catholic Church",
    ],

    openGraph: {
      type: 'website',
      locale: 'en_GH',
      url: `${siteUrl}/events`,
      siteName: parishName,
      title: `${pageTitle} | ${parishName}`,
      description,
    },

    twitter: {
      card: 'summary',
      title: `${pageTitle} | ${parishName}`,
      description,
    },
  }
}

function EventCard({
  event,
  featured = false,
}: {
  event: Awaited<ReturnType<typeof getEvents>>[number]
  featured?: boolean
}) {
  const date = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(event.startDate))

  return (
    <Link
      href={`/events/${event.slug}`}
      className="event-preview group block"
    >
      <article
        className={`relative overflow-hidden rounded-2xl bg-[#312b25] text-white ${
          featured ? 'min-h-[340px] md:min-h-[390px]' : 'min-h-[280px] md:min-h-[320px]'
        }`}
      >
        <MediaImage
          media={event.previewImage}
          alt={`${event.title} preview`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10 transition duration-500 group-hover:from-black/95" />

        <div className="absolute inset-0 flex flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <span className="rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-[#241f1b]">
              {event.temporalStatus}
            </span>

            <span className="rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[9px] uppercase tracking-wider backdrop-blur">
              {event.category}
            </span>
          </div>

          <div className="mt-auto">
            <p className="text-[11px] uppercase tracking-wider text-white/65">
              {date} · {event.location}
            </p>

            <h3
              className={`mt-2 font-serif leading-tight ${
                featured ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
              }`}
            >
              {event.title}
            </h3>

            <p className="mt-3 max-w-lg text-xs leading-6 text-white/70 sm:text-sm">
              {event.summary}
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider">
              Explore event
              <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}

function EmptyState({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-current/10 bg-current/[.025] px-6 py-10 text-center">
      <p className="font-serif text-2xl">{children}</p>
    </div>
  )
}

export default async function EventsPage() {
  const [page, events] = await Promise.all([
    getParishPage('events'),
    getEvents(),
  ])

  const present = events.filter(
    (event) => event.temporalStatus === 'present',
  )

  const future = events.filter(
    (event) => event.temporalStatus === 'future',
  )

  const past = events
    .filter((event) => event.temporalStatus === 'past')
    .reverse()

  const featuredEvent = present[0]
  const remainingPresent = present.slice(1)

  return (
    <>
      <Reveal>
        <PageHero
          eyebrow={page?.eyebrow || 'Parish life'}
          title={page?.title || 'Gather. Grow.'}
          accent={page?.accent || 'Celebrate.'}
          intro={
            page?.introduction ||
            'Come deepen your faith, meet a friend, or offer your hands in service.'
          }
        />
      </Reveal>

      {/* HAPPENING NOW */}
      <section className="section-shell py-14 sm:py-18">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Happening now</p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
                Life in our parish.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-current/60">
                Share in the celebrations, gatherings and moments that bring
                our parish family together.
              </p>
            </div>

            <span className="text-[10px] uppercase tracking-wider text-current/45">
              {present.length} live {present.length === 1 ? 'event' : 'events'}
            </span>
          </div>
        </Reveal>

        {present.length ? (
          <div className="space-y-5">
            {featuredEvent && (
              <Reveal>
                <EventCard event={featuredEvent} featured />
              </Reveal>
            )}

            {remainingPresent.length > 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                {remainingPresent.map((event, index) => (
                  <Reveal key={event.id} delay={index * 140}>
                    <EventCard event={event} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        ) : (
          <Reveal>
            <EmptyState>
              A moment between celebrations.
            </EmptyState>
          </Reveal>
        )}
      </section>

      {/* UPCOMING EVENTS */}
      <section className="bg-[#221e1a] py-14 text-[#f5f0e8] dark:bg-[#ebe3d7] dark:text-[#201d19] sm:py-20">
        <div className="section-shell">
          <Reveal>
            <div className="mb-8">
              <p className="eyebrow text-[#d69e7b]">Future events</p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
                Make room for
                <span className="block italic text-[#d69e7b]">
                  what is coming.
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-current/60">
                Plan ahead and join us for upcoming parish celebrations,
                activities and opportunities to grow together.
              </p>
            </div>
          </Reveal>

          {future.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {future.map((event, index) => (
                <Reveal key={event.id} delay={index * 120}>
                  <EventCard event={event} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <EmptyState>
                Upcoming events will be published here.
              </EmptyState>
            </Reveal>
          )}
        </div>
      </section>

      {/* PAST EVENTS */}
      <section className="section-shell py-14 sm:py-20">
        <Reveal>
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow">Past events gallery</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">
              Memories that
              <span className="block italic text-[#8b2635]">
                bring us together.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-6 text-current/60">
              Revisit the special moments in our parish life. Select an event
              to explore its photographs and videos.
            </p>
          </div>
        </Reveal>

        {past.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((event, index) => (
              <Reveal key={event.id} delay={index * 120}>
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <EmptyState>
              Past event galleries will appear here.
            </EmptyState>
          </Reveal>
        )}
      </section>
    </>
  )
}
