
import Link from 'next/link'
import { Arrow } from '@/components/parish/Icons'
import { MediaImage } from '@/components/parish/MediaImage'
import { PageHero } from '@/components/parish/PageHero'
import { getEvents, getParishPage } from '@/lib/parish-data'

function EventCard({
  event,
  featured = false,
}: {
  event: Awaited<ReturnType<typeof getEvents>>[number]
  featured?: boolean
}) {
  const date = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(event.startDate))

  return (
    <Link
      href={`/events/${event.slug}`}
      className={`event-preview group block ${
        featured ? 'md:col-span-2' : ''
      }`}
    >
      <article
        className={`relative overflow-hidden rounded-[1.8rem] bg-[#312b25] text-white ${
          featured ? 'min-h-[520px]' : 'min-h-[440px]'
        }`}
      >
        <MediaImage media={event.previewImage} alt={`${event.title} preview`} />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/20 transition duration-500 group-hover:from-black/95" />

        <div className="absolute inset-0 flex flex-col p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <span className="rounded-full bg-white/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[.14em] text-[#241f1b]">
              {event.temporalStatus}
            </span>

            <span className="rounded-full border border-white/30 bg-black/20 px-3 py-2 text-[10px] uppercase tracking-[.14em] backdrop-blur">
              {event.category}
            </span>
          </div>

          <div className="mt-auto">
            <p className="text-xs uppercase tracking-[.13em] text-white/70">
              {date} · {event.location}
            </p>

            <h3
              className={`mt-3 font-serif leading-[1.05] ${
                featured ? 'text-5xl sm:text-6xl' : 'text-4xl'
              }`}
            >
              {event.title}
            </h3>

            <p className="mt-4 max-w-lg text-sm leading-7 text-white/70">
              {event.summary}
            </p>

            <span className="mt-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[.13em]">
              Explore event
              <Arrow className="h-4 w-4 transition group-hover:translate-x-2" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}

export default async function EventsPage() {
  const [page, events] = await Promise.all([
    getParishPage('events'),
    getEvents(),
  ])

  const present = events.filter(
    (event) => event.temporalStatus === 'present'
  )
  const future = events.filter(
    (event) => event.temporalStatus === 'future'
  )
  const past = events
    .filter((event) => event.temporalStatus === 'past')
    .reverse()

  return (
    <>
      <PageHero
        eyebrow={page?.eyebrow || 'Parish life'}
        title={page?.title || 'Gather. Grow.'}
        accent={page?.accent || 'Celebrate.'}
        intro={
          page?.introduction ||
          'Come deepen your faith, meet a friend, or offer your hands in service.'
        }
      />

      <section className="section-shell py-24 sm:py-32">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Happening now</p>
            <h2 className="mt-5 font-serif text-5xl sm:text-6xl">
              Life in our parish.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-current/60">
              Share in the celebrations, gatherings and moments that bring our
              parish family together.
            </p>
          </div>

          <span className="text-xs uppercase tracking-[.16em] text-current/45">
            {present.length} live {present.length === 1 ? 'event' : 'events'}
          </span>
        </div>

        {present.length ? (
          <div className="grid gap-5 md:grid-cols-2">
            {present.map((event) => (
              <EventCard key={event.id} event={event} featured />
            ))}
          </div>
        ) : (
          <div className="rounded-[1.8rem] border border-current/10 bg-current/[.025] px-6 py-16 text-center">
            <h3 className="font-serif text-3xl">A moment between celebrations.</h3>
            <p className="mt-4 text-sm text-current/55">
              No live events right now. See what is coming next.
            </p>
          </div>
        )}
      </section>

      <section className="bg-[#221e1a] py-24 text-[#f5f0e8] dark:bg-[#ebe3d7] dark:text-[#201d19] sm:py-32">
        <div className="section-shell">
          <div className="mb-12">
            <p className="eyebrow text-[#d69e7b]">Future events</p>
            <h2 className="mt-5 font-serif text-5xl sm:text-6xl">
              Make room for
              <span className="block italic text-[#d69e7b]">
                what is coming.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-current/60">
              Plan ahead and join us for upcoming parish celebrations,
              activities and opportunities to grow together.
            </p>
          </div>

          {future.length ? (
            <div className="grid gap-5 md:grid-cols-2">
              {future.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <p className="rounded-[1.8rem] border border-current/15 p-12 text-center text-sm text-current/55">
              Upcoming events will be published here.
            </p>
          )}
        </div>
      </section>

      <section className="section-shell py-24 sm:py-32">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow">Past events gallery</p>
          <h2 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl">
            Memories that
            <span className="block italic text-[#8b2635]">
              bring us together.
            </span>
          </h2>
          <p className="mt-6 text-sm leading-7 text-current/60">
            Revisit the special moments in our parish life. Select an event
            to explore its complete collection of photographs and videos.
          </p>
        </div>

        {past.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {past.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <p className="rounded-[1.8rem] border border-current/10 bg-current/[.025] p-12 text-center text-sm text-current/55">
            Past event galleries will appear here.
          </p>
        )}
      </section>
    </>
  )
}
