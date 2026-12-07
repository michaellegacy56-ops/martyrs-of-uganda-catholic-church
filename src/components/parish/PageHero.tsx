import type { ReactNode } from 'react'

export function PageHero({ eyebrow, title, accent, intro, children }: { eyebrow: string; title: string; accent?: string | null; intro: string; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="section-shell relative z-10 grid gap-10 lg:grid-cols-[1.5fr_.7fr] lg:items-end">
        <div>
          <p className="eyebrow text-[#d69e7b]">{eyebrow}</p>
          <h1 className="mt-6 max-w-5xl font-serif text-[clamp(3.6rem,8vw,8.5rem)] leading-[.86] tracking-[-.055em]">{title} {accent && <span className="italic text-[#e9bd93]">{accent}</span>}</h1>
        </div>
        <div><p className="max-w-md text-base leading-7 text-white/65">{intro}</p>{children}</div>
      </div>
    </section>
  )
}
