'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

type Mode = 'signin' | 'signup'
type Method = 'email' | 'phone'

export function MemberAuth({ signedInEmail, signedInPhone }: { signedInEmail?: string; signedInPhone?: string }) {
  const [mode, setMode] = useState<Mode>('signin')
  const [method, setMethod] = useState<Method>('email')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [codeSent, setCodeSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  async function run(action: () => Promise<void>) {
    setBusy(true); setError(''); setMessage('')
    try { await action() } catch (e) { setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.') }
    finally { setBusy(false) }
  }

  async function googleSignIn() {
    await run(async () => {
      const supabase = createClient()
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/auth/callback?next=/account` },
      })
      if (error) throw error
    })
  }

  async function emailSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    await run(async () => {
      const supabase = createClient()
      const result = mode === 'signup'
        ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/account` } })
        : await supabase.auth.signInWithPassword({ email, password })
      if (result.error) throw result.error
      if (mode === 'signup' && !result.data.session) setMessage('Account created. Check your email for a confirmation link before signing in.')
      else router.refresh()
    })
  }

  async function sendPhoneCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    await run(async () => {
      const supabase = createClient()
      const { error } = await supabase.auth.signInWithOtp({ phone: phone.trim(), options: { shouldCreateUser: true } })
      if (error) throw error
      setCodeSent(true)
      setMessage('A verification code has been sent if this number can receive SMS. Enter it below.')
    })
  }

  async function verifyPhoneCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    await run(async () => {
      const supabase = createClient()
      const { error } = await supabase.auth.verifyOtp({ phone: phone.trim(), token: code.trim(), type: 'sms' })
      if (error) throw error
      router.refresh()
    })
  }

  async function signOut() {
    await run(async () => {
      const supabase = createClient()
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      router.refresh()
    })
  }

  const inputClass = 'mt-2 w-full rounded-xl border border-current/15 bg-white/70 px-4 py-3 text-sm text-[#241f1b] outline-none focus:border-[#8b2635] dark:bg-[#191816] dark:text-[#f5f0e8]'
  const buttonClass = 'w-full rounded-full bg-[#8b2635] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#721d2a] disabled:cursor-not-allowed disabled:opacity-50'

  if (signedInEmail || signedInPhone) return <div className="rounded-3xl border border-current/10 bg-current/[.03] p-7 sm:p-9">
    <p className="eyebrow">Parish member account</p><h2 className="mt-3 font-serif text-3xl">You are signed in.</h2>
    <p className="mt-3 break-all text-sm text-current/65">{signedInEmail || signedInPhone}</p>
    <p className="mt-5 text-sm leading-6 text-current/65">Your member account is separate from the parish staff administration system. Signing in here does not give access to the admin dashboard.</p>
    <button className={`${buttonClass} mt-7`} onClick={signOut} disabled={busy}>{busy ? 'Please wait…' : 'Sign out'}</button>
    {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
  </div>

  return <div className="rounded-3xl border border-current/10 bg-current/[.03] p-7 sm:p-9">
    <p className="eyebrow">Parish member access</p>
    <h2 className="mt-3 font-serif text-3xl">{mode === 'signup' ? 'Create your account.' : 'Welcome back.'}</h2>
    <p className="mt-3 text-sm leading-6 text-current/65">Sign in to your parish member account. This is not the staff or administrator login.</p>
    <button type="button" onClick={googleSignIn} disabled={busy} className="mt-7 flex w-full items-center justify-center gap-3 rounded-full border border-current/20 px-5 py-3.5 text-sm font-semibold transition hover:bg-current/5 disabled:opacity-50"><span className="font-bold text-base">G</span> Continue with Google</button>
    <div className="my-6 flex items-center gap-3 text-[10px] uppercase tracking-[.18em] text-current/40"><span className="h-px flex-1 bg-current/15"/>or use another method<span className="h-px flex-1 bg-current/15"/></div>
    <div className="grid grid-cols-2 gap-2 rounded-full bg-current/5 p-1">
      <button type="button" onClick={() => { setMethod('email'); setError(''); setMessage('') }} className={`rounded-full px-4 py-2.5 text-xs font-semibold ${method === 'email' ? 'bg-[#8b2635] text-white' : 'text-current/65'}`}>Email</button>
      <button type="button" onClick={() => { setMethod('phone'); setError(''); setMessage('') }} className={`rounded-full px-4 py-2.5 text-xs font-semibold ${method === 'phone' ? 'bg-[#8b2635] text-white' : 'text-current/65'}`}>Phone number</button>
    </div>
    {method === 'email' ? <form onSubmit={emailSubmit} className="mt-6 space-y-4">
      <label className="block text-xs font-semibold">Email address<input className={inputClass} type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"/></label>
      <label className="block text-xs font-semibold">Password<input className={inputClass} type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} minLength={8} required value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters"/></label>
      <button className={buttonClass} disabled={busy}>{busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Sign in with email'}</button>
      <button type="button" className="w-full py-2 text-xs font-semibold text-[#8b2635]" onClick={() => { setMode(mode === 'signup' ? 'signin' : 'signup'); setError(''); setMessage('') }}>{mode === 'signup' ? 'Already have an account? Sign in' : 'New to the parish website? Create an account'}</button>
    </form> : <div className="mt-6">
      {!codeSent ? <form onSubmit={sendPhoneCode} className="space-y-4"><label className="block text-xs font-semibold">Phone number (include country code)<input className={inputClass} type="tel" autoComplete="tel" required value={phone} onChange={e => setPhone(e.target.value)} placeholder="+233 24 123 4567"/></label><button className={buttonClass} disabled={busy}>{busy ? 'Sending…' : 'Send verification code'}</button></form> : <form onSubmit={verifyPhoneCode} className="space-y-4"><label className="block text-xs font-semibold">6-digit verification code<input className={inputClass} inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={e => setCode(e.target.value)} placeholder="123456"/></label><button className={buttonClass} disabled={busy}>{busy ? 'Verifying…' : 'Verify and sign in'}</button><button type="button" className="w-full py-2 text-xs font-semibold text-[#8b2635]" onClick={() => { setCodeSent(false); setCode(''); setMessage('') }}>Change phone number</button></form>}
    </div>}
    {message && <p role="status" className="mt-5 rounded-xl bg-emerald-500/10 p-4 text-sm leading-6">{message}</p>}
    {error && <p role="alert" className="mt-5 rounded-xl bg-red-500/10 p-4 text-sm leading-6 text-red-800 dark:text-red-200">{error}</p>}
    <p className="mt-7 text-[11px] leading-5 text-current/45">By continuing, you agree to use your account respectfully and provide contact details you control. SMS verification may incur carrier charges.</p>
  </div>
}
