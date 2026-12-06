import Link from 'next/link'
import { PageHero } from '@/components/parish/PageHero'

const ministries = [
  ['Lectors and readers', 'Proclaim the Word of God during the liturgy.'],
  ['Altar servers', 'Assist the priest and serve reverently at the altar.'],
  ['Choir and music', 'Help the congregation pray through sacred music and song.'],
  ['Youth fellowship', 'Build friendships and grow in faith with other young people.'],
  ['Catechesis and formation', 'Deepen understanding of the Catholic faith at every stage of life.'],
  ['Charity and outreach', 'Put Christian love into action by caring for people in need.'],
  ['Hospitality', 'Welcome parishioners and visitors and help them feel at home.'],
  ['Altar and church care', 'Help prepare and care for the worship space.'],
]

export default function MinistriesPage() {
  return <>
    <PageHero eyebrow="Serve and belong" title="Find your place." accent="Share your gifts." intro="Every member of the Church has gifts to offer. Discover ways to take part in worship, formation, fellowship and service." />
    <section className="section-shell py-20 sm:py-28"><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{ministries.map(([name, description], index) => <article key={name} className="rounded-[1.5rem] border border-current/15 p-6"><span className="text-xs tracking-[.2em] text-[#9d6247]">0{index + 1}</span><h2 className="mt-12 font-serif text-3xl">{name}</h2><p className="mt-4 text-sm leading-6 text-current/60">{description}</p></article>)}</div><div className="mt-12 rounded-[2rem] bg-[#e3d6c4] p-8 text-[#241f1b] sm:p-10"><h2 className="font-serif text-4xl">Interested in serving?</h2><p className="mt-4 max-w-2xl text-sm leading-7 opacity-65">Speak with a parish representative after Mass or contact the parish office to learn about current groups, training and safeguarding requirements.</p><Link href="/contact" className="mt-6 inline-flex rounded-full bg-[#8b2635] px-6 py-3 text-sm font-semibold text-white">Ask about ministries</Link></div></section>
  </>
}
