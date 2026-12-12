
'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Arrow, Cross, Moon, Sun } from './Icons'

const primaryNav = [
  ['About', '/about'],
  ['Mass', '/liturgies'],
  ['Ministries', '/ministries'],
  ['Sacraments', '/sacraments'],
  ['Gallery', '/gallery'],
  ['Events', '/events'],
  ['Calendar', '/calendar'],
  ['Give', '/donate'],
]

const secondaryNav = [
  ['Prayer', '/prayer'],
  ['Updates', '/updates'],
  ['Member sign in', '/account'],
]

const allNav = [...primaryNav, ...secondaryNav]

export function ParishChrome({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false)
  const [themeLoaded, setThemeLoaded] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const stored = localStorage.getItem('parish-theme')
    const preference = stored
      ? stored === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches

    setDark(preference)
    setThemeLoaded(true)
  }, [])

  useEffect(() => {
    if (!themeLoaded) return

    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('parish-theme', dark ? 'dark' : 'light')
  }, [dark, themeLoaded])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f3efe7] text-[#231f1b] transition-colors duration-500 dark:bg-[#131311] dark:text-[#f5f0e8]">
      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-3 flex w-[calc(100%-24px)] max-w-[1440px] items-center justify-between gap-3 rounded-full border border-white/50 bg-[#f8f5ee]/95 px-4 py-3 shadow-[0_8px_40px_rgba(34,27,19,.08)] backdrop-blur-xl dark:border-white/10 dark:bg-[#1c1b18]/95 sm:mt-4 sm:px-6">
          {/* Church logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="Martyrs' of Uganda Catholic Church home"
          >
            <Cross className="h-9 w-9 text-[#8b2635]" />

            <span className="flex flex-col font-serif text-sm leading-tight sm:text-base">
              Martyrs' of Uganda
              <span className="mt-1 font-sans text-[9px] uppercase tracking-[.17em] opacity-60">
                Catholic Church
              </span>
            </span>
          </Link>

          {/* Header actions */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDark(!dark)}
              className="icon-button"
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={dark}
            >
              {dark ? (
                <Sun className="h-[18px] w-[18px]" />
              ) : (
                <Moon className="h-[18px] w-[18px]" />
              )}
            </button>

            <Link
              href="/contact"
              className="hidden rounded-full bg-[#8b2635] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#721d2a] sm:block"
            >
              Plan a visit
            </Link>

            {/* Menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="icon-button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="site-navigation"
            >
              <span className="relative block h-4 w-5">
                <span
                  className={`absolute left-0 top-1 h-px w-5 bg-current transition ${
                    menuOpen ? 'translate-y-1.5 rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-3 h-px w-5 bg-current transition ${
                    menuOpen ? '-translate-y-0.5 -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Full navigation menu */}
        {menuOpen && (
          <nav
            id="site-navigation"
            aria-label="Main navigation"
            className="mx-auto mt-2 max-h-[85vh] w-[calc(100%-24px)] max-w-[1440px] overflow-y-auto rounded-[26px] border border-current/5 bg-[#f8f5ee] p-4 opacity-100 shadow-xl dark:bg-[#1c1b18]"
          >
            {allNav.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? 'page' : undefined}
                className={`flex items-center justify-between border-b border-current/10 px-3 py-3.5 font-serif text-lg transition last:border-0 hover:pl-5 ${
                  isActive(href)
                    ? 'text-[#8b2635] dark:text-[#e9bd93]'
                    : ''
                }`}
              >
                {label}
                <Arrow className="h-4 w-4 text-[#8b2635]" />
              </Link>
            ))}

            <Link
              href="/contact"
              className="mt-4 flex items-center justify-center rounded-full bg-[#8b2635] px-5 py-3 text-sm font-semibold text-white"
            >
              Plan a visit
            </Link>
          </nav>
        )}
      </header>

      {/* Page content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="border-t border-current/10">
        <div className="section-shell py-12 sm:py-16">
          <div className="grid gap-12 border-b border-current/15 pb-12 md:grid-cols-[1.2fr_.8fr_.8fr]">
            <div>
              <Link href="/" className="flex items-center gap-3">
                <Cross className="h-11 w-11 text-[#8b2635]" />

                <span className="max-w-xs font-serif text-2xl leading-tight">
                  Martyrs' of Uganda Catholic Church
                </span>
              </Link>

              <p className="mt-5 max-w-sm text-sm leading-7 text-current/55">
                A Catholic community of worship, prayer, fellowship and
                service in Mamprobi, Accra, Ghana.
              </p>

              <p className="mt-5 font-serif text-xl italic text-[#8b2635] dark:text-[#e9bd93]">
                Faith. Hope. Love.
              </p>
            </div>

            <div>
              <p className="eyebrow">Explore</p>

              <div className="mt-5 grid gap-3 text-sm text-current/65">
                {[
                  ['About our parish', '/about'],
                  ['Mass & sacraments', '/liturgies'],
                  ['Ministries', '/ministries'],
                  ['Parish events', '/events'],
                  ['Photo gallery', '/gallery'],
                  ['Catholic calendar', '/calendar'],
                  ['Prayer library', '/prayer'],
                  ['Parish updates', '/updates'],
                  ['Give to the parish', '/donate'],
                  ['Member sign in', '/account'],
                ].map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    className="transition hover:text-[#8b2635] dark:hover:text-[#e9bd93]"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="eyebrow">Contact the parish</p>

              <div className="mt-5 space-y-4 text-sm leading-6 text-current/65">
                <p>
                  Mamprobi, Accra,
                  <br />
                  Ghana.
                </p>

                <a
                  href="tel:+233302908778"
                  className="block transition hover:text-[#8b2635] dark:hover:text-[#e9bd93]"
                >
                  +233 302 908778
                </a>

                <a
                  href="mailto:martyrsofuganda1946@gmail.com"
                  className="block break-words transition hover:text-[#8b2635] dark:hover:text-[#e9bd93]"
                >
                  martyrsofuganda1946@gmail.com
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 font-semibold text-[#8b2635] dark:text-[#e9bd93]"
                >
                  Plan your visit
                  <Arrow className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 pt-7 text-[10px] uppercase tracking-[.15em] text-current/45 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Martyrs' of Uganda Catholic Church
            </p>

            <div className="flex flex-wrap gap-5">
              <Link href="/prayer">Prayer</Link>
              <Link href="/updates">Updates</Link>
              <Link href="/donate">Give</Link>
              <Link href="/account">Member sign in</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
