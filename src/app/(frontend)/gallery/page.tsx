
import Link from 'next/link'
import type { Metadata } from 'next'
import { getGalleryEvents } from '@/lib/parish-data'
import { MediaImage } from '@/components/parish/MediaImage'
import { Reveal } from '@/components/parish/Reveal'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

const description =
  "Explore the history of Martyrs' of Uganda Catholic Church in Mamprobi, Accra through photographs and videos of parish celebrations, worship, fellowship and community service."

export const metadata: Metadata = {
  title: 'Parish Memories & Event Archive',
  description,

  alternates: {
    canonical: '/gallery',
  },

  keywords: [
    "Martyrs' of Uganda Catholic Church gallery",
    'Catholic Church photos Accra',
    'Catholic parish gallery Ghana',
    'Church events Mamprobi',
    'Catholic worship photos',
    'Catholic celebrations Ghana',
    'Church community activities Accra',
    'Catholic parish videos',
  ],

  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: `${siteUrl}/gallery`,
    siteName: parishName,
    title: `Parish Memories & Event Archive | ${parishName}`,
    description,
  },

  twitter: {
    card: 'summary',
    title: `Parish Memories & Event Archive | ${parishName}`,
    description,
  },
}

type SearchParams = {
  page?: string
  year?: string
  month?: string
  search?: string
}

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

function EventCard({
  event,
}: {
  event: Awaited<ReturnType<typeof getGalleryEvents>>['docs'][number]
}) {
  const date = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(event.startDate))

  const mediaCount = event.gallery?.length ?? 0

  return (
    <Link
      href={`/events/${event.slug}`}
      className="group block h-full"
    >
      <article className="h-full overflow-hidden rounded-2xl border border-[var(--parish-border)] bg-[var(--parish-bg)] transition duration-500 hover:-translate-y-1 hover:shadow-xl">
        <div className="relative aspect-[5/4] overflow-hidden bg-current/5">
          <MediaImage
            media={event.previewImage}
            alt={`${event.title} event photograph`}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-70 transition group-hover:opacity-100" />

          <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/40 px-3 py-1.5 text-[10px] uppercase tracking-wider text-white backdrop-blur">
            {event.category}
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--parish-gold)]">
            {date}
          </p>

          <h2 className="mt-3 font-serif text-2xl leading-tight transition group-hover:text-[var(--parish-burgundy)]">
            {event.title}
          </h2>

          <p className="mt-3 line-clamp-2 text-sm leading-6 text-[var(--parish-muted)]">
            {event.summary}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--parish-border)] pt-4">
            <span className="text-xs text-[var(--parish-muted)]">
              {event.location}
            </span>

            <span className="text-xs text-[var(--parish-muted)]">
              {mediaCount} {mediaCount === 1 ? 'media item' : 'media items'}
            </span>
          </div>

          <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--parish-burgundy)]">
            Explore memories
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </article>
    </Link>
  )
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-[var(--parish-border)] px-6 py-16 text-center">
      <p className="font-serif text-3xl">
        No memories found.
      </p>

      <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--parish-muted)]">
        We couldn't find an event matching those search filters.
        Try another year, month or search term.
      </p>

      <Link
        href="/gallery"
        className="mt-6 inline-flex rounded-full border border-[var(--parish-border)] px-6 py-3 text-xs font-semibold uppercase tracking-wider transition hover:bg-current/5"
      >
        Clear filters
      </Link>
    </div>
  )
}

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams

  const page = Math.max(1, Number(params.page) || 1)

  const yearValue = Number(params.year)
  const year =
    Number.isInteger(yearValue) &&
    yearValue >= 1900 &&
    yearValue <= 2200
      ? yearValue
      : undefined

  const monthValue = Number(params.month)
  const month =
    Number.isInteger(monthValue) &&
    monthValue >= 1 &&
    monthValue <= 12
      ? monthValue
      : undefined

  const search = params.search?.trim().slice(0, 100) || undefined

  const result = await getGalleryEvents({
    page,
    limit: 12,
    year,
    month,
    search,
  })

  const makePageUrl = (nextPage: number) => {
    const query = new URLSearchParams()

    if (year) query.set('year', String(year))
    if (month) query.set('month', String(month))
    if (search) query.set('search', search)

    query.set('page', String(nextPage))

    return `/gallery?${query.toString()}`
  }

  return (
    <main className="min-h-screen bg-[var(--parish-bg)] text-[var(--parish-text)]">

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[var(--parish-gold)]">
              Our parish history
            </p>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="max-w-4xl font-serif text-5xl leading-tight md:text-7xl">
              Moments of faith.
              <span className="block italic text-[var(--parish-burgundy)]">
                Memories that remain.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-7 max-w-2xl text-base leading-8 text-[var(--parish-muted)] md:text-lg">
              Revisit the special moments in the life of Martyrs' of
              Uganda Catholic Church. Explore our celebrations, worship,
              fellowship and service through the memories we have
              captured together.
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-9 flex items-center gap-4">
              <span className="h-px w-12 bg-[var(--parish-gold)]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Preserving our parish story
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ARCHIVE */}
      <section className="section-shell pb-20">
        <Reveal>
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--parish-gold)]">
              The parish archive
            </p>

            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
              Explore our memories.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--parish-muted)]">
              Find a celebration, revisit a special day and
              discover the moments that shaped our parish family.
            </p>
          </div>
        </Reveal>

        {/* SEARCH AND FILTERS */}
        <Reveal delay={100}>
          <form
            action="/gallery"
            method="GET"
            className="mb-10 grid gap-4 rounded-2xl border border-[var(--parish-border)] bg-current/[0.02] p-5 md:grid-cols-4"
          >
            <div className="md:col-span-2">
              <label
                htmlFor="gallery-search"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider"
              >
                Search events
              </label>

              <input
                id="gallery-search"
                type="search"
                name="search"
                defaultValue={search}
                placeholder="Event name, category or location..."
                className="w-full rounded-xl border border-[var(--parish-border)] bg-[var(--parish-bg)] px-4 py-3 text-sm outline-none transition focus:border-[var(--parish-gold)]"
              />
            </div>

            <div>
              <label
                htmlFor="gallery-year"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider"
              >
                Year
              </label>

              <input
                id="gallery-year"
                type="number"
                name="year"
                min="1900"
                max="2200"
                defaultValue={year ?? ''}
                placeholder="e.g. 2026"
                className="w-full rounded-xl border border-[var(--parish-border)] bg-[var(--parish-bg)] px-4 py-3 text-sm outline-none focus:border-[var(--parish-gold)]"
              />
            </div>

            <div>
              <label
                htmlFor="gallery-month"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider"
              >
                Month
              </label>

              <select
                id="gallery-month"
                name="month"
                defaultValue={month ?? ''}
                className="w-full rounded-xl border border-[var(--parish-border)] bg-[var(--parish-bg)] px-4 py-3 text-sm outline-none focus:border-[var(--parish-gold)]"
              >
                <option value="">All months</option>

                {months.map((name, index) => (
                  <option key={name} value={index + 1}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-3 md:col-span-4">
              <button
                type="submit"
                className="rounded-full bg-[var(--parish-burgundy)] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-90"
              >
                Find memories
              </button>

              <Link
                href="/gallery"
                className="rounded-full border border-[var(--parish-border)] px-7 py-3 text-xs font-semibold uppercase tracking-wider transition hover:bg-current/5"
              >
                Reset filters
              </Link>
            </div>
          </form>
        </Reveal>

        {/* RESULTS */}
        <Reveal>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="font-serif text-2xl">
                Documented celebrations
              </h3>

              <p className="mt-2 text-xs text-[var(--parish-muted)]">
                {result.totalDocs} {result.totalDocs === 1 ? 'event' : 'events'} found
              </p>
            </div>

            <p className="text-xs text-[var(--parish-muted)]">
              Page {result.page ?? 1} of {result.totalPages}
            </p>
          </div>
        </Reveal>

        {result.docs.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {result.docs.map((event, index) => (
              <Reveal key={event.id} delay={(index % 3) * 100}>
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        ) : (
          <EmptyState />
        )}

        {/* PAGINATION */}
        {result.totalPages > 1 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            {result.hasPrevPage && result.prevPage && (
              <Link
                href={makePageUrl(result.prevPage)}
                className="rounded-full border border-[var(--parish-border)] px-6 py-3 text-xs font-semibold uppercase tracking-wider transition hover:bg-current/5"
              >
                ← Previous
              </Link>
            )}

            <span className="text-xs text-[var(--parish-muted)]">
              {result.page} / {result.totalPages}
            </span>

            {result.hasNextPage && result.nextPage && (
              <Link
                href={makePageUrl(result.nextPage)}
                className="rounded-full border border-[var(--parish-border)] px-6 py-3 text-xs font-semibold uppercase tracking-wider transition hover:bg-current/5"
              >
                Next →
              </Link>
            )}
          </div>
        )}
      </section>

      {/* CLOSING MESSAGE */}
      <Reveal>
        <section className="border-t border-[var(--parish-border)] px-6 py-20 text-center md:px-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--parish-gold)]">
            One parish, one family
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            Together in faith, united in love.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[var(--parish-muted)]">
            May these memories remind us of the joy of worshipping,
            serving and growing together.
          </p>
        </section>
      </Reveal>

    </main>
  )
}
