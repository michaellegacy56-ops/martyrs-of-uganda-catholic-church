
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
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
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

  function hasCelebration(day: number) {
    const key = dateKey(new Date(Date.UTC(year, month, day)))
    return liturgicalDays.some((item) => item.date.slice(0, 10) === key)
  }

  function hasParishEvent(day: number) {
    const key = dateKey(new Date(Date.UTC(year, month, day)))
    return parishEntries.some((item) => item.date.slice(0, 10) === key)
  }

  return (
    <section className="section-shell py-8 sm:py-10">
      <div className="mx-auto max-w-5xl">

        {/* MONTH HEADER */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow">Catholic calendar</p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl">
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
              className="rounded-full border border-current/15 px-3 py-2 text-sm hover:bg-current/5 disabled:opacity-30"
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
              className="rounded-full border border-current/15 px-3 py-2 text-xs hover:bg-current/5"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => changeMonth(1)}
              disabled={!availableYears.includes(
                new Date(Date.UTC(year, month + 1, 1)).getUTCFullYear()
              )}
              className="rounded-full border border-current/15 px-3 py-2 text-sm hover:bg-current/5 disabled:opacity-30"
              aria-label="Next month"
            >
              →
            </button>
          </div>
        </div>

        {/* COMPACT CALENDAR */}
        <div className="overflow-hidden rounded-xl border border-current/10">
          <div className="grid grid-cols-7 border-b border-current/10 bg-current/[.03]">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div
                key={day}
                className="py-2 text-center text-[10px] font-semibold uppercase tracking-wider text-current/50"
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
                    className="min-h-11 border-b border-r border-current/10 bg-current/[.015] sm:min-h-14"
                  />
                )
              }

              const key = dateKey(new Date(Date.UTC(year, month, day)))
              const selected = selectedDate === key
              const today = dateKey(now) === key

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedDate(key)}
                  aria-pressed={selected}
                  className={`flex min-h-11 flex-col items-center justify-center gap-1 border-b border-r border-current/10 p-1 transition hover:bg-current/5 sm:min-h-14 ${
                    selected ? 'bg-[#8b2635]/10 ring-1 ring-inset ring-[#8b2635]' : ''
                  }`}
                >
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                    today
                      ? 'bg-[#8b2635] font-semibold text-white'
                      : selected
                        ? 'font-semibold text-[#8b2635] dark:text-[#e8b99c]'
                        : ''
                  }`}>
                    {day}
                  </span>

                  <span className="flex h-1.5 items-center gap-1">
                    {hasCelebration(day) && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c19a53]" />
                    )}
                    {hasParishEvent(day) && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8b2635]" />
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* LEGEND */}
        <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-current/55">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#c19a53]" />
            Catholic celebration
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#8b2635]" />
            Parish event
          </span>
        </div>

        {/* SELECTED DAY */}
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-current/10 p-5">
            <p className="eyebrow">Selected day</p>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl">
              {formatDate(`${selectedDate}T00:00:00Z`)}
            </h3>

            <div className="mt-5 space-y-4">
              {selectedLiturgicalDays.length > 0 ? (
                selectedLiturgicalDays.map((day) => {
                  const color = day.color?.[0] || 'green'

                  return (
                    <article key={day.event_key} className="flex gap-3 border-b border-current/10 pb-3 last:border-0">
                      <span
                        className="mt-1.5 h-3 w-3 shrink-0 rounded-full border border-black/10"
                        style={{ backgroundColor: colors[color] || colors.green }}
                      />
                      <div>
                        <h4 className="font-serif text-lg">{day.name}</h4>
                        <p className="mt-1 text-[10px] uppercase tracking-wider text-current/50">
                          {day.grade_display || day.grade_lcl}
                        </p>
                        {day.liturgical_season_lcl && (
                          <p className="mt-1 text-xs text-current/60">
                            {day.liturgical_season_lcl}
                          </p>
                        )}
                        {day.holy_day_of_obligation && (
                          <p className="mt-2 text-xs font-semibold text-[#8b2635]">
                            Holy Day of Obligation
                          </p>
                        )}
                      </div>
                    </article>
                  )
                })
              ) : (
                <p className="text-sm text-current/55">
                  No Catholic celebration details are available for this date.
                </p>
              )}
            </div>

            <div className="mt-5 border-t border-current/10 pt-4">
              <p className="eyebrow">Parish events</p>
              {selectedParishEntries.length > 0 ? (
                <div className="mt-3 space-y-3">
                  {selectedParishEntries.map((entry) => (
                    <article key={entry.id}>
                      <h4 className="font-serif text-lg">{entry.title}</h4>
                      {entry.description && (
                        <p className="mt-1 text-xs leading-5 text-current/55">
                          {entry.description}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-xs text-current/55">
                  No parish events published for this date.
                </p>
              )}
            </div>
          </div>

          {/* READINGS */}
          <div className="rounded-xl bg-[#eee6da] p-5 text-[#29221d] dark:bg-[#211d19] dark:text-[#f5f0e8]">
            <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#8b2635] dark:text-[#d9ad85]">
              The Word of God
            </p>
            <h3 className="mt-2 font-serif text-2xl">Daily readings</h3>

            {readingItems.length > 0 ? (
              <div className="mt-5 space-y-4">
                {readingItems.map((item) => (
                  <div key={item.label} className="border-b border-current/10 pb-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-current/50">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {item.reference}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm leading-6 text-current/60">
                Reading references are not available for this date.
              </p>
            )}
          </div>
        </div>

        <p className="mt-5 text-center text-[10px] leading-5 text-current/45">
          Catholic celebrations follow the General Roman Calendar. Parish
          events are managed through the parish administration.
        </p>
      </div>
    </section>
  )
}
