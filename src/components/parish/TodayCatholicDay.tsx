
import Link from 'next/link'
import { getTodayLiturgicalDay } from '@/lib/liturgical-calendar'
import type { LiturgicalDay } from '@/lib/liturgical-calendar'

type CalendarDay = LiturgicalDay & {
  is_vigil_mass?: boolean
  readings?: {
    first_reading?: string
    responsorial_psalm?: string
    second_reading?: string
    gospel?: string
  }
}

const colorStyles: Record<string, { dot: string; label: string }> = {
  green: { dot: '#47794d', label: 'Green' },
  purple: { dot: '#79518f', label: 'Purple / Violet' },
  white: { dot: '#d9cba5', label: 'White' },
  red: { dot: '#a52e32', label: 'Red' },
  rose: { dot: '#d58b9b', label: 'Rose' },
}

export async function TodayCatholicDay() {
  let celebrations: CalendarDay[] = []

  try {
    celebrations = (await getTodayLiturgicalDay()) as CalendarDay[]
  } catch {
    return (
      <section className="section-shell py-8">
        <div className="mx-auto max-w-5xl rounded-2xl border border-current/10 p-6">
          <p className="eyebrow">Today's Catholic day</p>
          <h2 className="mt-2 font-serif text-2xl">
            The liturgical calendar is temporarily unavailable.
          </h2>
          <Link
            href="/calendar"
            className="mt-4 inline-block text-sm font-semibold text-[#8b2635] underline"
          >
            Explore the parish calendar
          </Link>
        </div>
      </section>
    )
  }

  const primary =
    celebrations
      .filter((day) => !day.is_vigil_mass)
      .sort((a, b) => b.grade - a.grade)[0] ?? celebrations[0]

  const today = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Africa/Accra',
  }).format(new Date())

  if (!primary) {
    return (
      <section className="section-shell py-8">
        <div className="mx-auto max-w-5xl rounded-2xl border border-current/10 p-6">
          <p className="eyebrow">Today's Catholic day</p>
          <h2 className="mt-2 font-serif text-2xl">{today}</h2>
          <p className="mt-3 text-sm text-current/60">
            No celebration details are currently available for today.
          </p>
        </div>
      </section>
    )
  }

  const season =
    primary.liturgical_season_lcl ||
    primary.liturgical_season?.replaceAll('_', ' ') ||
    'Liturgical calendar'

  const rank =
    primary.grade_display || primary.grade_lcl || 'Liturgical celebration'

  const color = primary.color?.[0] || 'green'
  const colorInfo = colorStyles[color] || colorStyles.green

  const readings = primary.readings

  const readingItems = [
    { label: 'First reading', reference: readings?.first_reading },
    { label: 'Responsorial psalm', reference: readings?.responsorial_psalm },
    { label: 'Second reading', reference: readings?.second_reading },
    { label: 'Gospel', reference: readings?.gospel },
  ].filter(
    (item): item is { label: string; reference: string } =>
      Boolean(item.reference),
  )

  return (
    <section className="section-shell py-9 sm:py-12">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-current/10 bg-[#eee6da] text-[#29221d] shadow-sm dark:bg-[#211d19] dark:text-[#f5f0e8]">
        <div className="grid lg:grid-cols-[1.05fr_.95fr]">

          {/* CELEBRATION DETAILS */}
          <div className="p-6 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-[#8b2635] dark:text-[#d9ad85]">
              Today in the Catholic Church
            </p>

            <p className="mt-4 text-sm text-current/55">
              {today}
            </p>

            <h2 className="mt-3 max-w-xl font-serif text-3xl leading-tight sm:text-4xl">
              {primary.name}
            </h2>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-[#8b2635]/10 px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#8b2635] dark:text-[#e8b99c]">
                {rank}
              </span>

              <span className="rounded-full bg-black/[.05] px-3 py-2 text-[11px] font-medium dark:bg-white/[.08]">
                {season}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <span
                className="h-3.5 w-3.5 rounded-full border border-black/10"
                style={{ backgroundColor: colorInfo.dot }}
              />
              <span className="text-sm text-current/65">
                Liturgical colour: {colorInfo.label}
              </span>
            </div>

            {primary.liturgical_year && (
              <p className="mt-2 text-xs text-current/55">
                Lectionary cycle: {primary.liturgical_year}
              </p>
            )}

            {primary.holy_day_of_obligation && (
              <p className="mt-4 inline-flex rounded-lg bg-[#8b2635]/10 px-3 py-2 text-xs font-semibold text-[#8b2635] dark:text-[#e8b99c]">
                Holy Day of Obligation
              </p>
            )}

            <Link
              href="/calendar"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#8b2635] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#6f1d2a]"
            >
              Explore the Catholic calendar
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* DAILY READINGS */}
          <div className="flex flex-col justify-center bg-[#e3d6c4] p-6 dark:bg-[#302923] sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-[#8b2635] dark:text-[#d9ad85]">
              The Word of God
            </p>

            <h3 className="mt-3 font-serif text-2xl">
              Today's readings
            </h3>

            {readingItems.length > 0 ? (
              <div className="mt-5 space-y-3">
                {readingItems.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-current/10 pb-3"
                  >
                    <p className="text-[10px] uppercase tracking-wider text-current/50">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold">
                      {item.reference}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm leading-6 text-current/60">
                Reading references are not available for this celebration.
                Please consult the parish missal for today's readings.
              </p>
            )}

            {celebrations.length > 1 && (
              <p className="mt-4 text-[11px] text-current/50">
                {celebrations.length} liturgical entries returned for today.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
