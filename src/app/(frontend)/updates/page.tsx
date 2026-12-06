import type { Metadata } from 'next'
import { PageHero } from '@/components/parish/PageHero'
import { getPayloadClient } from '@/lib/payload'
import { subscribeToParishUpdates } from './actions'

export const metadata: Metadata = {
  title: "Parish Updates | Martyrs' of Uganda Catholic Church",
  description: 'Parish announcements, Catholic calendar notices and event updates.',
}

type SearchParams = Promise<{ subscribed?: string; error?: string }>

export default async function UpdatesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const payload = await getPayloadClient()
  const now = new Date().toISOString()
  const notices = await payload.find({
    collection: 'parish-notifications', overrideAccess: false,
    where: { and: [{ status: { equals: 'published' } }, { publishAt: { less_than_equal: now } }] },
    sort: '-publishAt', limit: 50, depth: 1,
  })

  return <>
    <PageHero eyebrow="Stay connected" title="Parish news." accent="Never miss a moment." intro="Find parish announcements, Catholic calendar notices and updates about celebrations and activities at Martyrs' of Uganda Catholic Church." />
    <section className="section-shell grid gap-14 py-20 lg:grid-cols-[1.1fr_.9fr] sm:py-28">
      <div>
        <p className="eyebrow">Latest notices</p><h2 className="mb-8 mt-3 font-serif text-5xl">From our parish.</h2>
        {notices.docs.length ? <div className="divide-y divide-current/15 border-y border-current/15">{notices.docs.map((notice) => <article key={notice.id} className="py-7"><p className="eyebrow">{String(notice.category).replaceAll('_', ' ')} · {new Intl.DateTimeFormat('en-GH', { dateStyle: 'long' }).format(new Date(notice.publishAt))}</p><h3 className="mt-3 font-serif text-3xl">{notice.title}</h3><p className="mt-3 whitespace-pre-line text-sm leading-7 text-current/65">{notice.body}</p></article>)}</div> : <p className="rounded-3xl bg-current/5 p-8 text-sm leading-7 text-current/60">There are no published notices at the moment. Subscribe to receive parish updates when new notices are posted.</p>}
      </div>
      <aside className="h-fit rounded-[1.8rem] bg-[#e3d6c4] p-8 text-[#241f1b] sm:p-10">
        <p className="eyebrow">Parish notifications</p><h2 className="mt-4 font-serif text-4xl">Stay in the loop.</h2>
        <p className="mt-4 text-sm leading-7 opacity-75">Choose the updates you would like to receive by email: parish events, Catholic calendar observances and parish announcements.</p>
        {params.subscribed && <p role="status" className="mt-5 rounded-xl bg-white/70 p-4 text-sm">{params.subscribed === 'already' ? 'This email address is already subscribed.' : 'Thank you. Your subscription has been saved.'}</p>}
        {params.error && <p role="alert" className="mt-5 rounded-xl bg-white/70 p-4 text-sm">Please enter a valid email address and agree to receive parish updates.</p>}
        <form action={subscribeToParishUpdates} className="mt-7 space-y-4">
          <label className="block text-xs font-semibold">Your name<input name="name" maxLength={120} className="mt-2 w-full rounded-xl border border-[#241f1b]/20 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[#8b2635]" placeholder="Full name" /></label>
          <label className="block text-xs font-semibold">Email address<input name="email" type="email" required maxLength={254} autoComplete="email" className="mt-2 w-full rounded-xl border border-[#241f1b]/20 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[#8b2635]" placeholder="you@example.com" /></label>
          <label className="block text-xs font-semibold">Phone (optional)<input name="phone" type="tel" maxLength={40} autoComplete="tel" className="mt-2 w-full rounded-xl border border-[#241f1b]/20 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[#8b2635]" placeholder="Phone number" /></label>
          <div className="space-y-3 border-y border-[#241f1b]/15 py-5 text-sm">
            <label className="flex items-start gap-3"><input type="checkbox" name="eventReminders" defaultChecked className="mt-1 accent-[#8b2635]" /><span>Upcoming parish events and activities</span></label>
            <label className="flex items-start gap-3"><input type="checkbox" name="catholicCalendarReminders" defaultChecked className="mt-1 accent-[#8b2635]" /><span>Catholic calendar feasts and solemnities</span></label>
            <label className="flex items-start gap-3"><input type="checkbox" name="parishAnnouncements" defaultChecked className="mt-1 accent-[#8b2635]" /><span>Parish announcements and pastoral notices</span></label>
          </div>
          <label className="flex items-start gap-3 text-xs leading-5"><input type="checkbox" name="consent" required className="mt-1 accent-[#8b2635]" /><span>I agree to receive the parish updates I selected. I understand I can contact the parish to request that my subscription be removed.</span></label>
          <div aria-hidden="true" className="hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <button type="submit" className="w-full rounded-full bg-[#8b2635] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#721d2a]">Subscribe to parish updates</button>
        </form>
        <p className="mt-4 text-[11px] leading-5 opacity-60">Your details are stored in the parish website database and used for the update preferences you select.</p>
      </aside>
    </section>
  </>
}
