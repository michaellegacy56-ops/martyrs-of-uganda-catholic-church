
import type { Metadata } from 'next'
import { PageHero } from '@/components/parish/PageHero'
import { MemberAuth } from './MemberAuth'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: "Member Sign In | Martyrs' of Uganda Catholic Church",
  description: 'Create or access your parish member account using email and password.',
}

type Props = { searchParams: Promise<{ authError?: string }> }

export default async function AccountPage({ searchParams }: Props) {
  const params = await searchParams

  let email: string | undefined

  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  )

  if (configured) {
    const supabase = await createClient()
    const { data } = await supabase.auth.getUser()
    email = data.user?.email || undefined
  }

  return (
    <>
      <PageHero
        eyebrow="Parish community"
        title="A place to belong."
        accent="Stay connected."
        intro="Create a parish member account or sign in with your email and password to stay connected with the life of Martyrs' of Uganda Catholic Church."
      />

      <section className="section-shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
        <div className="pt-3">
          <p className="eyebrow">Your parish connection</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight">
            One community, many ways to connect.
          </h2>
          <p className="mt-5 text-sm leading-7 text-current/65">
            Create your account or sign in securely using your email address
            and password. Email confirmation may be required during registration.
          </p>
          <p className="mt-5 text-xs leading-6 text-current/50">
            Parish staff should continue to use the separate administrator
            sign-in at <a className="underline underline-offset-4" href="/admin">/admin</a>.
            A member account never grants staff permissions.
          </p>
        </div>

        <div>
          {!configured ? (
            <div className="rounded-3xl border border-amber-500/30 bg-amber-500/10 p-7 text-sm leading-7">
              <strong>Member sign-in needs setup.</strong>
              <p className="mt-2">
                The parish website owner must configure the Supabase project
                URL and publishable key in the hosting environment.
              </p>
            </div>
          ) : (
            <MemberAuth signedInEmail={email} />
          )}

          {params.authError && (
            <p role="alert" className="mt-4 text-sm text-red-700">
              We could not complete sign-in. Please try again.
            </p>
          )}
        </div>
      </section>
    </>
  )
}
