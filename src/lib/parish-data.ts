
import 'server-only'
import { findBySlug, getPayloadClient } from '@/lib/payload'
import type { Event, Media, ParishPage } from '@/payload-types'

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

  return result.docs.filter((item) => item.mimeType?.startsWith('image/'))
}
