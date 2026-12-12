
import { getGalleryImages } from '@/lib/parish-data'
import { MediaImage } from '@/components/parish/MediaImage'
import type { Media } from '@/payload-types'

const categories = [
  { value: 'mass-worship', label: 'Mass & Worship' },
  { value: 'parish-events', label: 'Parish Events' },
  { value: 'celebrations', label: 'Celebrations' },
  { value: 'community-service', label: 'Community & Service' },
  { value: 'other', label: 'Other Memories' },
]

type GalleryMedia = Media & {
  caption?: string | null
  category?: string | null
}

export default async function GalleryPage() {
  const media = await getGalleryImages() as GalleryMedia[]

  const groupedMedia = categories.map((category) => ({
    ...category,
    items: media.filter(
      (item) => (item.category || 'other') === category.value,
    ),
  }))

  const photoCount = media.filter(
    (item) => !item.mimeType?.startsWith('video/'),
  ).length

  const videoCount = media.filter(
    (item) => item.mimeType?.startsWith('video/'),
  ).length

  return (
    <main className="min-h-screen bg-[var(--parish-bg)] text-[var(--parish-text)]">

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[var(--parish-gold)]">
            Life in our parish
          </p>

          <h1 className="max-w-4xl font-serif text-5xl leading-tight md:text-7xl">
            Moments of faith.
            <span className="block italic text-[var(--parish-burgundy)]">
              Memories of community.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[var(--parish-muted)] md:text-lg">
            Explore the life of Martyrs of Uganda Catholic Church through
            photographs and videos of worship, celebrations, fellowship
            and service. Every memory tells a story of faith and togetherness.
          </p>

          <div className="mt-9 flex items-center gap-4">
            <span className="h-px w-12 bg-[var(--parish-gold)]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Our parish, our memories
            </span>
          </div>
        </div>
      </section>

      {/* Collection overview */}
      <section className="px-6 pb-12 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 border-b border-[var(--parish-border)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--parish-gold)]">
              Parish media library
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl">
              Our parish memories
            </h2>
          </div>

          <div className="flex gap-8">
            <div>
              <p className="font-serif text-3xl">{photoCount}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-[var(--parish-muted)]">
                Photographs
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl">{videoCount}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-[var(--parish-muted)]">
                Videos
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category navigation */}
      <section className="px-6 pb-12 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-3">
          {groupedMedia
            .filter((group) => group.items.length > 0)
            .map((group) => (
              <a
                key={group.value}
                href={`#${group.value}`}
                className="rounded-full border border-[var(--parish-border)] px-5 py-3 text-sm transition-colors hover:border-[var(--parish-gold)] hover:text-[var(--parish-gold)]"
              >
                {group.label} ({group.items.length})
              </a>
            ))}
        </div>
      </section>

      {/* Gallery content */}
      <section className="px-6 pb-24 md:px-12">
        <div className="mx-auto max-w-7xl">

          {media.length > 0 ? (
            <div className="space-y-20">
              {groupedMedia.map((group) =>
                group.items.length > 0 ? (
                  <div key={group.value} id={group.value}>
                    <div className="mb-8 border-b border-[var(--parish-border)] pb-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--parish-gold)]">
                        Parish collection
                      </p>
                      <h2 className="mt-3 font-serif text-3xl md:text-4xl">
                        {group.label}
                      </h2>
                      <p className="mt-2 text-sm text-[var(--parish-muted)]">
                        {group.items.length} {group.items.length === 1 ? 'item' : 'items'}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                      {group.items.map((item) => {
                        const isVideo = item.mimeType?.startsWith('video/')

                        return (
                          <article
                            key={item.id}
                            className="group overflow-hidden rounded-2xl border border-[var(--parish-border)] bg-[var(--parish-surface)]"
                          >
                            <div className="relative aspect-[4/3] overflow-hidden bg-black">
                              {isVideo ? (
                                item.url ? (
                                  <video
                                    controls
                                    preload="metadata"
                                    playsInline
                                    className="h-full w-full object-contain"
                                  >
                                    <source
                                      src={item.url}
                                      type={item.mimeType || undefined}
                                    />
                                    Your browser does not support video playback.
                                  </video>
                                ) : (
                                  <div className="flex h-full items-center justify-center text-white">
                                    Video unavailable
                                  </div>
                                )
                              ) : (
                                <MediaImage
                                  media={item}
                                  alt={item.alt}
                                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                              )}
                            </div>

                            <div className="p-5">
                              <div className="mb-3 flex items-center justify-between gap-3">
                                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--parish-gold)]">
                                  {isVideo ? 'Video' : 'Photograph'}
                                </span>
                                <span className="text-xs text-[var(--parish-muted)]">
                                  {group.label}
                                </span>
                              </div>

                              <h3 className="text-base font-semibold leading-6">
                                {item.caption || item.alt}
                              </h3>

                              {item.caption && (
                                <p className="mt-2 text-sm leading-6 text-[var(--parish-muted)]">
                                  {item.alt}
                                </p>
                              )}

                              <p className="mt-4 border-t border-[var(--parish-border)] pt-4 text-xs uppercase tracking-[0.15em] text-[var(--parish-muted)]">
                                Martyrs of Uganda Catholic Church
                              </p>
                            </div>
                          </article>
                        )
                      })}
                    </div>
                  </div>
                ) : null,
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-[var(--parish-border)] bg-[var(--parish-surface)] px-6 py-20 text-center">
              <p className="font-serif text-3xl">
                Our memories are waiting.
              </p>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[var(--parish-muted)]">
                Photographs and videos from parish celebrations, worship
                and community activities will appear here when uploaded
                through the parish media library.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Closing section */}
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
    </main>
  )
}
