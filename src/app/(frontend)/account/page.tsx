
import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/parish/PageHero'
import { Reveal } from '@/components/parish/Reveal'
import { MemberAuth } from './MemberAuth'
import { createClient } from '@/lib/supabase/server'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

const description =
  'Sign in or create a member account to stay connected with parish announcements, Catholic celebrations, Mass schedules and community activities at Martyrs of Uganda Catholic Church in Mamprobi, Accra.'

export const metadata: Metadata = {
  title: 'Parish Member Sign In & Registration',
  description,
  alternates: {
    canonical: '/account',
  },
  robots: {
    index: false,
    follow: true,
    noarchive: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: `${siteUrl}/account`,
    siteName: parishName,
    title: `Parish Member Access | ${parishName}`,
    description,
  },
  twitter: {
    card: 'summary',
    title: `Parish Member Access | ${parishName}`,
    description,
  },
}

type Props = {
  searchParams: Promise<{ authError?: string }>
}

const benefits = [
  {
    number: '01',
    title: 'Stay connected',
    description:
      'Keep up with parish announcements, celebrations and community activities.',
  },
  {
    number: '02',
    title: 'Grow in faith',
    description:
      'Stay informed about Mass schedules, Catholic observances and parish life.',
  },
  {
    number: '03',
    title: 'Be part of the community',
    description:
      'Remain connected with the parish and its activities throughout the year.',
  },
]

export default async function AccountPage({ searchParams }: Props) {
  const params = await searchParams

  let email: string | undefined

  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  )

  if (configured) {
    const supabase = await createClient()
    const { data } = await supabase.auth.getUser()
    email = data.user?.email || undefined
  }

  return (
    <>
      <Reveal>
        <PageHero
          eyebrow="Parish community"
          title="A place to belong."
          accent="Stay connected."
          intro="Your parish is more than a place of worship. It is a community of faith, fellowship and service. Create your account or sign in to stay connected."
        />
      </Reveal>

      <section className="section-shell py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-start lg:gap-16">
          <div>
            <Reveal>
              <div>
                <p className="eyebrow">Your parish connection</p>

                <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
                  One community.
                  <span className="mt-2 block italic text-[#9d6247]">
                    United in faith.
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-7 text-current/60">
                  Whether you are a long-standing parishioner or new to
                  our community, we welcome you. Your member account helps
                  you stay informed and connected with parish life.
                </p>
              </div>
            </Reveal>

            <div className="mt-9 space-y-6">
              {benefits.map((benefit, index) => (
                <Reveal key={benefit.number} delay={index * 130}>
                  <div className="flex gap-5 border-b border-current/10 pb-6">
                    <span className="font-serif text-2xl text-[#9d6247]">
                      {benefit.number}
                    </span>

                    <div>
                      <h3 className="font-serif text-2xl">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-current/55">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={180}>
              <div className="mt-8 rounded-2xl bg-current/[.04] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9d6247]">
                  Need assistance?
                </p>
                <p className="mt-3 text-sm leading-7 text-current/60">
                  If you need help accessing your account, please contact
                  the parish office.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex text-sm font-semibold underline underline-offset-4"
                >
                  Contact the parish office
                </Link>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal delay={150}>
              <>
                {!configured ? (
                  <div className="rounded-3xl border border-amber-500/30 bg-amber-500/10 p-7 text-sm leading-7">
                    <strong>Member sign-in needs setup.</strong>
                    <p className="mt-2">
                      The parish website owner must configure the Supabase
                      project URL and publishable key in the hosting environment.
                    </p>
                  </div>
                ) : (
                  <div className="rounded-3xl border border-current/10 bg-current/[.025] p-5 sm:p-9">
                    <p className="eyebrow">Member access</p>

                    <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                      Welcome to the parish.
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-current/55">
                      Sign in to your existing account or create a new
                      member account below.
                    </p>

                    <div className="mt-7">
                      <MemberAuth signedInEmail={email} />
                    </div>
                  </div>
                )}
              </>
            </Reveal>

            {params.authError && (
              <Reveal delay={200}>
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300"
                >
                  We could not complete sign-in. Please try again.
                </p>
              </Reveal>
            )}

            <Reveal delay={280}>
              <div className="mt-5 rounded-2xl border border-current/10 p-5">
                <p className="text-xs leading-6 text-current/55">
                  <strong className="text-current">Account security:</strong>{' '}
                  Member accounts are separate from administrator accounts.
                  Creating a member account does not grant access to parish
                  administration or editing permissions.
                </p>

                <p className="mt-3 text-xs leading-6 text-current/55">
                  Parish staff should use the separate administrator sign-in.
                  <Link
                    href="/admin"
                    className="ml-1 font-semibold underline underline-offset-4"
                  >
                    Administrator access
                  </Link>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
