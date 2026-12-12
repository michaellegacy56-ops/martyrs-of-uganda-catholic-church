
'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import type { Media } from '@/payload-types'

type GalleryMedia = Media & {
  caption?: string | null
  category?: string | null
}

const categories = [
  { value: 'mass-worship', label: 'Mass & Worship' },
  { value: 'parish-events', label: 'Parish Events' },
  { value: 'celebrations', label: 'Celebrations' },
  { value: 'community-service', label: 'Community & Service' },
  { value: 'other', label: 'Other Memories' },
]

export function GalleryExperience({
  media,
}: {
  media: GalleryMedia[]
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const photos = media.filter(
    (item) => !item.mimeType?.startsWith('video/'),
  )

  const videos = media.filter(
    (item) => item.mimeType?.startsWith('video/'),
  )

  const selected =
    selectedIndex === null ? null : media[selectedIndex]

  const photoCount = photos.length
  const videoCount = videos.length

  useEffect(() => {
    if (selectedIndex === null) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSelectedIndex(null)
      }

      if (event.key === 'ArrowRight') {
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % media.length,
        )
      }

      if (event.key === 'ArrowLeft') {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current - 1 + media.length) % media.length,
        )
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedIndex, media.length])

  useEffect(() => {
    document.body.style.overflow =
      selectedIndex !== null ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedIndex])

  const groupedMedia = categories.map((category) => ({
    ...category,
    items: media
      .map((item, index) => ({ item, index }))
      .filter(
        ({ item }) =>
          (item.category || 'other') === category.value,
      ),
  }))

  return (
    <>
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
                className="rounded-full border border-[var(--parish-border)] px-5 py-3 text-sm transition hover:border-[var(--parish-gold)] hover:text-[var(--parish-gold)]"
              >
                {group.label} ({group.items.length})
              </a>
            ))}
        </div>
      </section>

      {/* Gallery collections */}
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
                        {group.items.length} items
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                      {group.items.map(({ item, index }) => {
                        const isVideo = item.mimeType?.startsWith('video/')

                        return (
                          <button
                            type="button"
                            key={item.id}
                            onClick={() => setSelectedIndex(index)}
                            className="group overflow-hidden rounded-2xl border border-[var(--parish-border)] bg-[var(--parish-surface)] text-left transition hover:-translate-y-1 hover:shadow-xl"
                          >
                            <div className="relative aspect-[4/3] overflow-hidden bg-black">
                              {isVideo ? (
                                <div className="flex h-full w-full flex-col items-center justify-center text-white">
                                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-black/40 text-3xl">
                                    ▶
                                  </span>
                                  <span className="mt-3 text-xs uppercase tracking-widest">
                                    Play video
                                  </span>
                                </div>
                              ) : item.url ? (
                                <Image
                                  src={item.url}
                                  alt={item.alt || ''}
                                  fill
                                  sizes="(max-width: 768px) 100vw, 33vw"
                                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                              ) : (
                                <div className="flex h-full items-center justify-center text-white">
                                  Image unavailable
                                </div>
                              )}

                              <span className="absolute right-4 top-4 rounded-full bg-black/65 px-3 py-2 text-xs text-white">
                                {isVideo ? '▶ Video' : 'View photo'}
                              </span>
                            </div>

                            <div className="p-5">
                              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--parish-gold)]">
                                {isVideo ? 'Video' : 'Photograph'}
                              </p>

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
                          </button>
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
                Photographs and videos from parish celebrations,
                worship and community activities will appear here
                when uploaded through the parish media library.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Full-screen media viewer */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Media viewer"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            aria-label="Close viewer"
            onClick={() => setSelectedIndex(null)}
            className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-3xl text-white transition hover:bg-white/25"
          >
            ×
          </button>

          {media.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous item"
                onClick={(event) => {
                  event.stopPropagation()
                  setSelectedIndex(
                    (selectedIndex! - 1 + media.length) % media.length,
                  )
                }}
                className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-3xl text-white hover:bg-white/25 md:left-8"
              >
                ‹
              </button>

              <button
                type="button"
                aria-label="Next item"
                onClick={(event) => {
                  event.stopPropagation()
                  setSelectedIndex((selectedIndex! + 1) % media.length)
                }}
                className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-3xl text-white hover:bg-white/25 md:right-8"
              >
                ›
              </button>
            </>
          )}

          <div
            className="flex max-h-full w-full max-w-6xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
              {selected.mimeType?.startsWith('video/') ? (
                selected.url ? (
                  <video
                    key={selected.id}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[75vh] max-w-full rounded-lg"
                  >
                    <source
                      src={selected.url}
                      type={selected.mimeType || undefined}
                    />
                    Your browser does not support video playback.
                  </video>
                ) : (
                  <p className="text-white">Video unavailable.</p>
                )
              ) : selected.url ? (
                <Image
                  key={selected.id}
                  src={selected.url}
                  alt={selected.alt || ''}
                  width={1600}
                  height={1200}
                  sizes="90vw"
                  className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
                />
              ) : (
                <p className="text-white">Image unavailable.</p>
              )}
            </div>

            <div className="mt-5 max-w-3xl text-center text-white">
              <h3 className="font-serif text-2xl md:text-3xl">
                {selected.caption || selected.alt}
              </h3>
              {selected.caption && (
                <p className="mt-2 text-sm text-white/70">
                  {selected.alt}
                </p>
              )}
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/50">
                {selectedIndex! + 1} of {media.length} · Martyrs of Uganda Catholic Church
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
