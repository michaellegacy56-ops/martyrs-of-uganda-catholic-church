
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Arrow } from '@/components/parish/Icons'
import { getParishPage } from '@/lib/parish-data'
import { TodayCatholicDay } from '@/components/parish/TodayCatholicDay'
import { Reveal } from '@/components/parish/Reveal'
import { ChurchStructuredData } from '@/components/parish/ChurchStructuredData'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

const fallbackDescription =
  "Welcome to Martyrs' of Uganda Catholic Church in Mamprobi, Accra, Ghana. Join our Catholic community for Holy Mass, prayer, sacraments, parish activities, fellowship and service."

export async function generateMetadata(): Promise<Metadata> {
  const page = await getParishPage('home')

  const title = page?.title
    ? `${page.title}${page.accent ? ` ${page.accent}` : ''}`
    : 'Catholic Church in Mamprobi, Accra'

  const description = (
    page?.introduction || fallbackDescription
  )
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160)

  return {
    title,
    description,
    alternates: {
      canonical: '/',
    },
    keywords: [
      "Martyrs' of Uganda Catholic Church",
      'Catholic Church Mamprobi',
      'Catholic Church Accra Ghana',
      'Catholic Mass times Mamprobi',
      'Sunday Mass Accra',
      'Catholic parish Ghana',
      'Catholic sacraments Accra',
      'Catholic prayer and worship',
      'Uganda Martyrs Catholic Church',
      'Catholic community Mamprobi',
    ],
    openGraph: {
      type: 'website',
      locale: 'en_GH',
      url: siteUrl,
      siteName: parishName,
      title: `${title} | ${parishName}`,
      description,
      images: [
        {
          url: `${siteUrl}/Uganda-Martyrs.jpg`,
          width: 1200,
          height: 630,
          alt: "Martyrs' of Uganda Catholic Church",
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${parishName}`,
      description,
      images: [`${siteUrl}/Uganda-Martyrs.jpg`],
    },
  }
}

export default async function HomePage() {
  const page = await getParishPage('home')

  return (
    <>
      <ChurchStructuredData />

      {/* HERO SECTION */}
      <Reveal>
        <section className="relative min-h-[620px] p-2 sm:p-3">
          <div className="relative flex min-h-[620px] overflow-hidden rounded-[22px] sm:min-h-[690px] sm:rounded-[30px] lg:min-h-[740px]">
            <Image
              src="/Uganda-Martyrs.jpg"
              alt="The Uganda Martyrs"
              fill
              priority
              sizes="100vw"
              className="hero-image object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#160f0c]/75 via-[#160f0c]/40 to-[#160f0c]/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

            <div className="relative z-10 flex w-full flex-col justify-end px-6 pb-12 pt-28 text-white sm:px-10 sm:pb-16 lg:px-16 lg:pb-20">
              <div className="mb-auto flex items-center gap-3 text-[10px] uppercase tracking-[.22em] text-white/80 sm:text-xs">
                <span className="h-px w-8 bg-white/60" />
                {page?.eyebrow || 'Welcome home'}
              </div>

              <div className="max-w-3xl">
                <p className="mb-5 max-w-xl font-serif text-sm italic leading-7 text-white/90 sm:text-base">
                  {page?.introduction ||
                    'A Catholic community in Mamprobi, Accra, gathered in faith, prayer and service.'}
                </p>

                <h1 className="max-w-3xl font-serif text-[clamp(2.8rem,6vw,5.7rem)] leading-[.94] tracking-[-.045em]">
                  {page?.title || 'Faith. Hope.'}
                  <br />
                  <span className="text-[#e9bd93]">
                    {page?.accent || 'Community.'}
                  </span>
                </h1>

                <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                  <Link
                    href="/liturgies"
                    className="group flex items-center gap-3 rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#231f1b] transition hover:bg-[#f0d8bf] sm:text-sm"
                  >
                    Join us this Sunday
                    <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <span className="text-xs leading-6 text-white/85 sm:text-sm">
                    Sunday Mass: 7:00 am and 9:30 am.
                    <br />
                    Mamprobi, Accra · Everyone is welcome.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* TODAY'S CATHOLIC DAY */}
      <Reveal>
        <TodayCatholicDay />
      </Reveal>

      {/* OUR PARISH */}
      <Reveal>
        <section className="section-shell py-20 sm:py-28 lg:py-36">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="eyebrow">A home of faith · Mamprobi, Accra</p>

              <h2 className="mt-6 max-w-xl font-serif text-[clamp(2.8rem,5vw,5rem)] leading-[1.02] tracking-[-.04em]">
                More than a church.
                <span className="block italic text-[#8b2635]">
                  A family in Christ.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-8 text-current/65">
                {page?.body ||
                  'We are a Catholic parish community rooted in faith, united in prayer and committed to serving God and one another. Whether you are new to the Church or have been part of our parish for years, you have a place here.'}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#8b2635] px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#6f1d2a] hover:shadow-xl"
                >
                  Discover our parish
                  <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <span className="text-xs uppercase tracking-[.16em] text-current/45">
                  Faith · Fellowship · Service
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl pb-12 pr-5 sm:pb-14 sm:pr-8">
              <div className="absolute -right-1 top-5 h-[85%] w-[85%] rounded-[2rem] border border-[#8b2635]/35" />

              <div className="absolute -left-4 bottom-4 h-32 w-32 rounded-full bg-[#ae8751]/15 blur-3xl sm:h-48 sm:w-48" />

              <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] bg-[#282019] shadow-2xl sm:min-h-[550px]">
                <Image
                  src="/our-lady-mary-statue.jpg"
                  alt="Statue of Our Lady Mary"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-1000 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10">
                  <p className="text-xs uppercase tracking-[.22em] text-[#e5c28e]">
                    Our parish mission
                  </p>

                  <h3 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
                    Growing in faith.
                    <span className="block italic text-[#e5c28e]">
                      Living in love.
                    </span>
                  </h3>

                  <p className="mt-5 max-w-sm text-sm leading-7 text-white/80">
                    Called to worship, welcome, encourage and serve our neighbours
                    through the love of Jesus Christ.
                  </p>

                  <p className="mt-6 text-[10px] uppercase tracking-[.2em] text-white/60">
                    Martyrs' of Uganda Catholic Church
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-1 right-0 h-32 w-32 overflow-hidden rounded-2xl border-4 border-[#eee7dc] shadow-2xl transition duration-500 hover:-translate-y-2 sm:h-44 sm:w-44">
                <Image
                  src="/communion-bible-chalice.jpg"
                  alt="Bible and chalice representing Holy Communion"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* WORSHIP AND MASS SCHEDULE */}
      <Reveal>
        <section className="section-shell py-20 sm:py-28 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-20">
            <div>
              <p className="eyebrow">Worship with us</p>

              <h2 className="mt-5 max-w-lg font-serif text-[clamp(2.8rem,5vw,5rem)] leading-[1.02] tracking-tight">
                Come to the
                <span className="block italic text-[#8b2635]">
                  table of the Lord.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-current/60">
                Join our parish family in celebrating the Eucharist, growing in
                faith and finding strength in God's presence.
              </p>

              <Link
                href="/liturgies"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#8b2635] px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#6f1d2a] hover:shadow-xl"
              >
                Mass and sacraments
                <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <article className="group overflow-hidden rounded-[1.8rem] bg-[#eee5d9] text-[#282019] shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <div className="relative h-48 overflow-hidden sm:h-56">
                  <Image
                    src="/eucharistic-monstrance.jpg"
                    alt="The Eucharist displayed in a monstrance"
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                  <span className="absolute bottom-5 left-6 rounded-full border border-white/30 bg-black/25 px-4 py-2 text-[10px] font-semibold uppercase tracking-[.2em] text-white backdrop-blur-md">
                    Every Sunday
                  </span>
                </div>

                <div className="p-7 sm:p-8">
                  <h3 className="font-serif text-3xl">Sunday Mass</h3>
                  <p className="mt-2 text-xs text-[#282019]/55">
                    Join us for the celebration of the Eucharist.
                  </p>

                  <div className="mt-6 space-y-3">
                    <div className="flex items-center justify-between rounded-xl bg-white/75 p-4 transition hover:bg-white">
                      <div>
                        <p className="text-[10px] uppercase tracking-[.15em] text-[#282019]/50">
                          First Mass
                        </p>
                        <p className="mt-1 text-2xl font-semibold">7:00 am</p>
                      </div>
                      <span className="font-serif text-2xl text-[#8b2635]">01</span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-white/75 p-4 transition hover:bg-white">
                      <div>
                        <p className="text-[10px] uppercase tracking-[.15em] text-[#282019]/50">
                          Second Mass
                        </p>
                        <p className="mt-1 text-2xl font-semibold">9:30 am</p>
                      </div>
                      <span className="font-serif text-2xl text-[#8b2635]">02</span>
                    </div>
                  </div>
                </div>
              </article>

              <article className="group overflow-hidden rounded-[1.8rem] bg-[#282019] text-[#f5f0e8] shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <div className="relative h-48 overflow-hidden sm:h-56">
                  <Image
                    src="/holy-communion.jpg"
                    alt="Holy Communion during the celebration of Mass"
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                  <span className="absolute bottom-5 left-6 rounded-full border border-white/30 bg-black/25 px-4 py-2 text-[10px] font-semibold uppercase tracking-[.2em] text-white backdrop-blur-md">
                    During the week
                  </span>
                </div>

                <div className="p-7 sm:p-8">
                  <h3 className="font-serif text-3xl">Weekday Mass</h3>
                  <p className="mt-2 text-xs text-white/50">
                    Make time for prayer and daily worship.
                  </p>

                  <div className="mt-6 space-y-4 text-sm">
                    <div className="border-b border-white/15 pb-3">
                      <p className="text-white/50">
                        Monday, Wednesday & Thursday
                      </p>
                      <p className="mt-1 text-2xl font-semibold">6:00 am</p>
                    </div>

                    <div className="border-b border-white/15 pb-3">
                      <p className="text-white/50">Tuesday & Friday</p>
                      <p className="mt-1 text-2xl font-semibold">6:30 pm</p>
                    </div>

                    <div>
                      <p className="text-white/50">Saturday</p>
                      <p className="mt-1 text-2xl font-semibold">6:30 am</p>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </Reveal>

      {/* FIND YOUR PLACE */}
      <Reveal>
        <section className="bg-[#221e1a] py-24 text-[#f5f0e8] dark:bg-[#ebe3d7] dark:text-[#201d19] sm:py-32">
          <div className="section-shell">
            <p className="eyebrow text-[#d69e7b]">Find your place</p>

            <div className="mb-12 mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <h2 className="max-w-3xl font-serif text-[clamp(2.8rem,6vw,5.5rem)] leading-[.98] tracking-tight">
                Faith is lived
                <span className="block italic text-[#d69e7b]">
                  together.
                </span>
              </h2>

              <p className="max-w-sm text-sm leading-7 text-current/60">
                Discover the many ways to worship, connect, grow and serve
                within our parish family.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  number: '01',
                  title: 'Ministries',
                  body: 'Share your gifts through music, service, hospitality and parish life.',
                  href: '/ministries',
                  symbol: '♫',
                  image: '/sacred-heart-jesus-statue.jpg',
                },
                {
                  number: '02',
                  title: 'Sacraments',
                  body: 'Discover the sacred signs of grace at the heart of Catholic life.',
                  href: '/sacraments',
                  symbol: '✝',
                  image: null,
                },
                {
                  number: '03',
                  title: 'Prayer corner',
                  body: 'Make room for daily prayer, reflection and time with God.',
                  href: '/prayer',
                  symbol: '☼',
                  image: '/assumption-of-mary.jpg',
                },
                {
                  number: '04',
                  title: 'Parish calendar',
                  body: 'Stay connected with feast days, celebrations and parish gatherings.',
                  href: '/calendar',
                  symbol: '✧',
                  image: null,
                },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 140}>
                  <Link
                    href={item.href}
                    className="group flex min-h-[390px] flex-col overflow-hidden rounded-[1.8rem] border border-white/15 bg-white/[.035] transition duration-300 hover:-translate-y-2 hover:bg-white/[.09] dark:border-black/10 dark:bg-black/[.025] dark:hover:bg-black/[.07]"
                  >
                    {item.image ? (
                      <div className="relative h-44 overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                      </div>
                    ) : (
                      <div className="flex h-44 items-center justify-center bg-[#d69e7b]/10">
                        <span className="font-serif text-7xl text-[#d69e7b]/70">
                          {item.symbol}
                        </span>
                      </div>
                    )}

                    <div className="flex flex-1 flex-col p-7 sm:p-8">
                      <div className="flex items-center justify-between">
                        <span className="text-xs tracking-[.2em] text-[#d69e7b]">
                          {item.number}
                        </span>

                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-current/20 font-serif text-xl transition group-hover:border-[#d69e7b] group-hover:bg-[#d69e7b] group-hover:text-[#221e1a]">
                          {item.symbol}
                        </span>
                      </div>

                      <div className="mt-auto pt-7">
                        <h3 className="font-serif text-3xl">{item.title}</h3>

                        <p className="mt-4 min-h-[72px] text-sm leading-6 text-current/60">
                          {item.body}
                        </p>

                        <div className="mt-6 flex items-center justify-between border-t border-current/15 pt-5 text-xs font-semibold">
                          <span>Explore more</span>
                          <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* FINAL WELCOME SECTION */}
      <Reveal>
        <section className="section-shell pb-24 sm:pb-32">
          <div className="grid gap-8 overflow-hidden rounded-[2rem] bg-[#e3d6c4] p-8 text-[#241f1b] sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="eyebrow">You are welcome here</p>

              <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">
                Take your next step in faith.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 opacity-65">
                Whether you are visiting for the first time, returning to the
                Church, or looking for a community to serve with, there is a
                place for you.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-[#8b2635] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#6f1d2a]"
              >
                Plan a visit
              </Link>

              <Link
                href="/donate"
                className="rounded-full border border-[#241f1b]/20 px-6 py-3 text-sm font-semibold transition hover:bg-[#241f1b] hover:text-white"
              >
                Support the parish
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  )
}
