import Image from 'next/image'
import Link from 'next/link'
import { Arrow } from '@/components/parish/Icons'
import { getEvents, getLiturgies, getParishPage } from '@/lib/parish-data'
import { MediaImage } from '@/components/parish/MediaImage'

export default async function HomePage() {
  const [page, events, liturgies] = await Promise.all([getParishPage('home'), getEvents(), getLiturgies()])
  const featured = events.slice(0, 3)

  return (
    <>
     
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
          {page?.introduction || 'A Catholic community in Mamprobi, Accra, gathered in faith, prayer and service.'}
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


      <section className="section-shell grid gap-12 py-24 sm:py-32 lg:grid-cols-[.7fr_1.5fr] lg:gap-20">
        <p className="eyebrow">Our parish</p>
        <div><h2 className="max-w-4xl font-serif text-[clamp(2.5rem,5.5vw,5.7rem)] leading-[1.02] tracking-[-.04em]">{page?.body || 'A parish community rooted in the Catholic faith, growing through worship, prayer and service.'}</h2><Link href="/about" className="mt-10 inline-flex items-center gap-3 border-t border-current/15 pt-8 text-sm font-semibold">Discover our parish <Arrow className="h-5 w-5 text-[#8b2635]" /></Link></div>
      </section>

      <section className="section-shell py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:items-end">
          <div><p className="eyebrow">Worship with us</p><h2 className="mt-4 font-serif text-5xl leading-none sm:text-6xl">Come to the table.</h2></div>
          <div className="grid gap-3 sm:grid-cols-2">
            <article className="rounded-2xl border border-current/15 p-5"><h3 className="font-serif text-2xl">Sunday Mass</h3><div className="mt-4 space-y-2"><p className="rounded-lg bg-current/5 px-3 py-3 text-sm">First Mass — 7:00 am</p><p className="rounded-lg bg-current/5 px-3 py-3 text-sm">Second Mass — 9:30 am</p></div></article>
            <article className="rounded-2xl border border-current/15 p-5"><h3 className="font-serif text-2xl">Weekday Mass</h3><div className="mt-4 space-y-2"><p className="rounded-lg bg-current/5 px-3 py-3 text-sm">Mon, Wed & Thu — 6:00 am</p><p className="rounded-lg bg-current/5 px-3 py-3 text-sm">Tue & Fri — 6:30 pm</p><p className="rounded-lg bg-current/5 px-3 py-3 text-sm">Saturday — 6:30 am</p></div></article>
          </div>
        </div>
        <Link href="/liturgies" className="mt-8 inline-flex items-center gap-3 text-sm font-semibold">View Mass and sacrament information <Arrow className="h-4 w-4 text-[#8b2635]" /></Link>
      </section>

      <section className="bg-[#221e1a] py-24 text-[#f5f0e8] dark:bg-[#ebe3d7] dark:text-[#201d19] sm:py-32">
        <div className="section-shell">
          <p className="eyebrow text-[#d69e7b]">Find your place</p>
          <h2 className="mb-12 mt-5 max-w-3xl font-serif text-[clamp(2.8rem,6vw,6rem)] leading-[.95] tracking-[-.045em]">Faith is lived <span className="italic">together.</span></h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Ministries', 'Use your gifts in service, music, hospitality and parish life.', '/ministries'],
              ['Sacraments', 'Learn about the seven sacraments and how to prepare.', '/sacraments'],
              ['Prayer corner', 'Make time for daily prayer and reflection.', '/prayer'],
              ['Parish calendar', 'Follow celebrations, feast days and parish gatherings.', '/calendar'],
            ].map(([title, body, href], index) => <Link key={title} href={href} className="group rounded-[1.6rem] border border-white/15 p-6 transition hover:-translate-y-1 hover:bg-white/5 dark:border-black/10 dark:hover:bg-black/5"><span className="text-xs tracking-[.2em] text-[#d69e7b]">0{index + 1}</span><h3 className="mt-12 font-serif text-3xl">{title}</h3><p className="mt-4 min-h-16 text-sm leading-6 text-current/60">{body}</p><span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold">Explore <Arrow className="h-4 w-4 transition group-hover:translate-x-1" /></span></Link>)}
          </div>
        </div>
      </section>

      <section className="section-shell py-24 sm:py-32">
        <div className="mb-12 flex items-end justify-between gap-6"><div><p className="eyebrow">Parish life</p><h2 className="mt-5 font-serif text-[clamp(2.8rem,6vw,6rem)] leading-[.95] tracking-[-.045em]">Gather with <span className="italic">us.</span></h2></div><Link href="/events" className="text-sm font-semibold">All events →</Link></div>
        {featured.length ? <div className="grid gap-3 md:grid-cols-3">{featured.map(event => <Link href={`/events/${event.slug}`} key={event.id} className="group"><article className="relative min-h-[400px] overflow-hidden rounded-[1.8rem]"><MediaImage media={event.previewImage} alt={event.title} /><div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" /><div className="absolute inset-x-0 bottom-0 p-6 text-white"><p className="text-[10px] uppercase tracking-[.16em] text-white/55">{event.category} · {event.temporalStatus}</p><h3 className="mt-2 font-serif text-4xl leading-none">{event.title}</h3></div></article></Link>)}</div> : <p className="rounded-3xl border border-current/15 p-10 text-center text-current/55">Parish events and announcements will appear here when published.</p>}
      </section>

      <section className="section-shell pb-24 sm:pb-32"><div className="grid gap-8 overflow-hidden rounded-[2rem] bg-[#e3d6c4] p-8 text-[#241f1b] sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center"><div><p className="eyebrow">You are welcome here</p><h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">Take your next step in faith.</h2><p className="mt-4 max-w-2xl text-sm leading-7 opacity-65">Whether you are visiting for the first time, returning to the Church, or looking for a community to serve with, there is a place for you.</p></div><div className="flex flex-wrap gap-3"><Link href="/contact" className="rounded-full bg-[#8b2635] px-6 py-3 text-sm font-semibold text-white">Plan a visit</Link><Link href="/donate" className="rounded-full border border-[#241f1b]/20 px-6 py-3 text-sm font-semibold">Support the parish</Link></div></div></section>
    </>
  )
}
