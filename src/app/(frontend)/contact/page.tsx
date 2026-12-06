import Link from 'next/link'
import { PageHero } from '@/components/parish/PageHero'

export default function ContactPage() {
  return <>
    <PageHero eyebrow="Come and see · Mamprobi, Accra" title="Plan your visit." accent="You are welcome." intro="Join the worshipping community at Martyrs' of Uganda Catholic Church, Mamprobi, Accra, Ghana." />
    <section className="section-shell grid gap-8 py-20 sm:py-28 lg:grid-cols-2">
      <article className="rounded-[1.8rem] border border-current/15 p-8 sm:p-10"><p className="eyebrow">Find the parish</p><h2 className="mt-4 font-serif text-4xl">Mamprobi, Accra.</h2><div className="mt-7 space-y-4 text-sm leading-7 text-current/70"><p><strong className="text-current">Church:</strong><br />Martyrs' of Uganda Catholic Church, Mamprobi</p><p><strong className="text-current">Postal address:</strong><br />P.O. Box MP 1131, Mamprobi, Accra, Ghana</p><p><strong className="text-current">Telephone:</strong><br /><a className="underline underline-offset-4" href="tel:+233302908778">+233 302 908778</a></p><p><strong className="text-current">Email:</strong><br /><a className="underline underline-offset-4" href="mailto:martyrsofuganda1946@gmail.com">martyrsofuganda1946@gmail.com</a></p></div></article>
      <article className="rounded-[1.8rem] bg-[#e3d6c4] p-8 text-[#241f1b] sm:p-10"><p className="eyebrow">Before you come</p><h2 className="mt-4 font-serif text-4xl">Worship with us.</h2><p className="mt-6 text-sm leading-7 opacity-70">Sunday Mass is celebrated at 7:00 am and 9:30 am. Weekday and Saturday Mass times are also available on the Mass schedule page.</p><p className="mt-5 border-t border-[#241f1b]/15 pt-5 text-sm leading-7 opacity-70">For sacramental preparation, parish groups, current announcements or confirmation of service times, please contact the parish using the details provided.</p><Link href="/liturgies" className="mt-8 inline-flex rounded-full bg-[#8b2635] px-6 py-3 text-sm font-semibold text-white">View Mass schedule</Link></article>
    </section>
  </>
}
