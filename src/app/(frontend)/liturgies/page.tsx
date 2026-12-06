import { PageHero } from '@/components/parish/PageHero'

const massSchedule = [
  { day: 'Sunday', services: ['First Mass — 7:00 am', 'Second Mass — 9:30 am'] },
  { day: 'Weekdays', services: ['Morning Mass — Monday, Wednesday and Thursday at 6:00 am', 'Evening Mass — Tuesday and Friday at 6:30 pm'] },
  { day: 'Weekend', services: ['Saturday morning Mass — 6:30 am'] },
]

const parishActivities = [
  ['Infant Baptism', 'First Saturday of every month at 6:30 am'],
  ['Grotto Mass', 'First Saturday of every month at 1:00 pm'],
  ['Catholic Teachings', 'Every Friday at 6:30 pm'],
  ['Monthly Adoration', 'Last Sunday of every month, 5:00 pm–7:00 pm'],
  ['Bible Sharing', 'Friday during Holy Mass at 6:30 pm; Saturday from 7:00 pm–8:00 pm'],
]

export default function LiturgiesPage() {
  return <>
    <PageHero eyebrow="Worship with us · Mamprobi" title="Come to the" accent="table of the Lord." intro="Join the community of Martyrs' of Uganda Catholic Church for the celebration of the Eucharist, prayer and parish activities." />
    <section className="section-shell py-20 sm:py-28">
      <div className="mb-10 max-w-2xl"><p className="eyebrow">Mass schedule</p><h2 className="mt-4 font-serif text-5xl sm:text-6xl">The celebration of Mass.</h2><p className="mt-5 text-sm leading-7 text-current/60">These are the regular times printed in the parish weekly bulletin. Please confirm with the parish office if you are travelling for a special celebration or holiday.</p></div>
      <div className="grid gap-4 md:grid-cols-3">{massSchedule.map((group) => <article key={group.day} className="rounded-[1.5rem] border border-current/15 p-6 sm:p-8"><p className="eyebrow">{group.day}</p><div className="mt-6 space-y-3">{group.services.map((service) => <p key={service} className="rounded-xl bg-current/5 px-4 py-4 text-sm font-medium leading-6">{service}</p>)}</div></article>)}</div>
    </section>
    <section className="bg-[#f2eee7] py-20 text-[#241f1b] sm:py-28"><div className="section-shell"><p className="eyebrow">Beyond Sunday Mass</p><h2 className="mt-4 max-w-3xl font-serif text-5xl sm:text-6xl">Prayer and parish life.</h2><div className="mt-10 grid gap-3 sm:grid-cols-2">{parishActivities.map(([name, time]) => <article key={name} className="rounded-2xl border border-[#241f1b]/15 p-6"><h3 className="font-serif text-2xl">{name}</h3><p className="mt-3 text-sm leading-7 opacity-70">{time}</p></article>)}</div></div></section>
  </>
}
