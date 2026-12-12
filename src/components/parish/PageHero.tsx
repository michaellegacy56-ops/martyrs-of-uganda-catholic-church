
import type { ReactNode } from 'react'

type PageHeroProps = {
  eyebrow: string
  title: string
  accent?: string | null
  intro: string
  children?: ReactNode
}

export function PageHero({
  eyebrow,
  title,
  accent,
  intro,
  children,
}: PageHeroProps) {
  return (
    <section className="page-hero overflow-hidden">
      <div className="section-shell relative z-10 grid gap-8 lg:grid-cols-[1.5fr_.7fr] lg:items-end lg:gap-12">
        <div className="min-w-0">
          <p className="eyebrow text-[#d69e7b]">
            {eyebrow}
          </p>

          <h1 className="mt-6 max-w-5xl break-words font-serif text-[clamp(3.25rem,8vw,8rem)] leading-[.9] tracking-[-.055em]">
            {title}{' '}
            {accent && (
              <span className="italic text-[#e9bd93]">
                {accent}
              </span>
            )}
          </h1>
        </div>

        <div className="min-w-0 space-y-5">
          <p className="max-w-md text-base leading-8 text-white/65">
            {intro}
          </p>

          {children}
        </div>
      </div>
    </section>
  )
}
