
import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/parish/PageHero'
import { Arrow } from '@/components/parish/Icons'
import { Reveal } from '@/components/parish/Reveal'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

const description =
  "Contact Martyrs' of Uganda Catholic Church in Mamprobi, Accra, Ghana. Find our parish telephone number, email address, postal address and directions, and plan your visit for Holy Mass."

export const metadata: Metadata = {
  title: 'Contact Us & Plan Your Parish Visit',
  description,
  alternates: {
    canonical: '/contact',
  },
  keywords: [
    "Martyrs' of Uganda Catholic Church contact",
    'Catholic Church Mamprobi contact',
    'Catholic Church Accra Ghana',
    'Catholic parish telephone Accra',
    'Catholic church email Mamprobi',
    'Visit Catholic Church Mamprobi',
    'Mass times Mamprobi',
    'Catholic parish directions Accra',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: `${siteUrl}/contact`,
    siteName: parishName,
    title: `Contact Us & Plan Your Visit | ${parishName}`,
    description,
  },
  twitter: {
    card: 'summary',
    title: `Contact Us & Plan Your Visit | ${parishName}`,
    description,
  },
}

const contactDetails = [
  {
    label: 'Telephone',
    value: '+233 302 908778',
    href: 'tel:+233302908778',
    description: 'Call the parish office',
  },
  {
    label: 'Email',
    value: 'martyrsofuganda1946@gmail.com',
    href: 'mailto:martyrsofuganda1946@gmail.com',
    description: 'Send us a message',
  },
  {
    label: 'Postal address',
    value: 'P.O. Box MP 1131, Mamprobi, Accra, Ghana',
    href: null,
    description: 'Our parish correspondence address',
  },
]

export default function ContactPage() {
  return (
    <>
      <Reveal>
        <PageHero
          eyebrow="Come and see · Mamprobi, Accra"
          title="Plan your visit."
          accent="You are welcome."
          intro="Join the worshipping community at Martyrs' of Uganda Catholic Church, Mamprobi, Accra, Ghana."
        />
      </Reveal>

      <section className="section-shell py-14 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <Reveal>
            <article className="rounded-3xl border border-current/10 bg-current/[.025] p-7 sm:p-10">
              <p className="eyebrow">Get in touch</p>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
                We would love to hear from you.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-current/60">
                Whether you are visiting for Mass, seeking sacramental
                information or simply want to learn more about our parish,
                you are welcome to contact us.
              </p>

              <div className="mt-9 divide-y divide-current/10">
                {contactDetails.map((detail, index) => (
                  <Reveal key={detail.label} delay={index * 130}>
                    <div className="py-5 first:pt-0 last:pb-0">
                      <p className="eyebrow">{detail.label}</p>
                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="mt-2 inline-block break-words text-base font-semibold underline decoration-current/20 underline-offset-4 transition hover:decoration-current"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <p className="mt-2 text-base font-semibold">
                          {detail.value}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-current/45">
                        {detail.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </article>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal delay={150}>
              <article className="rounded-3xl bg-[#e3d6c4] p-7 text-[#241f1b] sm:p-9">
                <p className="eyebrow">Join us in worship</p>
                <h2 className="mt-4 font-serif text-4xl">
                  There is a place for you here.
                </h2>
                <p className="mt-5 text-sm leading-7 opacity-70">
                  Sunday Mass is celebrated at 7:00 am and 9:30 am.
                  Weekday and Saturday Mass times are also available
                  on our Mass schedule page.
                </p>
                <Link
                  href="/liturgies"
                  className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#8b2635] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#6f1d2a]"
                >
                  View Mass schedule
                  <Arrow className="h-4 w-4" />
                </Link>
              </article>
            </Reveal>

            <Reveal delay={280}>
              <article className="flex-1 rounded-3xl border border-current/10 p-7 sm:p-9">
                <p className="eyebrow">Find your way</p>
                <h2 className="mt-3 font-serif text-3xl">
                  Visit us in Mamprobi.
                </h2>
                <p className="mt-3 text-sm leading-7 text-current/60">
                  Martyrs' of Uganda Catholic Church,
                  Mamprobi, Accra, Ghana.
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Martyrs+of+Uganda+Catholic+Church+Mamprobi+Accra+Ghana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#8b2635] dark:text-[#e9bd93]"
                >
                  Get directions
                  <Arrow className="h-4 w-4" />
                </a>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-shell pb-16 sm:pb-24">
        <Reveal>
          <div className="rounded-3xl bg-[#241f1b] px-7 py-12 text-center text-[#f5f0e8] sm:px-12 sm:py-16">
            <p className="eyebrow text-[#e9bd93]">Our parish family</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl sm:text-5xl">
              Come as you are. Grow with us in faith.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60">
              We look forward to welcoming you into our community.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3 text-xs font-semibold uppercase tracking-wider transition hover:bg-white hover:text-[#241f1b]"
            >
              Discover our parish
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
