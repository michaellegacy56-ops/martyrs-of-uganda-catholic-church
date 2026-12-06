import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Arrow } from '@/components/parish/Icons'
import { MediaImage } from '@/components/parish/MediaImage'
import { getEventBySlug, getEvents } from '@/lib/parish-data'
import type { Media } from '@/payload-types'

export async function generateStaticParams() {
  const events = await getEvents()
  return events.map(event => ({ slug: event.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const event = await getEventBySlug(slug)
  return event ? { title: `${event.title} | Martyrs' of Uganda Catholic Church`, description: event.summary } : {}
}

export default async function EventGalleryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const event = await getEventBySlug(slug)
  if (!event) notFound()

  const date = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(event.startDate))
  const gallery = event.gallery ?? []
  const socialLinks = (event as typeof event & { socialLinks?: { id?: string | null; platform: string; label: string; url: string }[] }).socialLinks ?? []
  const validSocialLinks = socialLinks.filter(link => {
    try { return new URL(link.url).protocol === 'https:' || new URL(link.url).protocol === 'http:' }
    catch { return false }
  })

  return (
    <>
      <section className="relative min-h-[720px] overflow-hidden p-3 sm:p-4">
        <div className="relative flex min-h-[690px] items-end overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]">
          <MediaImage media={event.previewImage} alt={`${event.title} event preview`} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/20" />
          <div className="section-shell relative z-10 pb-14 text-white sm:pb-20"><Link href="/events" className="mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-[.15em] text-white/65"><Arrow className="h-4 w-4 rotate-180" />All events</Link><p className="eyebrow text-[#e9bd93]">{event.category} · {event.temporalStatus}</p><h1 className="mt-5 max-w-5xl font-serif text-[clamp(3.5rem,8vw,8rem)] leading-[.88] tracking-[-.05em]">{event.title}</h1><div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[.12em] text-white/70"><span className="rounded-full border border-white/25 px-4 py-2">{date}</span><span className="rounded-full border border-white/25 px-4 py-2">{event.location}</span><span className="rounded-full border border-white/25 px-4 py-2">{gallery.length} moments</span></div></div>
        </div>
      </section>
      <section className="section-shell py-20 sm:py-28"><div className="grid gap-12 lg:grid-cols-[.65fr_1.35fr]"><div><p className="eyebrow">The story</p><h2 className="mt-4 font-serif text-5xl">A moment worth remembering.</h2></div><p className="max-w-2xl text-lg leading-9 text-current/65">{event.summary}</p></div></section>
      {validSocialLinks.length > 0 && <section className="section-shell pb-16"><div className="rounded-3xl border border-current/10 bg-current/[.025] p-7 sm:p-9"><p className="eyebrow">Continue the celebration</p><h2 className="mt-3 font-serif text-3xl sm:text-4xl">Follow this event online.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-current/60">Visit the parish's official posts, albums and livestreams for this event.</p><div className="mt-6 flex flex-wrap gap-3">{validSocialLinks.map((link, index) => <a key={link.id || index} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full border border-current/15 px-5 py-3 text-xs font-semibold uppercase tracking-[.1em] transition hover:bg-current hover:text-white">{link.label || `View on ${link.platform}`}</a>)}</div></div></section>}
      <section className="section-shell pb-28">
        <div className="mb-10 flex items-end justify-between"><div><p className="eyebrow">Pictures & video</p><h2 className="mt-4 font-serif text-5xl sm:text-6xl">Event gallery.</h2></div></div>
        {gallery.length ? <div className="event-gallery">{gallery.map((item, index) => {
          const media = typeof item.media === 'object' ? item.media as Media : null
          if (!media?.url) return null
          return item.kind === 'video' ? <figure key={item.id || index} className="event-gallery-item video"><video controls preload="metadata" playsInline poster={typeof event.previewImage === 'object' ? event.previewImage.url || undefined : undefined} className="h-full w-full object-cover"><source src={media.url} type={media.mimeType || 'video/mp4'} />Your browser does not support this video.</video><figcaption>{item.caption}</figcaption></figure> : <figure key={item.id || index} className="event-gallery-item"><Image src={media.url} alt={media.alt || item.caption} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /><figcaption>{item.caption}</figcaption></figure>
        })}</div> : <p className="rounded-3xl bg-current/5 p-10 text-center text-current/55">This gallery is being prepared. Please check back soon.</p>}
      </section>
    </>
  )
}
