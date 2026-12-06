import { PageHero } from '@/components/parish/PageHero'

const prayers = [
  ['The Sign of the Cross', 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.'],
  ['The Our Father', 'Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.'],
  ['The Hail Mary', 'Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.'],
  ['Glory Be', 'Glory be to the Father, and to the Son, and to the Holy Spirit, as it was in the beginning, is now, and ever shall be, world without end. Amen.'],
]

export default function PrayerPage() {
  return <>
    <PageHero eyebrow="Prayer and reflection" title="Pray where you are." accent="Grow in grace." intro="Prayer draws us into friendship with God. Set aside a quiet moment, bring your intentions to the Lord and pray with the Church." />
    <section className="section-shell py-20 sm:py-28"><div className="mb-12 max-w-2xl"><p className="eyebrow">Everyday Catholic prayers</p><h2 className="mt-4 font-serif text-5xl">Words to return to.</h2></div><div className="grid gap-3 md:grid-cols-2">{prayers.map(([title, body], index) => <article key={title} className="rounded-[1.5rem] border border-current/15 p-7"><span className="text-xs tracking-[.2em] text-[#9d6247]">PRAYER 0{index + 1}</span><h3 className="mt-8 font-serif text-3xl">{title}</h3><p className="mt-4 text-sm leading-7 text-current/65">{body}</p></article>)}</div><div className="mt-12 rounded-[2rem] bg-[#221e1a] p-8 text-[#f5f0e8] sm:p-10"><p className="eyebrow text-[#d69e7b]">A moment of silence</p><h2 className="mt-4 font-serif text-4xl">“Speak, Lord, for your servant is listening.”</h2><p className="mt-4 text-sm text-white/60">1 Samuel 3:9</p><p className="mt-6 max-w-2xl text-sm leading-7 text-white/70">Pause for a moment. Give thanks, ask for guidance, pray for someone in need, and entrust the day to God.</p></div></section>
  </>
}
