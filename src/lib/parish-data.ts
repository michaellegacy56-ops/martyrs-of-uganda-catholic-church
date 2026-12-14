
import 'server-only'
import { findBySlug, getPayloadClient } from '@/lib/payload'
import type { Event, Media, ParishPage } from '@/payload-types'
import type { Where } from 'payload'

export async function getParishPage(slug: string): Promise<ParishPage | null> {
  return findBySlug('parish-pages', slug, { depth: 2 })
}

export async function getEvents(): Promise<Event[]> {
  const payload = await getPayloadClient()

  const result = await payload.find({
    collection: 'events',
    overrideAccess: false,
    depth: 2,
    limit: 100,
    sort: 'startDate',
  })

  return result.docs
}

export async function getEventBySlug(slug: string): Promise<Event | null> {
  return findBySlug('events', slug, { depth: 2 })
}

/**
 * Retrieves published past events for the public gallery archive.
 * Supports pagination, year, month and text search.
 */
export async function getGalleryEvents({
  page = 1,
  limit = 12,
  year,
  month,
  search,
}: {
  page?: number
  limit?: number
  year?: number
  month?: number
  search?: string
} = {}) {
  const payload = await getPayloadClient()

  const conditions: Where[] = [
    { temporalStatus: { equals: 'past' } },
  ]

  if (year) {
    conditions.push({
      startDate: {
        greater_than_equal: `${year}-01-01T00:00:00.000Z`,
      },
    })

    conditions.push({
      startDate: {
        less_than: `${year + 1}-01-01T00:00:00.000Z`,
      },
    })
  }

  if (month && year) {
    const start = new Date(Date.UTC(year, month - 1, 1))
    const end = new Date(Date.UTC(year, month, 1))

    conditions.push({
      startDate: {
        greater_than_equal: start.toISOString(),
      },
    })

    conditions.push({
      startDate: {
        less_than: end.toISOString(),
      },
    })
  }

  if (search?.trim()) {
    conditions.push({
      or: [
        { title: { contains: search.trim() } },
        { location: { contains: search.trim() } },
        { category: { contains: search.trim() } },
      ],
    })
  }

  return payload.find({
    collection: 'events',
    overrideAccess: false,
    depth: 2,
    page,
    limit,
    sort: '-startDate',
    where: {
      and: conditions,
    },
  })
}

export async function getLiturgies() {
  const payload = await getPayloadClient()

  const result = await payload.find({
    collection: 'liturgies',
    overrideAccess: false,
    depth: 1,
    limit: 100,
    sort: '_order',
  })

  return result.docs
}

export async function getCalendarEntries() {
  const payload = await getPayloadClient()

  const result = await payload.find({
    collection: 'catholic-calendar',
    overrideAccess: false,
    depth: 1,
    limit: 100,
    sort: 'date',
  })

  return result.docs
}

export async function getGalleryImages(): Promise<Media[]> {
  const payload = await getPayloadClient()

  const result = await payload.find({
    collection: 'media',
    overrideAccess: false,
    depth: 1,
    limit: 100,
    sort: '-createdAt',
  })

  return result.docs
}
