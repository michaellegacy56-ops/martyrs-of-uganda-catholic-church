
import type { Metadata } from 'next'
import { getGalleryImages } from '@/lib/parish-data'
import { GalleryExperience } from '@/components/parish/GalleryExperience'
import { Reveal } from '@/components/parish/Reveal'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

const description =
  "Explore photos and videos of Martyrs' of Uganda Catholic Church in Mamprobi, Accra. Discover moments of Holy Mass, Catholic celebrations, parish events, fellowship, worship and community service."

export const metadata: Metadata = {
  title: 'Parish Photo & Video Gallery',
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
    title: `Parish Photo & Video Gallery | ${parishName}`,
    description,
  },

  twitter: {
    card: 'summary',
    title: `Parish Photo & Video Gallery | ${parishName}`,
    description,
  },
}

export default async function GalleryPage() {
  const images = await getGalleryImages()

  return (
    <main className="min-h-screen bg-[var(--parish-bg)] text-[var(--parish-text)]">
      {/* Gallery introduction */}
      <section className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[var(--parish-gold)]">
              Life in our parish
            </p>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="max-w-4xl font-serif text-5xl leading-tight md:text-7xl">
              Moments of faith.
              <span className="block italic text-[var(--parish-burgundy)]">
                Memories of community.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-7 max-w-2xl text-base leading-8 text-[var(--parish-muted)] md:text-lg">
              Explore the life of Martyrs of Uganda Catholic Church through
              photographs and videos of worship, celebrations, fellowship and
              service. Every memory tells a story of faith and togetherness.
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-9 flex items-center gap-4">
              <span className="h-px w-12 bg-[var(--parish-gold)]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Our parish, our memories
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery experience */}
      <Reveal>
        <GalleryExperience media={images} />
      </Reveal>

      {/* Closing message */}
      <Reveal>
        <section className="border-t border-[var(--parish-border)] px-6 py-20 text-center md:px-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--parish-gold)]">
            One parish, one family
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            Together in faith, united in love.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[var(--parish-muted)]">
            May these memories remind us of the joy of worshipping, serving and
            growing together.
          </p>
        </section>
      </Reveal>
    </main>
  )
}
