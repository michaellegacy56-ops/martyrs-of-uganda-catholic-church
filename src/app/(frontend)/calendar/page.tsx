import { PageHero } from '@/components/parish/PageHero'
import { getCalendarEntries, getParishPage } from '@/lib/parish-data'

export default async function CalendarPage() {
  const [page, entries] = await Promise.all([getParishPage('calendar'), getCalendarEntries()])
  return (
    <>
      <PageHero eyebrow={page?.eyebrow || 'The liturgical year'} title={page?.title || 'Sacred time.'} accent={page?.accent || 'Daily grace.'} intro={page?.introduction || 'Walk with the universal Church through seasons, solemnities, and saints.'} />
      <section className="section-shell py-20 sm:py-28"><div className="mb-10"><p className="eyebrow">Catholic calendar</p><h2 className="mt-3 font-serif text-5xl sm:text-6xl">Feasts & seasons</h2><p className="mt-4 max-w-xl text-sm leading-6 text-current/55">{page?.body}</p></div>
        {entries.length ? <div className="divide-y divide-current/15 border-y border-current/15">{entries.map(entry => <article key={entry.id} className="grid gap-4 py-7 sm:grid-cols-[130px_1fr_auto] sm:items-center"><time className="text-xs uppercase tracking-[.15em] text-current/50">{new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(entry.date))}</time><div><h3 className="font-serif text-3xl">{entry.title}</h3>{entry.description && <p className="mt-2 text-sm leading-6 text-current/55">{entry.description}</p>}</div><span className={`liturgical-dot ${entry.liturgicalColor}`} title={`${entry.liturgicalColor} liturgical color`} /></article>)}</div> : <p className="rounded-3xl bg-current/5 p-10 text-center text-current/55">Calendar entries will appear here as they are published.</p>}
      </section>
    </>
  )
}
