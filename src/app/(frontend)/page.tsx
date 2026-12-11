
import Image from 'next/image'
import Link from 'next/link'
import { Arrow } from '@/components/parish/Icons'
import { getEvents, getLiturgies, getParishPage } from '@/lib/parish-data'
import { MediaImage } from '@/components/parish/MediaImage'

export default async function HomePage() {
  const [page, events, liturgies] = await Promise.all([
    getParishPage('home'),
    getEvents(),
    getLiturgies(),
  ])

  const featured = events.slice(0, 3)

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[620px] p-2 sm:p-3">
        <div className="relative flex min-h-[620px] overflow-hidden rounded-[22px] sm:min-h-[690px] sm:rounded-[30px] lg:min-h-[740px]">
          <Image
            src="/Uganda-Martyrs.jpg"
            alt="The Uganda Martyrs"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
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

      {/* OUR PARISH */}
      <section className="section-shell py-20 sm:py-28 lg:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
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
                className="group inline-flex items-center gap-3 rounded-full bg-[#8b2635] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#6f1d2a]"
              >
                Discover our parish
                <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <span className="text-xs uppercase tracking-[.16em] text-current/45">
                Faith · Fellowship · Service
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-3 -top-3 h-full w-full rounded-[2rem] border border-[#8b2635]/25 sm:-right-5 sm:-top-5" />

            <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[2rem] bg-[#eee5d9] p-8 text-[#282019] sm:min-h-[470px] sm:p-12">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[.22em] text-[#8b2635]">
                  Our parish mission
                </span>
                <span className="text-3xl text-[#8b2635]">✝</span>
              </div>

              <div>
                <p className="font-serif text-4xl leading-tight sm:text-5xl">
                  Growing in faith.
                  <br />
                  <span className="italic text-[#8b2635]">
                    Living in love.
                  </span>
                </p>

                <div className="mt-8 h-px w-16 bg-[#8b2635]/40" />

                <p className="mt-5 max-w-sm text-sm leading-7 text-[#282019]/65">
                  Called to worship, welcome, encourage and serve our
                  neighbours through the love of Jesus Christ.
                </p>
              </div>

              <p className="text-[10px] uppercase tracking-[.2em] text-[#282019]/45">
                Martyrs' of Uganda Catholic Church
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WORSHIP AND MASS SCHEDULE */}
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
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#8b2635] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#6f1d2a]"
            >
              Mass and sacraments
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-[1.8rem] bg-[#eee5d9] p-7 text-[#282019] sm:p-9">
              <span className="text-xs uppercase tracking-[.2em] text-[#8b2635]">
                Every Sunday
              </span>

              <h3 className="mt-8 font-serif text-3xl">Sunday Mass</h3>

              <div className="mt-6 space-y-3">
                <div className="rounded-xl bg-white/70 p-4">
                  <p className="text-xs text-[#282019]/50">First Mass</p>
                  <p className="mt-1 text-xl font-semibold">7:00 am</p>
                </div>

                <div className="rounded-xl bg-white/70 p-4">
                  <p className="text-xs text-[#282019]/50">Second Mass</p>
                  <p className="mt-1 text-xl font-semibold">9:30 am</p>
                </div>
              </div>
            </article>

            <article className="rounded-[1.8rem] bg-[#282019] p-7 text-[#f5f0e8] sm:p-9">
              <span className="text-xs uppercase tracking-[.2em] text-[#d69e7b]">
                During the week
              </span>

              <h3 className="mt-8 font-serif text-3xl">Weekday Mass</h3>

              <div className="mt-6 space-y-3 text-sm">
                <div className="border-b border-white/15 pb-3">
                  <p className="text-white/50">
                    Monday, Wednesday & Thursday
                  </p>
                  <p className="mt-1 text-lg font-semibold">6:00 am</p>
                </div>

                <div className="border-b border-white/15 pb-3">
                  <p className="text-white/50">Tuesday & Friday</p>
                  <p className="mt-1 text-lg font-semibold">6:30 pm</p>
                </div>

                <div>
                  <p className="text-white/50">Saturday</p>
                  <p className="mt-1 text-lg font-semibold">6:30 am</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FIND YOUR PLACE */}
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
              },
              {
                number: '02',
                title: 'Sacraments',
                body: 'Discover the sacred signs of grace at the heart of Catholic life.',
                href: '/sacraments',
                symbol: '✝',
              },
              {
                number: '03',
                title: 'Prayer corner',
                body: 'Make room for daily prayer, reflection and time with God.',
                href: '/prayer',
                symbol: '☼',
              },
              {
                number: '04',
                title: 'Parish calendar',
                body: 'Stay connected with feast days, celebrations and parish gatherings.',
                href: '/calendar',
                symbol: '✧',
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex min-h-[330px] flex-col rounded-[1.8rem] border border-white/15 bg-white/[.035] p-7 transition duration-300 hover:-translate-y-2 hover:bg-white/[.09] dark:border-black/10 dark:bg-black/[.025] dark:hover:bg-black/[.07] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[.2em] text-[#d69e7b]">
                    {item.number}
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-current/20 font-serif text-2xl transition group-hover:border-[#d69e7b] group-hover:bg-[#d69e7b] group-hover:text-[#221e1a]">
                    {item.symbol}
                  </span>
                </div>

                <div className="mt-auto">
                  <h3 className="font-serif text-3xl">{item.title}</h3>

                  <p className="mt-4 min-h-[72px] text-sm leading-6 text-current/60">
                    {item.body}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-current/15 pt-5 text-xs font-semibold">
                    <span>Explore more</span>
                    <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PARISH EVENTS */}
      <section className="section-shell py-24 sm:py-32">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Life in our parish</p>

            <h2 className="mt-5 font-serif text-[clamp(2.8rem,6vw,5.5rem)] leading-[.98] tracking-tight">
              Gather with{' '}
              <span className="italic text-[#8b2635]">us.</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-current/60">
              From celebrations and special liturgies to moments of
              fellowship, there is always a reason to come together.
            </p>
          </div>

          <Link
            href="/events"
            className="inline-flex items-center gap-3 self-start rounded-full border border-current/20 px-6 py-3 text-sm font-semibold transition hover:border-[#8b2635] hover:text-[#8b2635] sm:self-auto"
          >
            Explore all events
            <Arrow className="h-4 w-4" />
          </Link>
        </div>

        {featured.length ? (
          <div className="grid gap-5 md:grid-cols-3">
            {featured.map((event, index) => (
              <Link
                href={`/events/${event.slug}`}
                key={event.id}
                className="group"
              >
                <article className="relative min-h-[420px] overflow-hidden rounded-[1.8rem] bg-[#282019]">
                  <MediaImage media={event.previewImage} alt={event.title} />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/10 transition duration-500 group-hover:from-black/95" />

                  <div className="absolute left-6 top-6 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-xs text-white backdrop-blur-sm">
                    Event 0{index + 1}
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                    <p className="text-[10px] uppercase tracking-[.18em] text-white/65">
                      {event.category} · {event.temporalStatus}
                    </p>

                    <h3 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
                      {event.title}
                    </h3>

                    <div className="mt-6 flex items-center gap-3 text-xs font-semibold">
                      Discover event
                      <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-[1.8rem] border border-current/15 px-6 py-16 text-center">
            <p className="font-serif text-3xl">
              Our parish calendar is growing.
            </p>

            <p className="mt-3 text-sm text-current/55">
              Parish events and announcements will appear here when published.
            </p>

            <Link
              href="/events"
              className="mt-6 inline-flex text-sm font-semibold text-[#8b2635]"
            >
              Visit events
              <Arrow className="ml-2 h-4 w-4" />
            </Link>
          </div>
        )}
      </section>

      {/* FINAL WELCOME SECTION */}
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
              className="rounded-full bg-[#8b2635] px-6 py-3 text-sm font-semibold text-white"
            >
              Plan a visit
            </Link>

            <Link
              href="/donate"
              className="rounded-full border border-[#241f1b]/20 px-6 py-3 text-sm font-semibold"
            >
              Support the parish
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
