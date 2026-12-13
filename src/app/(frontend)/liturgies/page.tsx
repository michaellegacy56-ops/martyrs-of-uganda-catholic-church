
import Image from 'next/image'
import type { Metadata } from 'next'
import { PageHero } from '@/components/parish/PageHero'
import { Reveal } from '@/components/parish/Reveal'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

const description =
  "Find the regular Sunday, weekday and Saturday Mass schedules at Martyrs' of Uganda Catholic Church in Mamprobi, Accra, Ghana, along with parish prayer activities and sacramental information."

export const metadata: Metadata = {
  title: 'Holy Mass Times & Liturgies',
  description,

  alternates: {
    canonical: '/liturgies',
  },

  keywords: [
    'Catholic Mass times Mamprobi',
    'Catholic Mass Accra',
    'Sunday Mass Mamprobi',
    'Weekday Catholic Mass Accra',
    "Martyrs' of Uganda Catholic Church",
    'Catholic liturgies Ghana',
    'Catholic sacraments Accra',
    'Catholic prayer activities',
  ],

  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: `${siteUrl}/liturgies`,
    siteName: parishName,
    title: `Holy Mass Times & Liturgies | ${parishName}`,
    description,
  },

  twitter: {
    card: 'summary',
    title: `Holy Mass Times & Liturgies | ${parishName}`,
    description,
  },
}

const massSchedule = [
  {
    day: 'Sunday',
    subtitle: 'The Lord’s Day',
    services: ['First Mass — 7:00 am', 'Second Mass — 9:30 am'],
    image: '/eucharistic-monstrance.jpg',
  },
  {
    day: 'Weekdays',
    subtitle: 'Daily Eucharist',
    services: [
      'Morning Mass — Monday, Wednesday and Thursday at 6:00 am',
      'Evening Mass — Tuesday and Friday at 6:30 pm',
    ],
    image: '/holy-communion.jpg',
  },
  {
    day: 'Saturday',
    subtitle: 'Weekend worship',
    services: ['Morning Mass — 6:30 am'],
    image: '/communion-bible-chalice.jpg',
  },
]

const parishActivities = [
  ['Infant Baptism', 'First Saturday of every month at 6:30 am'],
  ['Grotto Mass', 'First Saturday of every month at 1:00 pm'],
  ['Catholic Teachings', 'Every Friday at 6:30 pm'],
  ['Monthly Adoration', 'Last Sunday of every month, 5:00 pm–7:00 pm'],
  ['Bible Sharing', 'Friday during Holy Mass at 6:30 pm; Saturday from 7:00 pm–8:00 pm'],
]

const sacraments = [
  {
    number: '01',
    name: 'Baptism',
    description: 'The beginning of our life in Christ and our welcome into the Church.',
    image: '/holy-communion.jpg',
  },
  {
    number: '02',
    name: 'Eucharist',
    description: 'We gather at the table of the Lord to receive Christ in Holy Communion.',
    image: '/eucharistic-monstrance.jpg',
  },
  {
    number: '03',
    name: 'Reconciliation',
    description: 'A sacrament of mercy, forgiveness and renewed relationship with God.',
    image: '/communion-bible-chalice.jpg',
  },
  {
    number: '04',
    name: 'Matrimony',
    description: 'A sacred covenant of love and faithfulness celebrated before God.',
    image: '/our-lady-mary-statue.jpg',
  },
]

export default function LiturgiesPage() {
  return (
    <>
      <Reveal>
        <PageHero
          eyebrow="Worship with us · Mamprobi"
          title="Come to the"
          accent="table of the Lord."
          intro="Join the community of Martyrs' of Uganda Catholic Church for the celebration of the Eucharist, prayer and parish activities."
        />
      </Reveal>

      <section className="section-shell py-24 sm:py-32">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">Mass schedule</p>
            <h2 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl">
              Make time for
              <span className="block italic text-[#8b2635]">the sacred.</span>
            </h2>
            <p className="mt-6 text-sm leading-7 text-current/60">
              Come and celebrate the Eucharist with our parish community.
              These are the regular Mass times. Please confirm with the parish
              office before travelling for special celebrations or holidays.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {massSchedule.map((group, index) => (
            <Reveal key={group.day} delay={index * 140}>
              <article className="group h-full overflow-hidden rounded-[1.8rem] border border-current/10 bg-current/[.025]">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={group.image}
                    alt={`${group.day} Mass`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="text-xs uppercase tracking-[.2em] text-white/75">
                      {group.subtitle}
                    </p>
                    <h3 className="mt-2 font-serif text-4xl">{group.day}</h3>
                  </div>
                </div>

                <div className="space-y-3 p-6">
                  {group.services.map((service) => (
                    <p
                      key={service}
                      className="rounded-xl bg-current/[.05] px-4 py-4 text-sm font-medium leading-6"
                    >
                      {service}
                    </p>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#221e1a] py-24 text-[#f5f0e8] dark:bg-[#ebe3d7] dark:text-[#201d19] sm:py-32">
        <div className="section-shell">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-[#d69e7b]">The seven sacraments</p>
              <h2 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl">
                Signs of grace.
                <span className="block italic text-[#d69e7b]">Gifts of God.</span>
              </h2>
              <p className="mt-6 text-sm leading-7 text-current/65">
                Through the sacraments, we encounter Christ and grow in the life
                of faith.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {sacraments.map((sacrament, index) => (
              <Reveal key={sacrament.number} delay={(index % 2) * 140}>
                <article className="group h-full grid overflow-hidden rounded-[1.6rem] border border-white/15 bg-white/[.04] dark:border-black/10 dark:bg-black/[.025] sm:grid-cols-[180px_1fr]">
                  <div className="relative min-h-52 overflow-hidden">
                    <Image
                      src={sacrament.image}
                      alt={sacrament.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 180px"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-7">
                    <span className="text-xs tracking-[.2em] text-[#d69e7b]">
                      {sacrament.number}
                    </span>
                    <h3 className="mt-3 font-serif text-3xl">
                      {sacrament.name}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-current/60">
                      {sacrament.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={150}>
            <p className="mt-10 max-w-2xl text-xs leading-6 text-current/50">
              This page introduces selected sacraments. Contact the parish office
              for preparation, registration and celebration arrangements.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-shell py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal>
            <div>
              <p className="eyebrow">Beyond Sunday Mass</p>
              <h2 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl">
                Prayer and
                <span className="block italic text-[#8b2635]">parish life.</span>
              </h2>
              <p className="mt-6 text-sm leading-7 text-current/60">
                There are many ways to deepen your faith and share in the life
                of our parish throughout the week.
              </p>
            </div>
          </Reveal>

          <div className="space-y-3">
            {parishActivities.map(([name, time], index) => (
              <Reveal key={name} delay={(index % 3) * 100}>
                <article className="flex gap-5 rounded-2xl border border-current/10 p-6 transition hover:bg-current/[.04]">
                  <span className="pt-1 text-xs text-[#9d6247]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl">{name}</h3>
                    <p className="mt-2 text-sm leading-7 text-current/60">
                      {time}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
