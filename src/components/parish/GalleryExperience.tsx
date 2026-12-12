
'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import type { Media } from '@/payload-types'
import { Reveal } from '@/components/parish/Reveal'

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

export function GalleryExperience({ media }: { media: GalleryMedia[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const photos = media.filter((item) => !item.mimeType?.startsWith('video/'))
  const videos = media.filter((item) => item.mimeType?.startsWith('video/'))
  const selected = selectedIndex === null ? null : media[selectedIndex]

  useEffect(() => {
    if (selectedIndex === null) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setSelectedIndex(null)

      if (event.key === 'ArrowRight') {
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % media.length,
        )
      }

      if (event.key === 'ArrowLeft') {
        setSelectedIndex((current) =>
          current === null ? null : (current - 1 + media.length) % media.length,
        )
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex, media.length])

  useEffect(() => {
    document.body.style.overflow = selectedIndex !== null ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedIndex])

  const groupedMedia = categories.map((category) => ({
    ...category,
    items: media
      .map((item, index) => ({ item, index }))
      .filter(
        ({ item }) => (item.category || 'other') === category.value,
      ),
  }))

  return (
    <section className="px-6 pb-24 md:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Gallery statistics */}
        <div className="mb-12 grid gap-6 md:grid-cols-3">
          <Reveal>
            <div className="h-full rounded-2xl border border-[var(--parish-border)] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <p className="text-4xl font-serif">{photos.length}</p>
              <p className="mt-2 text-sm text-[var(--parish-muted)]">
                Photographs
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full rounded-2xl border border-[var(--parish-border)] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <p className="text-4xl font-serif">{videos.length}</p>
              <p className="mt-2 text-sm text-[var(--parish-muted)]">
                Videos
              </p>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <div className="h-full rounded-2xl border border-[var(--parish-border)] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <p className="text-4xl font-serif">{media.length}</p>
              <p className="mt-2 text-sm text-[var(--parish-muted)]">
                Total memories
              </p>
            </div>
          </Reveal>
        </div>

        {/* Category navigation */}
        <Reveal>
          <nav
            className="mb-16 flex flex-wrap gap-3"
            aria-label="Gallery categories"
          >
            {categories.map((category) => (
              <a
                key={category.value}
                href={`#${category.value}`}
                className="rounded-full border border-[var(--parish-border)] px-5 py-3 text-sm transition hover:border-[var(--parish-gold)] hover:-translate-y-0.5"
              >
                {category.label}
              </a>
            ))}
          </nav>
        </Reveal>

        {/* Gallery collections */}
        {groupedMedia.map((group) => (
          <section
            key={group.value}
            id={group.value}
            className="mb-20 scroll-mt-28"
          >
            <Reveal>
              <div className="mb-7 flex items-end justify-between gap-4">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--parish-gold)]">
                    Parish gallery
                  </p>

                  <h2 className="font-serif text-3xl md:text-4xl">
                    {group.label}
                  </h2>
                </div>

                <span className="text-sm text-[var(--parish-muted)]">
                  {group.items.length} items
                </span>
              </div>
            </Reveal>

            {group.items.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map(({ item, index }, cardIndex) => (
                  <Reveal
                    key={item.id}
                    delay={(cardIndex % 3) * 130}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      className="group w-full text-left"
                      aria-label={`Open ${item.alt || 'gallery media'}`}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black/10">
                        {item.mimeType?.startsWith('video/') ? (
                          <div className="flex h-full items-center justify-center bg-black text-white transition duration-500 group-hover:bg-[#312b25]">
                            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/60 text-2xl transition duration-300 group-hover:scale-110 group-hover:bg-white/10">
                              ▶
                            </span>
                          </div>
                        ) : item.url ? (
                          <Image
                            src={item.url}
                            alt={item.alt || 'Parish photograph'}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover transition duration-700 group-hover:scale-105"
                          />
                        ) : null}

                        <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/15" />
                      </div>

                      <p className="mt-3 text-sm font-medium">
                        {item.caption || item.alt || 'Parish memory'}
                      </p>

                      <p className="mt-1 text-xs text-[var(--parish-muted)]">
                        {item.mimeType?.startsWith('video/')
                          ? 'Watch video'
                          : 'View photograph'}
                      </p>
                    </button>
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal>
                <p className="rounded-2xl border border-dashed border-[var(--parish-border)] p-8 text-sm text-[var(--parish-muted)]">
                  No media has been added to this collection yet.
                </p>
              </Reveal>
            )}
          </section>
        ))}
      </div>

      {/* Full-screen media viewer */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery media viewer"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute right-5 top-5 z-10 rounded-full bg-white/10 px-4 py-3 text-white hover:bg-white/20"
            aria-label="Close viewer"
          >
            ✕
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              setSelectedIndex((selectedIndex! - 1 + media.length) % media.length)
            }}
            className="absolute left-3 z-10 rounded-full bg-white/10 px-4 py-3 text-white hover:bg-white/20 md:left-8"
            aria-label="Previous item"
          >
            ←
          </button>

          <div
            className="relative flex max-h-full w-full max-w-6xl flex-col items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            {selected.mimeType?.startsWith('video/') ? (
              <video
                key={selected.id}
                src={selected.url || undefined}
                controls
                autoPlay
                playsInline
                className="max-h-[75vh] w-full rounded-xl bg-black"
              />
            ) : selected.url ? (
              <div className="relative h-[75vh] w-full">
                <Image
                  src={selected.url}
                  alt={selected.alt || 'Parish photograph'}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            ) : null}

            <p className="mt-5 text-center text-sm text-white">
              {selected.caption || selected.alt}
            </p>

            <p className="mt-2 text-xs text-white/60">
              {(selectedIndex ?? 0) + 1} of {media.length}
            </p>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              setSelectedIndex((selectedIndex! + 1) % media.length)
            }}
            className="absolute right-3 z-10 rounded-full bg-white/10 px-4 py-3 text-white hover:bg-white/20 md:right-8"
            aria-label="Next item"
          >
            →
          </button>
        </div>
      )}
    </section>
  )
}
