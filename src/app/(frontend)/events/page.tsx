import Link from 'next/link'
import { Arrow } from '@/components/parish/Icons'
import { MediaImage } from '@/components/parish/MediaImage'
import { PageHero } from '@/components/parish/PageHero'
import { getEvents, getParishPage } from '@/lib/parish-data'

function EventCard({ event, featured = false }: { event: Awaited<ReturnType<typeof getEvents>>[number]; featured?: boolean }) {
  const date = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(event.startDate))
  return (
    <Link href={`/events/${event.slug}`} className={`event-preview group ${featured ? 'md:col-span-2' : ''}`}>
      <article className="relative min-h-[460px] overflow-hidden rounded-[1.8rem] bg-[#312b25] text-white">
        <MediaImage media={event.previewImage} alt={`${event.title} preview`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/10" />
        <div className="absolute inset-0 flex flex-col p-6">
          <div className="flex items-start justify-between"><span className="rounded-full bg-white/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[.14em] text-[#241f1b]">{event.temporalStatus}</span><span className="rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[10px] uppercase tracking-[.14em] backdrop-blur">{event.category}</span></div>
          <div className="mt-auto"><p className="text-xs uppercase tracking-[.13em] text-white/60">{date} · {event.location}</p><h3 className="mt-3 font-serif text-4xl leading-none sm:text-5xl">{event.title}</h3><p className="mt-4 max-w-lg text-sm leading-6 text-white/65">{event.summary}</p><span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em]">View pictures & videos <Arrow className="h-4 w-4 transition group-hover:translate-x-1" /></span></div>
        </div>
      </article>
    </Link>
  )
}

export default async function EventsPage() {
  const [page, events] = await Promise.all([getParishPage('events'), getEvents()])
  const present = events.filter(event => event.temporalStatus === 'present')
  const future = events.filter(event => event.temporalStatus === 'future')
  const past = events.filter(event => event.temporalStatus === 'past').reverse()

  return (
    <>
      <PageHero eyebrow={page?.eyebrow || 'Parish life'} title={page?.title || 'Gather. Grow.'} accent={page?.accent || 'Celebrate.'} intro={page?.introduction || 'Come deepen your faith, meet a friend, or offer your hands in service.'} />
      <section className="section-shell py-24 sm:py-32">
        <p className="eyebrow">Happening now</p><h2 className="mb-10 mt-4 font-serif text-5xl sm:text-6xl">Join us today.</h2>
        {present.length ? <div className="grid gap-3 md:grid-cols-2">{present.map(event => <EventCard key={event.id} event={event} featured />)}</div> : <p className="rounded-3xl bg-current/5 p-10 text-center text-current/55">No live events right now. See what is coming next.</p>}
      </section>
      <section className="bg-[#221e1a] py-24 text-[#f5f0e8] dark:bg-[#ebe3d7] dark:text-[#201d19] sm:py-32"><div className="section-shell"><p className="eyebrow text-[#d69e7b]">Future events</p><h2 className="mb-12 mt-4 font-serif text-5xl sm:text-6xl">Save the date.</h2>{future.length ? <div className="grid gap-3 md:grid-cols-2">{future.map(event => <EventCard key={event.id} event={event} />)}</div> : <p className="rounded-3xl border border-current/15 p-10 text-center text-current/55">Upcoming events will be published here.</p>}</div></section>
      <section className="section-shell py-24 sm:py-32"><p className="eyebrow">Past events gallery</p><h2 className="mt-4 font-serif text-5xl sm:text-6xl">Remembering <span className="italic text-[#9d6247]">together.</span></h2><p className="mb-12 mt-5 max-w-xl text-sm leading-6 text-current/55">Select an event to open its complete collection of photographs and videos.</p>{past.length ? <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{past.map(event => <EventCard key={event.id} event={event} />)}</div> : <p className="rounded-3xl bg-current/5 p-10 text-center text-current/55">Past event galleries will appear here.</p>}</section>
    </>
  )
}
