import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import { findBySlug, getPayloadClient } from '@/lib/payload'
import type { Event, ParishPage } from '@/payload-types'

export async function getParishPage(slug: string): Promise<ParishPage | null> {
  'use cache'
  cacheLife('max')
  cacheTag('parish-pages', `parish-page:${slug}`)
  return findBySlug('parish-pages', slug, { depth: 2 })
}

export async function getEvents(): Promise<Event[]> {
  'use cache'
  cacheLife('max')
  cacheTag('events')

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
  'use cache'
  cacheLife('max')
  cacheTag('events', `event:${slug}`)
  return findBySlug('events', slug, { depth: 2 })
}

export async function getLiturgies() {
  'use cache'
  cacheLife('max')
  cacheTag('liturgies')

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
  'use cache'
  cacheLife('max')
  cacheTag('calendar')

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
