

import { getGalleryImages } from '@/lib/parish-data'
import { MediaImage } from '@/components/parish/MediaImage'

export default async function GalleryPage() {
  const images = await getGalleryImages()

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
            photographs of worship, celebrations, fellowship and service.
            Every picture tells a story of faith and togetherness.
          </p>

          <div className="mt-9 flex items-center gap-4">
            <span className="h-px w-12 bg-[var(--parish-gold)]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Our parish, our memories
            </span>
          </div>
        </div>
      </section>

      {/* Gallery introduction */}
      <section className="px-6 pb-12 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 border-b border-[var(--parish-border)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--parish-gold)]">
              Parish photography
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl">
              Our photo collection
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[var(--parish-muted)]">
            A growing collection of moments shared by our parish family.
          </p>
        </div>
      </section>

      {/* Images */}
      <section className="px-6 pb-24 md:px-12">
        <div className="mx-auto max-w-7xl">
          {images.length > 0 ? (
            <>
              <p className="mb-7 text-sm text-[var(--parish-muted)]">
                {images.length} {images.length === 1 ? 'photograph' : 'photographs'}
              </p>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {images.map((image) => (
                  <article
                    key={image.id}
                    className="group overflow-hidden rounded-2xl border border-[var(--parish-border)] bg-[var(--parish-surface)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <MediaImage
                        media={image}
                        alt={image.alt}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-5">
                      <p className="text-sm font-medium leading-6">
                        {image.alt}
                      </p>
                      <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[var(--parish-gold)]">
                        Martyrs of Uganda Catholic Church
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-[var(--parish-border)] bg-[var(--parish-surface)] px-6 py-20 text-center">
              <p className="font-serif text-3xl">
                Our memories are waiting.
              </p>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[var(--parish-muted)]">
                Photographs from parish celebrations, worship and community
                activities will appear here when they are uploaded through
                the parish media library.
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
