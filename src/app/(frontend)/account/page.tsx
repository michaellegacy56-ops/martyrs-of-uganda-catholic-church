import type { Metadata } from 'next'
import { PageHero } from '@/components/parish/PageHero'
import { MemberAuth } from './MemberAuth'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: "Member Sign In | Martyrs' of Uganda Catholic Church",
  description: 'Create or access your parish member account using Google, email or phone verification.',
}

type Props = { searchParams: Promise<{ authError?: string }> }

export default async function AccountPage({ searchParams }: Props) {
  const params = await searchParams
  let email: string | undefined
  let phone: string | undefined
  let configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)
  if (configured) {
    const supabase = await createClient()
    const { data } = await supabase.auth.getUser()
    email = data.user?.email || undefined
    phone = data.user?.phone || undefined
  }

  return <>
    <PageHero eyebrow="Parish community" title="A place to belong." accent="Stay connected." intro="Create a parish member account or sign in to stay connected with the life of Martyrs' of Uganda Catholic Church." />
    <section className="section-shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
      <div className="pt-3"><p className="eyebrow">Your parish connection</p><h2 className="mt-4 font-serif text-4xl leading-tight">One community, many ways to connect.</h2><p className="mt-5 text-sm leading-7 text-current/65">Use Google, an email and password, or a verified mobile number. Phone sign-in uses a one-time SMS code. Email registration may require you to confirm your email address.</p><p className="mt-5 text-xs leading-6 text-current/50">Parish staff should continue to use the separate administrator sign-in at <a className="underline underline-offset-4" href="/admin">/admin</a>. A member account never grants staff permissions.</p></div>
      <div>
        {!configured ? <div className="rounded-3xl border border-amber-500/30 bg-amber-500/10 p-7 text-sm leading-7"><strong>Member sign-in needs setup.</strong><p className="mt-2">The parish website owner must first create a Supabase project and add its project URL and publishable key to the hosting environment. Google OAuth and an SMS provider must also be configured before those methods can send real verification requests.</p></div> : <MemberAuth signedInEmail={email} signedInPhone={phone} />}
        {params.authError && <p role="alert" className="mt-4 text-sm text-red-700">We could not complete Google sign-in. Please try again.</p>}
      </div>
    </section>
  </>
}
