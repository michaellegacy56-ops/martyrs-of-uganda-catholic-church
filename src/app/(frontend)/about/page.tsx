import { MediaImage } from '@/components/parish/MediaImage'
import { PageHero } from '@/components/parish/PageHero'
import { getParishPage } from '@/lib/parish-data'

export default async function AboutPage() {
  const page = await getParishPage('about')

  return (
    <>
      <PageHero eyebrow={page?.eyebrow || 'Our parish'} title={page?.title || 'Rooted in faith.'} accent={page?.accent || 'Open to all.'} intro={page?.introduction || "Martyrs' of Uganda Catholic Church is a place to worship, grow in faith and serve one another."} />
      <section className="section-shell grid gap-12 py-24 sm:py-32 lg:grid-cols-2">
        <div className="relative min-h-[480px] overflow-hidden rounded-[2rem]"><MediaImage media={page?.featureImage} fallback="/parish-garden-supper.png" alt="The parish community gathered together" /></div>
        <div className="flex flex-col justify-center lg:px-12"><p className="eyebrow">Our story</p><h2 className="mt-5 font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl">A community of faith and hope.</h2><p className="mt-8 whitespace-pre-line text-base leading-8 text-current/65">{page?.body || 'The parish community is united by the celebration of the Eucharist, formation in the faith, prayer, fellowship and service. Through the sacraments and daily witness, parishioners are invited to grow closer to Christ and support one another.'}</p></div>
      </section>
      <section className="section-shell pb-28"><div className="grid border-y border-current/15 md:grid-cols-3">{[['01', 'Worship', 'We gather around Word and Sacrament, encountering Christ together.'], ['02', 'Belonging', 'Every story, generation, culture, and season of faith has a place here.'], ['03', 'Service', 'We carry the love we receive beyond our walls and into our city.']].map(([number, title, body]) => <article key={title} className="border-b border-current/15 px-5 py-10 last:border-0 md:border-b-0 md:border-r md:last:border-r-0"><span className="text-xs text-[#9d6247]">{number}</span><h3 className="mt-12 font-serif text-4xl">{title}</h3><p className="mt-4 text-sm leading-6 text-current/60">{body}</p></article>)}</div></section>
    </>
  )
}
