import Link from 'next/link'
import { PageHero } from '@/components/parish/PageHero'

const sacraments = [
  ['Baptism', 'Welcomed into the life of Christ and the community of the Church.'],
  ['Confirmation', 'Strengthened by the gifts of the Holy Spirit to live and witness to the faith.'],
  ['Eucharist', 'Receiving the Body and Blood of Christ, the source and summit of Christian life.'],
  ['Reconciliation', 'Celebrating God’s mercy and receiving forgiveness through the sacrament of Penance.'],
  ['Anointing of the Sick', 'The Church’s prayer and sacramental care for those who are seriously ill or weakened by age.'],
  ['Holy Orders', 'The sacrament through which the Church’s ordained ministry is conferred.'],
  ['Matrimony', 'A covenant of faithful love between a man and a woman, established by God.'],
]

export default function SacramentsPage() {
  return <>
    <PageHero eyebrow="The life of grace" title="Seven sacraments." accent="One life in Christ." intro="The sacraments are signs of grace entrusted to the Church. They accompany us through the important moments of Christian life." />
    <section className="section-shell py-20 sm:py-28"><div className="grid gap-3 md:grid-cols-2">{sacraments.map(([name, description], index) => <article key={name} className="rounded-[1.5rem] border border-current/15 p-7 sm:p-9"><span className="text-xs tracking-[.2em] text-[#9d6247]">SACRAMENT 0{index + 1}</span><h2 className="mt-8 font-serif text-4xl">{name}</h2><p className="mt-4 max-w-xl text-sm leading-7 text-current/60">{description}</p></article>)}</div><div className="mt-12 rounded-[2rem] bg-[#e3d6c4] p-8 text-[#241f1b] sm:p-10"><h2 className="font-serif text-4xl">Preparing for a sacrament</h2><p className="mt-4 max-w-2xl text-sm leading-7 opacity-65">Preparation, registration and celebration dates are arranged locally. Please contact the parish office for current requirements, documents and preparation sessions.</p><Link href="/contact" className="mt-6 inline-flex rounded-full bg-[#8b2635] px-6 py-3 text-sm font-semibold text-white">Ask the parish office</Link></div></section>
  </>
}
