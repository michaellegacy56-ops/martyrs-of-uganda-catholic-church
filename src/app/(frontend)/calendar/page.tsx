
import { PageHero } from '@/components/parish/PageHero'
import { CalendarExperience } from '@/components/parish/CalendarExperience'
import { Reveal } from '@/components/parish/Reveal'
import { getCalendarEntries, getParishPage } from '@/lib/parish-data'
import { getLiturgicalCalendar } from '@/lib/liturgical-calendar'

export default async function CalendarPage() {
  const currentYear = new Date().getUTCFullYear()

  const availableYears = [
    currentYear - 1,
    currentYear,
    currentYear + 1,
  ]

  const [page, entries, calendars] = await Promise.all([
    getParishPage('calendar'),
    getCalendarEntries(),
    Promise.all(
      availableYears.map(async (year) => {
        try {
          const result = await getLiturgicalCalendar(year)
          return result.litcal
        } catch {
          return []
        }
      }),
    ),
  ])

  const liturgicalDays = calendars.flat()

  return (
    <>
      <Reveal>
        <PageHero
          eyebrow={page?.eyebrow || 'The liturgical year'}
          title={page?.title || 'Sacred time.'}
          accent={page?.accent || 'Daily grace.'}
          intro={
            page?.introduction ||
            'Walk with the universal Church through seasons, solemnities, and saints.'
          }
        />
      </Reveal>

      {page?.body && (
        <Reveal delay={150}>
          <section className="section-shell pt-8">
            <p className="max-w-3xl text-sm leading-7 text-current/60">
              {page.body}
            </p>
          </section>
        </Reveal>
      )}

      <Reveal delay={200}>
        <CalendarExperience
          liturgicalDays={liturgicalDays}
          parishEntries={entries}
          availableYears={availableYears}
        />
      </Reveal>
    </>
  )
}
