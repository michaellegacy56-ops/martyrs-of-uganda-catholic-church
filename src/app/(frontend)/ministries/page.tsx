
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHero } from '@/components/parish/PageHero'
import { Arrow } from '@/components/parish/Icons'
import { Reveal } from '@/components/parish/Reveal'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

const description =
  "Discover Catholic ministries at Martyrs' of Uganda Catholic Church in Mamprobi, Accra. Explore opportunities in liturgy, music, youth fellowship, faith formation, charity and parish service."

export const metadata: Metadata = {
  title: 'Parish Ministries & Opportunities to Serve',
  description,

  alternates: {
    canonical: '/ministries',
  },

  keywords: [
    'Catholic ministries Accra',
    'Catholic church ministries Mamprobi',
    'Catholic youth fellowship Accra',
    'Catholic choir Ghana',
    'Catholic altar servers',
    'Catholic lectors',
    'Catholic faith formation',
    'Church volunteer opportunities Accra',
    "Martyrs' of Uganda Catholic Church",
  ],

  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: `${siteUrl}/ministries`,
    siteName: parishName,
    title: `Parish Ministries | ${parishName}`,
    description,
  },

  twitter: {
    card: 'summary',
    title: `Parish Ministries | ${parishName}`,
    description,
  },
}

const ministries = [
  {
    name: 'Lectors and readers',
    description: 'Proclaim the Word of God during the liturgy and help the congregation encounter Scripture.',
    image: '/communion-bible-chalice.jpg',
    category: 'Liturgy & worship',
  },
  {
    name: 'Altar servers',
    description: 'Assist the priest and serve reverently at the altar during Mass and other celebrations.',
    image: '/eucharistic-monstrance.jpg',
    category: 'Liturgy & worship',
  },
  {
    name: 'Choir and music',
    description: 'Lead the congregation in prayer through sacred music, hymns and song.',
    image: '/holy-communion.jpg',
    category: 'Music & prayer',
  },
  {
    name: 'Youth fellowship',
    description: 'Build friendships, share experiences and grow together in faith as young Catholics.',
    image: '/our-lady-mary-statue.jpg',
    category: 'Fellowship',
  },
  {
    name: 'Catechesis and formation',
    description: 'Deepen understanding of the Catholic faith through teaching, reflection and formation.',
    image: '/assumption-of-mary.jpg',
    category: 'Faith formation',
  },
  {
    name: 'Charity and outreach',
    description: 'Put Christian love into action by supporting people in need and serving our community.',
    image: '/Uganda-Martyrs.jpg',
    category: 'Community service',
  },
  {
    name: 'Hospitality',
    description: 'Welcome parishioners and visitors, helping everyone feel at home in our church.',
    image: '/sacred-heart-jesus-statue.jpg',
    category: 'Welcome & service',
  },
  {
    name: 'Altar and church care',
    description: 'Prepare, maintain and care for the sacred spaces where our parish gathers to worship.',
    image: '/eucharistic-monstrance.jpg',
    category: 'Church service',
  },
]

export default function MinistriesPage() {
  return (
    <>
      <Reveal>
        <PageHero
          eyebrow="Serve and belong"
          title="Find your place."
          accent="Share your gifts."
          intro="Every member of the Church has gifts to offer. Discover ways to take part in worship, formation, fellowship and service."
        />
      </Reveal>

      <section className="section-shell py-14 sm:py-20">
        <Reveal>
          <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_.7fr] lg:items-end">
            <div>
              <p className="eyebrow">Life in our parish</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-6xl">
                Many gifts.
                <span className="block italic text-[#8b2635]">
                  One community.
                </span>
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-7 text-current/60">
              Our ministries bring people together to worship, learn, support
              one another and put the Gospel into practice. Explore the
              opportunities to serve.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mb-8 flex items-center justify-between border-y border-current/10 py-4">
            <p className="text-xs font-semibold uppercase tracking-[.15em] text-current/55">
              Parish ministries
            </p>
            <p className="text-xs text-current/45">
              08 opportunities to serve
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ministries.map((ministry, index) => (
            <Reveal key={ministry.name} delay={index * 120}>
              <article className="group h-full overflow-hidden rounded-2xl border border-current/10 bg-current/[.025] transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-52 overflow-hidden sm:h-60">
                  <Image
                    src={ministry.image}
                    alt={ministry.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                    {ministry.category}
                  </span>

                  <span className="absolute bottom-5 left-5 font-serif text-3xl text-white/90">
                    0{index + 1}
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="font-serif text-2xl leading-tight">
                    {ministry.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-current/60">
                    {ministry.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <section className="bg-[#221e1a] py-16 text-[#f5f0e8] dark:bg-[#ebe3d7] dark:text-[#201d19] sm:py-24">
          <div className="section-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="eyebrow text-[#d69e7b]">Your gifts matter</p>

              <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight sm:text-6xl">
                There is a place
                <span className="block italic text-[#d69e7b]">
                  for you here.
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-current/65">
                Interested in joining a ministry? Speak with a parish
                representative after Mass or contact the parish office
                to learn about current groups, training and safeguarding
                requirements.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-[#8b2635] px-7 py-4 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#a33a49]"
            >
              Ask about ministries
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </Reveal>
    </>
  )
}
