
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Arrow } from '@/components/parish/Icons'
import { MediaImage } from '@/components/parish/MediaImage'
import { Reveal } from '@/components/parish/Reveal'
import { getEventBySlug, getEvents } from '@/lib/parish-data'
import type { Media } from '@/payload-types'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

export async function generateStaticParams() {
  const events = await getEvents()
  return events.map((event) => ({ slug: event.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const event = await getEventBySlug(slug)

  if (!event) {
    return {
      title: 'Event Not Found',
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const title = event.title
  const description = (
    event.summary ||
    `${event.title} at ${parishName} in Mamprobi, Accra, Ghana. Explore event details, photographs and videos.`
  )
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160)

  const eventUrl = `${siteUrl}/events/${event.slug}`

  const previewMedia =
    typeof event.previewImage === 'object' && event.previewImage
      ? (event.previewImage as Media)
      : null

  return {
    title,
    description,

    alternates: {
      canonical: `/events/${event.slug}`,
    },

    keywords: [
      event.title,
      event.category,
      'Catholic parish events Accra',
      'Church celebrations Mamprobi',
      'Catholic community Ghana',
      "Martyrs' of Uganda Catholic Church",
    ],

    openGraph: {
      type: 'article',
      locale: 'en_GH',
      url: eventUrl,
      siteName: parishName,
      title: `${title} | ${parishName}`,
      description,
      ...(previewMedia?.url
        ? {
            images: [
              {
                url: previewMedia.url,
                alt: `${title} event photograph`,
              },
            ],
          }
        : {}),
    },

    twitter: {
      card: previewMedia?.url ? 'summary_large_image' : 'summary',
      title: `${title} | ${parishName}`,
      description,
      ...(previewMedia?.url
        ? {
            images: [previewMedia.url],
          }
        : {}),
    },
  }
}

export default async function EventGalleryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const event = await getEventBySlug(slug)

  if (!event) notFound()

  const date = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(event.startDate))

  const gallery = event.gallery ?? []

  const galleryItems = gallery.flatMap((item, index) => {
    const media =
      typeof item.media === 'object' && item.media !== null
        ? (item.media as Media)
        : null

    if (!media?.url) return []

    return [{ item, media, index }]
  })

  const previewMedia =
    typeof event.previewImage === 'object' && event.previewImage
      ? (event.previewImage as Media)
      : null

  const socialLinks = (
    event as typeof event & {
      socialLinks?: {
        id?: string | null
        platform: string
        label: string
        url: string
      }[]
    }
  ).socialLinks ?? []

  const validSocialLinks = socialLinks.filter((link) => {
    try {
      const url = new URL(link.url)
      return url.protocol === 'https:' || url.protocol === 'http:'
    } catch {
      return false
    }
  })

  const photoCount = galleryItems.filter(
    ({ item }) => item.kind !== 'video',
  ).length

  const videoCount = galleryItems.filter(
    ({ item }) => item.kind === 'video',
  ).length

  return (
    <>
      {/* Event hero */}
      <Reveal>
        <section className="relative min-h-[560px] overflow-hidden p-3 sm:p-4">
          <div className="relative flex min-h-[530px] items-end overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]">
            <MediaImage
              media={event.previewImage}
              alt={`${event.title} event preview`}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/15" />

            <div className="section-shell relative z-10 pb-12 text-white sm:pb-16">
              <Link
                href="/events"
                className="mb-9 inline-flex items-center gap-2 text-xs uppercase tracking-[.15em] text-white/65 transition hover:text-white"
              >
                <Arrow className="h-4 w-4 rotate-180" />
                All events
              </Link>

              <p className="eyebrow text-[#e9bd93]">
                {event.category} · {event.temporalStatus}
              </p>

              <h1 className="mt-5 max-w-5xl font-serif text-[clamp(3rem,7vw,7rem)] leading-[.92] tracking-[-.04em]">
                {event.title}
              </h1>

              <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[.1em] text-white/75">
                <span className="rounded-full border border-white/25 px-4 py-2">
                  {date}
                </span>

                <span className="rounded-full border border-white/25 px-4 py-2">
                  {event.location}
                </span>

                {galleryItems.length > 0 && (
                  <span className="rounded-full border border-white/25 px-4 py-2">
                    {galleryItems.length} memories
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Event story */}
      <section className="section-shell py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-14">
          <Reveal>
            <div>
              <p className="eyebrow">The story</p>

              <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
                A moment worth remembering.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div>
              <p className="max-w-2xl text-base leading-8 text-current/65 sm:text-lg sm:leading-9">
                {event.summary}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Social links */}
      {validSocialLinks.length > 0 && (
        <Reveal>
          <section className="section-shell pb-14">
            <div className="rounded-3xl border border-current/10 bg-current/[.025] p-6 sm:p-9">
              <p className="eyebrow">Continue the celebration</p>

              <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                Follow this event online.
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-current/60">
                Visit the parish&apos;s official posts, albums and livestreams
                for this event.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {validSocialLinks.map((link, index) => (
                  <a
                    key={link.id || index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full border border-current/15 px-5 py-3 text-xs font-semibold uppercase tracking-[.1em] transition hover:bg-current hover:text-white"
                  >
                    {link.label || `View on ${link.platform}`}
                  </a>
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      )}

      {/* Event gallery */}
      <section className="section-shell pb-20 sm:pb-24">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Parish memories</p>

              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
                {galleryItems.length > 0
                  ? 'Event gallery.'
                  : 'Memories coming soon.'}
              </h2>

              {galleryItems.length > 0 && (
                <p className="mt-3 text-sm text-current/55">
                  {photoCount} {photoCount === 1 ? 'photo' : 'photos'}
                  {videoCount > 0 && ` · ${videoCount} ${videoCount === 1 ? 'video' : 'videos'}`}
                </p>
              )}
            </div>
          </div>
        </Reveal>

        {galleryItems.length > 0 ? (
          <div className="event-gallery">
            {galleryItems.map(({ item, media, index }) => {
              if (item.kind === 'video') {
                return (
                  <Reveal key={item.id || index} delay={(index % 4) * 120}>
                    <figure className="event-gallery-item video">
                      <video
                        controls
                        preload="metadata"
                        playsInline
                        poster={previewMedia?.url || undefined}
                        className="h-full w-full object-cover"
                      >
                        <source
                          src={media.url!}
                          type={media.mimeType || 'video/mp4'}
                        />
                        Your browser does not support this video.
                      </video>

                      {item.caption && (
                        <figcaption>{item.caption}</figcaption>
                      )}
                    </figure>
                  </Reveal>
                )
              }

              return (
                <Reveal key={item.id || index} delay={(index % 4) * 120}>
                  <figure className="event-gallery-item">
                    <Image
                      src={media.url!}
                      alt={media.alt || item.caption || event.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />

                    {item.caption && (
                      <figcaption>{item.caption}</figcaption>
                    )}
                  </figure>
                </Reveal>
              )
            })}
          </div>
        ) : (
          <Reveal>
            <div className="rounded-3xl border border-current/10 bg-current/[.025] px-6 py-12 text-center">
              <p className="font-serif text-2xl">
                This event gallery is being prepared.
              </p>

              <p className="mt-3 text-sm text-current/55">
                Photographs and videos will appear here when they are published.
              </p>
            </div>
          </Reveal>
        )}
      </section>

      {/* Back to events */}
      <Reveal>
        <section className="section-shell pb-16">
          <Link
            href="/events"
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[.12em] text-current/60 transition hover:text-current"
          >
            <Arrow className="h-4 w-4 rotate-180" />
            Return to all events
          </Link>
        </section>
      </Reveal>
    </>
  )
}
