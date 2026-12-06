'use client'

import { useActionState, useState } from 'react'
import { submitDonation, type DonationState } from './actions'

const initialState: DonationState = { success: false, message: '' }

export function DonationForm() {
  const [state, action, pending] = useActionState(submitDonation, initialState)
  const [amount, setAmount] = useState('100')

  if (state.success) {
    return <div className="rounded-[2rem] bg-[#e3d6c4] p-8 text-[#241f1b] sm:p-10"><p className="eyebrow">Transaction recorded</p><h3 className="mt-4 font-serif text-5xl">Thank you for giving.</h3><p className="mt-5 text-sm leading-7 opacity-65">{state.message}</p>{state.reference && <div className="mt-8 rounded-2xl border border-[#241f1b]/15 bg-white/40 p-5"><span className="text-[10px] uppercase tracking-[.15em] opacity-50">Transaction reference</span><strong className="mt-2 block font-serif text-3xl">{state.reference}</strong></div>}<p className="mt-6 text-xs leading-5 opacity-50">This is a donation intention record, not a card charge. Staff manage its status privately in the parish admin.</p></div>
  }

  return (
    <form action={action} className="rounded-[2rem] bg-[#e3d6c4] p-6 text-[#241f1b] sm:p-10">
      <p className="eyebrow">Make a gift</p><h3 className="mt-4 font-serif text-4xl">Start a transaction</h3>
      <input name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <label className="form-label">Full name<input name="donorName" required className="form-input" />{state.errors?.donorName && <span className="form-error">{state.errors.donorName}</span>}</label>
        <label className="form-label">Email address<input name="email" type="email" required className="form-input" />{state.errors?.email && <span className="form-error">{state.errors.email}</span>}</label>
      </div>
      <fieldset className="mt-6"><legend className="form-label">Choose an amount (Ghana cedis)</legend><div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">{['50', '100', '200', '500'].map(value => <button key={value} type="button" onClick={() => setAmount(value)} className={`rounded-xl border px-3 py-4 font-serif text-2xl transition ${amount === value ? 'border-[#8b2635] bg-[#8b2635] text-white' : 'border-[#241f1b]/15 bg-white/30'}`}>GH₵{value}</button>)}</div></fieldset>
      <label className="form-label mt-4">Custom amount (GH₵)<input name="amount" value={amount} onChange={event => setAmount(event.target.value.replace(/\D/g, ''))} inputMode="numeric" required className="form-input font-serif text-2xl" />{state.errors?.amount && <span className="form-error">{state.errors.amount}</span>}</label>
      <div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="form-label">Frequency<select name="frequency" className="form-input"><option value="one-time">One-time gift</option><option value="monthly">Monthly pledge</option></select></label><label className="form-label">Completion method<select name="paymentMethod" className="form-input"><option value="bank-transfer">Send bank transfer instructions</option><option value="parish-office">Complete at parish office</option></select></label></div>
      <label className="form-label mt-5">Dedication or note (optional)<textarea name="note" rows={3} maxLength={500} className="form-input resize-none" /></label>
      {state.message && <p className="mt-5 text-sm font-medium text-[#8b2635]" role="alert">{state.message}</p>}
      <button disabled={pending} className="mt-6 flex w-full items-center justify-center rounded-full bg-[#8b2635] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#721d2a] disabled:opacity-50">{pending ? 'Recording transaction…' : `Continue with GH₵${amount || '0'}`}</button>
      <p className="mt-5 text-center text-[11px] leading-5 opacity-50">No card details are collected here. Your record is private and only parish administrators can view or update transaction status.</p>
    </form>
  )
}
