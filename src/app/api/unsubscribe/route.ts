
import { NextRequest, NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'
import { verifyUnsubscribeToken } from '@/lib/unsubscribe'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function page(message: string, token?: string) {
  const content = token
    ? `<p>Are you sure you want to stop receiving parish email updates?</p>
       <form method="POST" action="/api/unsubscribe">
         <input type="hidden" name="token" value="${token}">
         <button type="submit">Unsubscribe from emails</button>
       </form>`
    : `<p>${message}</p>`

  return new NextResponse(
    `<!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Email preferences | Martyrs' of Uganda Catholic Church</title>
      </head>
      <body style="font-family:Arial,sans-serif;max-width:600px;margin:60px auto;padding:20px;line-height:1.6">
        <h1>Email preferences</h1>
        ${content}
      </body>
    </html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
  )
}

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token')
  if (!token) return page('This unsubscribe link is invalid or incomplete.')

  try {
    const details = verifyUnsubscribeToken(token)
    if (!details) return page('This unsubscribe link is invalid or has expired.')

    const payload = await getPayloadClient()
    const subscriber = await payload.findByID({
      collection: 'notification-subscribers',
      id: details.id,
      overrideAccess: true,
    })

    if (subscriber.email !== details.email) {
      return page('This unsubscribe link is invalid.')
    }

    if (subscriber.unsubscribedAt || !subscriber.emailEnabled) {
      return page('You are already unsubscribed from parish emails.')
    }

    return page('', token)
  } catch {
    return page('We could not verify this link. Please contact the parish for help.')
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const token = String(formData.get('token') || '')
    const details = verifyUnsubscribeToken(token)

    if (!details) return page('This unsubscribe link is invalid or has expired.')

    const payload = await getPayloadClient()
    const subscriber = await payload.findByID({
      collection: 'notification-subscribers',
      id: details.id,
      overrideAccess: true,
    })

    if (subscriber.email !== details.email) {
      return page('This unsubscribe link is invalid.')
    }

    if (!subscriber.unsubscribedAt) {
      await payload.update({
        collection: 'notification-subscribers',
        id: details.id,
        overrideAccess: true,
        data: {
          emailEnabled: false,
          unsubscribedAt: new Date().toISOString(),
        },
      })
    }

    return page('You have successfully unsubscribed from parish email updates.')
  } catch {
    return page('We could not complete your request. Please try again or contact the parish.')
  }
}
