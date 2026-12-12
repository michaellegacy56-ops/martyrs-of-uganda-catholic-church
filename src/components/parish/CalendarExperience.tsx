
'use client'

import { useMemo, useState } from 'react'

type LiturgicalDay = {
  event_key: string
  name: string
  date: string
  grade: number
  grade_lcl: string
  grade_display?: string | null
  color?: string[]
  liturgical_season_lcl?: string
  liturgical_season?: string
  holy_day_of_obligation?: boolean
  is_vigil_mass?: boolean
  readings?: {
    first_reading?: string
    responsorial_psalm?: string
    second_reading?: string
    gospel?: string
  }
}

type ParishEntry = {
  id: string | number
  title: string
  date: string
  description?: string | null
  liturgicalColor?: string | null
}

const colors: Record<string, string> = {
  green: '#47794d',
  purple: '#79518f',
  white: '#d9cba5',
  red: '#a52e32',
  rose: '#d58b9b',
}

const months = [
  'January', 'February', 'March', 'April',
  'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December',
]

function dateKey(date: Date) {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(value))
}

export function CalendarExperience({
  liturgicalDays,
  parishEntries,
  availableYears,
}: {
  liturgicalDays: LiturgicalDay[]
  parishEntries: ParishEntry[]
  availableYears: number[]
}) {
  const now = new Date()
  const [month, setMonth] = useState(now.getUTCMonth())
  const [year, setYear] = useState(now.getUTCFullYear())
  const [selectedDate, setSelectedDate] = useState(dateKey(now))

  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay()

  const calendarCells = useMemo(
    () => [
      ...Array(firstWeekday).fill(null),
      ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
    ],
    [firstWeekday, daysInMonth],
  )

  const selectedLiturgicalDays = liturgicalDays
    .filter((day) => day.date.slice(0, 10) === selectedDate)
    .sort((a, b) => b.grade - a.grade)

  const selectedParishEntries = parishEntries.filter(
    (entry) => entry.date.slice(0, 10) === selectedDate,
  )

  const primary = selectedLiturgicalDays.find((day) => !day.is_vigil_mass)
    || selectedLiturgicalDays[0]

  const readings = primary?.readings

  const readingItems = [
    { label: 'First reading', reference: readings?.first_reading },
    { label: 'Responsorial psalm', reference: readings?.responsorial_psalm },
    { label: 'Second reading', reference: readings?.second_reading },
    { label: 'Gospel', reference: readings?.gospel },
  ].filter((item) => item.reference)

  function changeMonth(direction: number) {
    const next = new Date(Date.UTC(year, month + direction, 1))
    const nextYear = next.getUTCFullYear()

    if (!availableYears.includes(nextYear)) return

    setYear(nextYear)
    setMonth(next.getUTCMonth())
    setSelectedDate(dateKey(next))
  }

  function hasCelebration(dayNumber: number) {
    const key = dateKey(new Date(Date.UTC(year, month, dayNumber)))
    return liturgicalDays.some((day) => day.date.slice(0, 10) === key)
  }

  function hasParishEvent(dayNumber: number) {
    const key = dateKey(new Date(Date.UTC(year, month, dayNumber)))
    return parishEntries.some((entry) => entry.date.slice(0, 10) === key)
  }

  return (
    <section className="section-shell py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">

        {/* MONTH NAVIGATION */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">The Church's year</p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl">
              {months[month]} {year}
            </h2>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              disabled={!availableYears.includes(
                new Date(Date.UTC(year, month - 1, 1)).getUTCFullYear()
              )}
              className="rounded-full border border-current/15 px-5 py-3 text-sm transition hover:bg-current/5 disabled:opacity-30"
              aria-label="Previous month"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => {
                setYear(now.getUTCFullYear())
                setMonth(now.getUTCMonth())
                setSelectedDate(dateKey(now))
              }}
              className="rounded-full border border-current/15 px-5 py-3 text-sm transition hover:bg-current/5"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => changeMonth(1)}
              disabled={!availableYears.includes(
                new Date(Date.UTC(year, month + 1, 1)).getUTCFullYear()
              )}
              className="rounded-full border border-current/15 px-5 py-3 text-sm transition hover:bg-current/5 disabled:opacity-30"
              aria-label="Next month"
            >
              →
            </button>
          </div>
        </div>

        {/* CALENDAR GRID */}
        <div className="overflow-hidden rounded-2xl border border-current/10">
          <div className="grid grid-cols-7 border-b border-current/10 bg-current/[.03]">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div
                key={day}
                className="py-3 text-center text-[10px] font-semibold uppercase tracking-wider text-current/50 sm:text-xs"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {calendarCells.map((day, index) => {
              if (!day) {
                return (
                  <div
                    key={`empty-${index}`}
                    className="min-h-16 border-b border-r border-current/10 bg-current/[.015] sm:min-h-24"
                  />
                )
              }

              const key = dateKey(new Date(Date.UTC(year, month, day)))
              const selected = selectedDate === key
              const today = dateKey(now) === key
              const celebration = hasCelebration(day)
              const parishEvent = hasParishEvent(day)

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedDate(key)}
                  aria-pressed={selected}
                  className={`relative flex min-h-16 flex-col items-center justify-start border-b border-r border-current/10 p-2 transition hover:bg-current/5 sm:min-h-24 sm:p-3 ${
                    selected ? 'bg-[#8b2635]/10 ring-1 ring-inset ring-[#8b2635]' : ''
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs sm:h-8 sm:w-8 sm:text-sm ${
                      today
                        ? 'bg-[#8b2635] font-semibold text-white'
                        : selected
                          ? 'font-semibold text-[#8b2635] dark:text-[#e8b99c]'
                          : 'text-current'
                    }`}
                  >
                    {day}
                  </span>

                  <span className="mt-2 flex items-center gap-1.5">
                    {celebration && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c19a53]" />
                    )}
                    {parishEvent && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8b2635]" />
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* LEGEND */}
        <div className="mt-4 flex flex-wrap gap-5 text-xs text-current/55">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#c19a53]" />
            Catholic celebration
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#8b2635]" />
            Parish event
          </span>
        </div>

        {/* SELECTED DAY DETAILS */}
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-current/10 p-6 sm:p-8">
            <p className="eyebrow">Selected day</p>
            <h3 className="mt-3 font-serif text-2xl sm:text-3xl">
              {formatDate(`${selectedDate}T00:00:00Z`)}
            </h3>

            <div className="mt-6 space-y-5">
              {selectedLiturgicalDays.length > 0 ? (
                selectedLiturgicalDays.map((day) => {
                  const color = day.color?.[0] || 'green'

                  return (
                    <article
                      key={day.event_key}
                      className="border-b border-current/10 pb-4 last:border-0"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className="mt-2 h-3 w-3 shrink-0 rounded-full border border-black/10"
                          style={{ backgroundColor: colors[color] || colors.green }}
                        />
                        <div>
                          <h4 className="font-serif text-xl">
                            {day.name}
                          </h4>
                          <p className="mt-1 text-xs uppercase tracking-wider text-current/50">
                            {day.grade_display || day.grade_lcl}
                          </p>
                          {day.liturgical_season_lcl && (
                            <p className="mt-2 text-sm text-current/60">
                              {day.liturgical_season_lcl}
                            </p>
                          )}
                          {day.holy_day_of_obligation && (
                            <p className="mt-2 text-xs font-semibold text-[#8b2635]">
                              Holy Day of Obligation
                            </p>
                          )}
                        </div>
                      </div>
                    </article>
                  )
                })
              ) : (
                <p className="text-sm leading-7 text-current/55">
                  No Catholic celebration details are available for this date.
                </p>
              )}
            </div>

            <div className="mt-6 border-t border-current/10 pt-5">
              <p className="eyebrow">Parish events</p>
              {selectedParishEntries.length > 0 ? (
                <div className="mt-4 space-y-4">
                  {selectedParishEntries.map((entry) => (
                    <article key={entry.id}>
                      <h4 className="font-serif text-xl">{entry.title}</h4>
                      {entry.description && (
                        <p className="mt-2 text-sm leading-6 text-current/55">
                          {entry.description}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-current/55">
                  No parish events have been published for this date.
                </p>
              )}
            </div>
          </div>

          {/* SCRIPTURE READINGS */}
          <div className="rounded-2xl bg-[#eee6da] p-6 text-[#29221d] dark:bg-[#211d19] dark:text-[#f5f0e8] sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#8b2635] dark:text-[#d9ad85]">
              The Word of God
            </p>
            <h3 className="mt-3 font-serif text-3xl">
              Daily readings
            </h3>

            {readingItems.length > 0 ? (
              <div className="mt-6 space-y-5">
                {readingItems.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-current/10 pb-4"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-current/50">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm font-semibold">
                      {item.reference}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-5 text-sm leading-7 text-current/60">
                Select a date with available readings to see its Scripture references.
              </p>
            )}
          </div>
        </div>

        <p className="mt-7 text-center text-xs leading-6 text-current/45">
          Liturgical celebrations follow the General Roman Calendar. Parish
          celebrations are added and managed through the parish administration.
        </p>
      </div>
    </section>
  )
}
