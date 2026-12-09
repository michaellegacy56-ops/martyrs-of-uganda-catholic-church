import { NextRequest, NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'
import { createUnsubscribeToken } from '@/lib/unsubscribe'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character] || character)
}

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET
  const authorization = request.headers.get('authorization')
  if (!secret || authorization !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const payload = await getPayloadClient()
  const nowDate = new Date()
  const now = nowDate.toISOString()
  const accraToday = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Accra', year: 'numeric', month: '2-digit', day: '2-digit' }).format(nowDate)
  const dateAfterDays = (days: number) => {
    const [year, month, day] = accraToday.split('-').map(Number)
    const target = new Date(Date.UTC(year, month - 1, day + days))
    return target.toISOString().slice(0, 10)
  }

  // Create reminders from published parish events and published Catholic calendar entries.
  // The unique automationKey makes repeated cron runs idempotent.
  const upcomingEvents = await payload.find({
    collection: 'events', overrideAccess: true, limit: 200, depth: 0,
    where: { and: [{ _status: { equals: 'published' } }, { reminderEnabled: { equals: true } }, { temporalStatus: { equals: 'future' } }] },
  })
  for (const event of upcomingEvents.docs) {
    const leadDays = Number(event.reminderLeadDays || 1)
    const eventDate = String(event.startDate).slice(0, 10)
    if (eventDate !== dateAfterDays(leadDays)) continue
    const automationKey = `event-${event.id}-${eventDate}-${leadDays}`
    const exists = await payload.find({ collection: 'parish-notifications', overrideAccess: true, where: { automationKey: { equals: automationKey } }, limit: 1 })
    if (exists.docs.length) continue
    await payload.create({ collection: 'parish-notifications', overrideAccess: true, data: {
      title: `Reminder: ${event.title}`, body: `${event.title} is coming up on ${eventDate} at ${event.location}. ${event.summary}`,
      category: 'event', relatedEvent: event.id, publishAt: now, sendAt: now,
      channels: ['inbox', 'email'], status: 'scheduled', audience: 'subscribers', automationKey,
    } as any })
  }

  const calendarEntries = await payload.find({
    collection: 'catholic-calendar', overrideAccess: true, limit: 300, depth: 0,
    where: { and: [{ _status: { equals: 'published' } }, { reminderEnabled: { equals: true } }] },
  })
  for (const entry of calendarEntries.docs) {
    const leadDays = Number(entry.reminderLeadDays || 1)
    const observanceDate = String(entry.date).slice(0, 10)
    if (observanceDate !== dateAfterDays(leadDays)) continue
    const automationKey = `calendar-${entry.id}-${observanceDate}-${leadDays}`
    const exists = await payload.find({ collection: 'parish-notifications', overrideAccess: true, where: { automationKey: { equals: automationKey } }, limit: 1 })
    if (exists.docs.length) continue
    await payload.create({ collection: 'parish-notifications', overrideAccess: true, data: {
      title: `Coming up: ${entry.title}`, body: `${entry.title} will be celebrated on ${observanceDate}. ${entry.description || 'Join the universal Church in observing this day.'}`,
      category: 'catholic_calendar', relatedCalendarEntry: entry.id, publishAt: now, sendAt: now,
      channels: ['inbox', 'email'], status: 'scheduled', audience: 'subscribers', automationKey,
    } as any })
  }

  const due = await payload.find({
    collection: 'parish-notifications',
    overrideAccess: true,
    where: {
      and: [
        { status: { equals: 'scheduled' } },
        { sendAt: { less_than_equal: now } },
      ],
    },
    limit: 50,
    depth: 0,
  })

  let published = 0
  let emailed = 0
  const failures: string[] = []
  const resendKey = process.env.RESEND_API_KEY
  const from = process.env.PARISH_FROM_EMAIL

  for (const notice of due.docs) {
    try {
      await payload.update({
        collection: 'parish-notifications', id: notice.id, overrideAccess: true,
        data: { status: 'published', publishAt: notice.publishAt || now },
      })
      published += 1

      const channels = (notice.channels || []) as string[]
      if (!channels.includes('email') || !resendKey || !from) continue

      const category = String(notice.category)
      const preferenceField = category === 'event' ? 'eventReminders'
        : category === 'catholic_calendar' ? 'catholicCalendarReminders'
        : 'parishAnnouncements'
      const subscriberResult = await payload.find({
        collection: 'notification-subscribers',
        overrideAccess: true,
        where: {
          and: [
            { emailEnabled: { equals: true } },
            { unsubscribedAt: { exists: false } },
            { [preferenceField]: { equals: true } },
          ],
        },
        limit: 100,
      })

      const recipients = subscriberResult.docs.filter((subscriber) => Boolean(subscriber.email))
      if (!recipients.length) continue

  let noticeEmailsSent = 0

for (const subscriber of recipients) {
  const recipient = subscriber.email
  const token = createUnsubscribeToken(String(subscriber.id), recipient)

  const unsubscribeUrl =
    `${process.env.NEXT_PUBLIC_SERVER_URL}/api/unsubscribe?token=${encodeURIComponent(token)}`

  const preferencesUrl =
    `${process.env.NEXT_PUBLIC_SERVER_URL}/updates/preferences?token=${encodeURIComponent(token)}`

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [recipient],
      subject: notice.title,
      text: `${notice.title}\n\n${notice.body}\n\nMartyrs' of Uganda Catholic Church, Mamprobi, Accra.\n\nManage email preferences: ${preferencesUrl}\nUnsubscribe: ${unsubscribeUrl}`,
      html: `<h2>${escapeHtml(notice.title)}</h2>
        <p>${escapeHtml(notice.body).replace(/\n/g, '<br>')}</p>
        <p>Martyrs' of Uganda Catholic Church, Mamprobi, Accra.</p>
        <p><a href="${escapeHtml(preferencesUrl)}">Manage email preferences</a></p>
        <p><a href="${escapeHtml(unsubscribeUrl)}">Unsubscribe from parish emails</a></p>`,
    }),
  })

  if (!response.ok) {
    throw new Error(`Email provider returned ${response.status}`)
  }

  noticeEmailsSent += 1
}
      
      await payload.update({
        collection: 'parish-notifications', id: notice.id, overrideAccess: true,
        data: { emailSentAt: new Date().toISOString() },
      })
      emailed += noticeEmailsSent
    } catch (error) {
      failures.push(`${notice.id}: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  return NextResponse.json({ processed: due.docs.length, published, emailed, failures })
}
