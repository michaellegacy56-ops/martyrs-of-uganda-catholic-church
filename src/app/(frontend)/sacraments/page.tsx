
import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHero } from '@/components/parish/PageHero'
import { Reveal } from '@/components/parish/Reveal'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

const description =
  "Learn about the seven Catholic sacraments at Martyrs' of Uganda Catholic Church in Mamprobi, Accra: Baptism, Confirmation, Eucharist, Reconciliation, Anointing of the Sick, Holy Orders and Matrimony."

export const metadata: Metadata = {
  title: 'The Seven Catholic Sacraments',
  description,

  alternates: {
    canonical: '/sacraments',
  },

  keywords: [
    'Catholic sacraments Accra',
    'Catholic Baptism Mamprobi',
    'Catholic Confirmation Ghana',
    'First Holy Communion Accra',
    'Catholic marriage preparation Ghana',
    'Catholic Reconciliation',
    'Anointing of the Sick',
    'Holy Orders Catholic Church',
    "Martyrs' of Uganda Catholic Church",
  ],

  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: `${siteUrl}/sacraments`,
    siteName: parishName,
    title: `The Seven Catholic Sacraments | ${parishName}`,
    description,
  },

  twitter: {
    card: 'summary',
    title: `The Seven Catholic Sacraments | ${parishName}`,
    description,
  },
}

const sacraments = [
  {
    name: 'Baptism',
    category: 'Sacraments of Initiation',
    description:
      'Welcomed into the life of Christ and the community of the Church. Through Baptism, we become children of God and members of the Body of Christ.',
    detail: 'Beginning a new life in Christ.',
  },
  {
    name: 'Confirmation',
    category: 'Sacraments of Initiation',
    description:
      'Strengthened by the gifts of the Holy Spirit to live, defend and witness to the Catholic faith with courage.',
    detail: 'Strengthened by the Holy Spirit.',
  },
  {
    name: 'Eucharist',
    category: 'Sacraments of Initiation',
    description:
      'Receiving the Body and Blood of Christ. The Eucharist is the source and summit of Christian life and our communion with Jesus.',
    detail: 'United with Christ at the altar.',
  },
  {
    name: 'Reconciliation',
    category: 'Sacraments of Healing',
    description:
      "Celebrating God's mercy and receiving forgiveness through the sacrament of Penance. We are reconciled with God and the Church.",
    detail: "Returning to God's mercy.",
  },
  {
    name: 'Anointing of the Sick',
    category: 'Sacraments of Healing',
    description:
      'Receiving the grace of Christ during serious illness or old age, bringing spiritual strength, comfort, peace and courage.',
    detail: 'Finding strength, comfort and hope.',
  },
  {
    name: 'Holy Orders',
    category: 'Sacraments at the Service of Communion',
    description:
      "The sacrament through which the Church's ordained ministry is conferred, serving the people of God through bishops, priests and deacons.",
    detail: "Called to serve God's people.",
  },
  {
    name: 'Matrimony',
    category: 'Sacraments at the Service of Communion',
    description:
      'A lifelong covenant of faithful love between a man and a woman, established by God and lived in mutual love and commitment.',
    detail: 'A covenant of faithful love.',
  },
]

export default function SacramentsPage() {
  return (
    <>
      <Reveal>
        <PageHero
          eyebrow="The life of grace"
          title="Seven sacraments."
          accent="One life in Christ."
          intro="The sacraments are signs of grace entrusted to the Church. They accompany us through the important moments of Christian life, from Baptism to the final journey home to God."
        />
      </Reveal>

      <section className="section-shell py-14 sm:py-20">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">Our Catholic faith</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
              Signs of God's grace.
            </h2>
            <p className="mt-4 text-sm leading-7 text-current/60">
              The seven sacraments are grouped into three parts of Christian
              life: initiation, healing and service of communion.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {sacraments.map((sacrament, index) => (
            <Reveal key={sacrament.name} delay={(index % 2) * 140}>
              <article className="group h-full rounded-3xl border border-current/10 bg-current/[.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#9d6247]/50 sm:p-9">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold tracking-[.18em] text-[#9d6247]">
                    SACRAMENT 0{index + 1}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-current/40">
                    {sacrament.category}
                  </span>
                </div>

                <h3 className="mt-8 font-serif text-3xl sm:text-4xl">
                  {sacrament.name}
                </h3>

                <p className="mt-3 text-sm font-medium text-[#9d6247]">
                  {sacrament.detail}
                </p>

                <p className="mt-4 text-sm leading-7 text-current/60">
                  {sacrament.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <section className="section-shell pb-16 sm:pb-24">
          <div className="grid gap-8 overflow-hidden rounded-[2rem] bg-[#e3d6c4] p-7 text-[#241f1b] sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#8b2635]">
                Your journey of faith
              </p>

              <h2 className="mt-4 max-w-xl font-serif text-4xl sm:text-5xl">
                Preparing for a sacrament.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 opacity-70">
                Preparation, registration and celebration dates are arranged
                locally. Contact the parish office for current requirements,
                documents and preparation sessions.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#8b2635] px-7 py-4 text-center text-sm font-semibold text-white transition hover:bg-[#721d2a]"
              >
                Contact the parish office
              </Link>

              <Link
                href="/liturgies"
                className="inline-flex items-center justify-center rounded-full border border-[#241f1b]/20 px-7 py-4 text-center text-sm font-semibold transition hover:bg-white/40"
              >
                View Mass schedule
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  )
}
