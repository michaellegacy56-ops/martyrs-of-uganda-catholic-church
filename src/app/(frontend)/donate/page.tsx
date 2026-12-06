import { PageHero } from '@/components/parish/PageHero'
import { getParishPage } from '@/lib/parish-data'
import { DonationForm } from './DonationForm'

export default async function DonatePage() {
  const page = await getParishPage('donate')
  return (
    <>
      <PageHero eyebrow={page?.eyebrow || 'Generosity'} title={page?.title || 'Give with joy.'} accent={page?.accent || 'Change a life.'} intro={page?.introduction || 'Your gift sustains worship, forms young disciples, and feeds our neighbors.'} />
      <section className="section-shell py-24 sm:py-32"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20"><div><p className="eyebrow">Why we give</p><h2 className="mt-5 font-serif text-5xl leading-none sm:text-6xl">Every gift becomes an act of love.</h2><p className="mt-7 max-w-md whitespace-pre-line text-base leading-8 text-current/60">{page?.body}</p><div className="mt-10 rounded-2xl bg-current/5 p-5"><p className="text-sm leading-7 text-current/65">Offerings help sustain the worship, formation and charitable work of the parish. Contact the parish office for approved giving instructions and available funds.</p></div><div className="mt-10 rounded-2xl border border-current/15 p-5"><p className="text-xs font-semibold uppercase tracking-[.14em]">Transaction management</p><p className="mt-3 text-sm leading-6 text-current/55">Parish administrators can securely review references, donor contact details, amounts, frequency, and fulfillment status in the Payload admin.</p></div></div><DonationForm /></div></section>
    </>
  )
}
