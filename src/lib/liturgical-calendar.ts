
import 'server-only'

const API_URL = 'https://litcal.johnromanodorazio.com/api/v5'

export type LiturgicalDay = {
  event_key: string
  name: string
  date: string
  year: number
  month: number
  day: number
  color: string[]
  color_lcl?: string[]
  grade: number
  grade_lcl: string
  grade_display?: string | null
  liturgical_year?: string
  liturgical_season?: string
  liturgical_season_lcl?: string
  psalter_week?: number
  holy_day_of_obligation?: boolean
}

type LiturgicalCalendarResponse = {
  litcal: LiturgicalDay[]
  settings: {
    year: number
    locale: string
    year_type: string
  }
  metadata: {
    version: string
    solemnities: string[]
    feasts: string[]
    memorials: string[]
  }
  messages: string[]
}

export async function getLiturgicalCalendar(
  year = new Date().getFullYear(),
): Promise<LiturgicalCalendarResponse> {
  const response = await fetch(
    `${API_URL}/calendar/${year}?locale=en&year_type=CIVIL`,
    {
      headers: {
        Accept: 'application/json',
      },
      next: {
        revalidate: 86400,
      },
    },
  )

  if (!response.ok) {
    throw new Error(
      `Catholic calendar service returned ${response.status}`,
    )
  }

  return response.json() as Promise<LiturgicalCalendarResponse>
}

export async function getTodayLiturgicalDay() {
  const calendar = await getLiturgicalCalendar()
  const today = new Date().toISOString().slice(0, 10)

  return calendar.litcal.filter(
    (day) => day.date.slice(0, 10) === today,
  )
}
