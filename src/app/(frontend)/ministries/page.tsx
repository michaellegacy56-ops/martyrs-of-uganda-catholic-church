
import Image from 'next/image'
import Link from 'next/link'
import { PageHero } from '@/components/parish/PageHero'

const ministries = [
  {
    name: 'Lectors and readers',
    description: 'Proclaim the Word of God during the liturgy.',
    image: '/communion-bible-chalice.jpg',
  },
  {
    name: 'Altar servers',
    description: 'Assist the priest and serve reverently at the altar.',
    image: '/eucharistic-monstrance.jpg',
  },
  {
    name: 'Choir and music',
    description: 'Help the congregation pray through sacred music and song.',
    image: '/holy-communion.jpg',
  },
  {
    name: 'Youth fellowship',
    description: 'Build friendships and grow in faith with other young people.',
    image: '/our-lady-mary-statue.jpg',
  },
  {
    name: 'Catechesis and formation',
    description: 'Deepen understanding of the Catholic faith at every stage of life.',
    image: '/assumption-of-mary.jpg',
  },
  {
    name: 'Charity and outreach',
    description: 'Put Christian love into action by caring for people in need.',
    image: '/Uganda-Martyrs.jpg',
  },
  {
    name: 'Hospitality',
    description: 'Welcome parishioners and visitors and help them feel at home.',
    image: '/sacred-heart-jesus-statue.jpg',
  },
  {
    name: 'Altar and church care',
    description: 'Help prepare and care for the worship space.',
    image: '/eucharistic-monstrance.jpg',
  },
]

export default function MinistriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Serve and belong"
        title="Find your place."
        accent="Share your gifts."
        intro="Every member of the Church has gifts to offer. Discover ways to take part in worship, formation, fellowship and service."
      />

      <section className="section-shell py-24 sm:py-32">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow">Life in our parish</p>
          <h2 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl">
            Many gifts.
            <span className="block italic text-[#8b2635]">
              One community.
            </span>
          </h2>
          <p className="mt-6 text-sm leading-7 text-current/60">
            There is a place for everyone to contribute. Explore the different
            ministries and discover where your gifts can serve the Church.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ministries.map((ministry, index) => (
            <article
              key={ministry.name}
              className="group overflow-hidden rounded-[1.7rem] border border-current/10 bg-current/[.025]"
            >
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={ministry.image}
                  alt={ministry.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-5 left-6 text-xs tracking-[.2em] text-white">
                  MINISTRY 0{index + 1}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-2xl leading-tight">
                  {ministry.name}
                </h3>
                <p className="mt-4 text-sm leading-7 text-current/60">
                  {ministry.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#221e1a] py-24 text-[#f5f0e8] dark:bg-[#ebe3d7] dark:text-[#201d19] sm:py-28">
        <div className="section-shell grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="eyebrow text-[#d69e7b]">Your gifts matter</p>
            <h2 className="mt-5 max-w-2xl font-serif text-5xl leading-tight sm:text-6xl">
              There is a place
              <span className="block italic text-[#d69e7b]">
                for you here.
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-current/65">
              Interested in serving? Speak with a parish representative after
              Mass or contact the parish office to learn about current groups,
              training and safeguarding requirements.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex w-fit items-center justify-center rounded-full bg-[#8b2635] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#a33a49]"
          >
            Ask about ministries
          </Link>
        </div>
      </section>
    </>
  )
}
