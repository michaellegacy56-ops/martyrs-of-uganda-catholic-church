
'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setMessage('')

    if (password.length < 8) {
      setError('Your password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('The passwords do not match.')
      return
    }

    setBusy(true)

    try {
      const supabase = createClient()
      const { error } = await supabase.auth.updateUser({ password })

      if (error) throw error

      setMessage('Your password has been updated successfully.')

      setTimeout(() => {
        router.push('/account')
        router.refresh()
      }, 1800)
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : 'We could not update your password. Please try again.'
      )
    } finally {
      setBusy(false)
    }
  }

  const inputClass =
    'mt-2 w-full rounded-xl border border-current/15 bg-white/70 px-4 py-3 text-sm text-[#241f1b] outline-none focus:border-[#8b2635] dark:bg-[#191816] dark:text-[#f5f0e8]'

  return (
    <section className="section-shell py-16 sm:py-24">
      <div className="mx-auto max-w-lg rounded-3xl border border-current/10 bg-current/[.03] p-7 sm:p-9">
        <p className="eyebrow">Parish member account</p>

        <h1 className="mt-3 font-serif text-3xl">
          Choose a new password.
        </h1>

        <p className="mt-3 text-sm leading-6 text-current/65">
          Enter your new password below. Use at least 8 characters.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <label className="block text-xs font-semibold">
            New password
            <input
              className={inputClass}
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
            />
          </label>

          <label className="block text-xs font-semibold">
            Confirm new password
            <input
              className={inputClass}
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Enter the password again"
            />
          </label>

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-[#8b2635] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#721d2a] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? 'Updating password…' : 'Update password'}
          </button>
        </form>

        {message && (
          <p role="status" className="mt-5 rounded-xl bg-emerald-500/10 p-4 text-sm leading-6">
            {message}
          </p>
        )}

        {error && (
          <p role="alert" className="mt-5 rounded-xl bg-red-500/10 p-4 text-sm leading-6 text-red-800 dark:text-red-200">
            {error}
          </p>
        )}
      </div>
    </section>
  )
}
