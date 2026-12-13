
import Image from 'next/image'
import type { Metadata } from 'next'
import { PageHero } from '@/components/parish/PageHero'
import { Reveal } from '@/components/parish/Reveal'
import { getParishPage } from '@/lib/parish-data'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

const fallbackDescription =
  "Learn about Martyrs' of Uganda Catholic Church in Mamprobi, Accra, Ghana: our Catholic faith, parish story, worship, community and service."

export async function generateMetadata(): Promise<Metadata> {
  const page = await getParishPage('about')

  const pageTitle = page?.title || 'About Our Parish'
  const description = (
    page?.introduction || fallbackDescription
  ).replace(/\s+/g, ' ').trim().slice(0, 160)

  return {
    title: pageTitle,
    description,

    alternates: {
      canonical: '/about',
    },

    keywords: [
      "Martyrs' of Uganda Catholic Church",
      'About our parish',
      'Catholic Church Mamprobi',
      'Catholic Church Accra',
      'Catholic community Ghana',
      'Uganda Martyrs',
      'Catholic worship and service',
    ],

    openGraph: {
      type: 'website',
      locale: 'en_GH',
      url: `${siteUrl}/about`,
      siteName: parishName,
      title: `${pageTitle} | ${parishName}`,
      description,
    },

    twitter: {
      card: 'summary',
      title: `${pageTitle} | ${parishName}`,
      description,
    },
  }
}

export default async function AboutPage() {
  const page = await getParishPage('about')

  const values = [
    {
      number: '01',
      title: 'Worship',
      body: 'We gather around Word and Sacrament, encountering Christ together.',
      image: '/eucharistic-monstrance.jpg',
    },
    {
      number: '02',
      title: 'Belonging',
      body: 'Every story, generation, culture, and season of faith has a place here.',
      image: '/our-lady-mary-statue.jpg',
    },
    {
      number: '03',
      title: 'Service',
      body: 'We carry the love we receive beyond our walls and into our city.',
      image: '/sacred-heart-jesus-statue.jpg',
    },
  ]

  return (
    <>
      {/* PAGE HERO */}
      <Reveal>
        <PageHero
          eyebrow={page?.eyebrow || 'Our parish'}
          title={page?.title || 'Rooted in faith.'}
          accent={page?.accent || 'Open to all.'}
          intro={
            page?.introduction ||
            "Martyrs' of Uganda Catholic Church is a place to worship, grow in faith and serve one another."
          }
        />
      </Reveal>

      {/* OUR STORY */}
      <section className="section-shell grid gap-12 py-24 sm:py-32 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal>
          <div className="relative min-h-[480px] overflow-hidden rounded-[2rem] bg-[#282019]">
            <Image
              src="/Uganda-Martyrs.jpg"
              alt="The Uganda Martyrs"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

            <p className="absolute bottom-7 left-7 font-serif text-3xl text-white sm:text-4xl">
              Faith. Hope. Witness.
            </p>
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div className="flex flex-col justify-center lg:py-10">
            <p className="eyebrow">Our story</p>

            <h2 className="mt-5 font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-[1.02] tracking-tight">
              A community of
              <span className="block italic text-[#8b2635]">
                faith and hope.
              </span>
            </h2>

            <p className="mt-8 whitespace-pre-line text-base leading-8 text-current/65">
              {page?.body ||
                'The parish community is united by the celebration of the Eucharist, formation in the faith, prayer, fellowship and service. Through the sacraments and daily witness, parishioners are invited to grow closer to Christ and support one another.'}
            </p>

            <div className="mt-9 h-px w-20 bg-[#8b2635]/50" />

            <p className="mt-6 text-xs uppercase tracking-[.18em] text-current/45">
              Martyrs' of Uganda Catholic Church · Mamprobi, Accra
            </p>
          </div>
        </Reveal>
      </section>

      {/* OUR PARISH VALUES */}
      <section className="bg-[#221e1a] py-24 text-[#f5f0e8] dark:bg-[#ebe3d7] dark:text-[#201d19] sm:py-32">
        <div className="section-shell">
          <Reveal>
            <div>
              <p className="eyebrow text-[#d69e7b]">What makes us one</p>

              <h2 className="mt-5 max-w-2xl font-serif text-[clamp(2.8rem,5vw,5rem)] leading-[1.02]">
                One faith.
                <span className="block italic text-[#d69e7b]">
                  One family.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-current/60">
                Our parish life is shaped by the values that bring us closer to
                Christ and to one another.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((item, index) => (
              <Reveal key={item.title} delay={index * 160}>
                <article className="group h-full overflow-hidden rounded-[1.8rem] border border-white/15 bg-white/[.04] dark:border-black/10 dark:bg-black/[.025]">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-8">
                    <span className="text-xs tracking-[.2em] text-[#d69e7b]">
                      {item.number}
                    </span>

                    <h3 className="mt-5 font-serif text-4xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-current/60">
                      {item.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
