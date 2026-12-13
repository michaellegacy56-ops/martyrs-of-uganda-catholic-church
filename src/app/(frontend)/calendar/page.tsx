
import type { Metadata } from 'next'
import { PageHero } from '@/components/parish/PageHero'
import { CalendarExperience } from '@/components/parish/CalendarExperience'
import { Reveal } from '@/components/parish/Reveal'
import { getCalendarEntries, getParishPage } from '@/lib/parish-data'
import { getLiturgicalCalendar } from '@/lib/liturgical-calendar'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

const fallbackDescription =
  "Explore the Catholic liturgical calendar and parish events at Martyrs' of Uganda Catholic Church in Mamprobi, Accra. Follow Catholic seasons, feast days, solemnities and saints."

export async function generateMetadata(): Promise<Metadata> {
  const page = await getParishPage('calendar')

  const pageTitle = page?.title
    ? `${page.title}${page.accent ? ` ${page.accent}` : ''}`
    : 'Catholic Liturgical Calendar & Parish Events'

  const description = (
    page?.introduction || fallbackDescription
  )
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160)

  return {
    title: pageTitle,
    description,

    alternates: {
      canonical: '/calendar',
    },

    keywords: [
      'Catholic liturgical calendar Ghana',
      'Catholic feast days',
      'Catholic solemnities and saints',
      'Catholic liturgical seasons',
      'Catholic parish calendar Accra',
      'Church events Mamprobi',
      'Catholic calendar 2026',
      'Catholic calendar 2027',
      "Martyrs' of Uganda Catholic Church",
    ],

    openGraph: {
      type: 'website',
      locale: 'en_GH',
      url: `${siteUrl}/calendar`,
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
