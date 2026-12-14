
'use client'

import {
  useEffect,
  useState,
  type ReactNode,
  type MouseEvent,
} from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Arrow, Cross, Moon, Sun } from './Icons'

const desktopNav = [
  ['About', '/about'],
  ['Mass', '/liturgies'],
  ['Ministries', '/ministries'],
  ['Sacraments', '/sacraments'],
  ['Gallery', '/gallery'],
  ['Events', '/events'],
]

const moreNav = [
  ['Calendar', '/calendar'],
  ['Prayer', '/prayer'],
  ['Updates', '/updates'],
  ['Give', '/donate'],
  ['Member sign in', '/account'],
]

const allNav = [...desktopNav, ...moreNav]

export function ParishChrome({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false)
  const [themeLoaded, setThemeLoaded] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [navigationLoading, setNavigationLoading] = useState(false)

  const pathname = usePathname()

  // Load the visitor's saved theme.
  useEffect(() => {
    const stored = localStorage.getItem('parish-theme')

    const preference = stored
      ? stored === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches

    setDark(preference)
    setThemeLoaded(true)
  }, [])

  // Apply and save the selected theme.
  useEffect(() => {
    if (!themeLoaded) return

    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('parish-theme', dark ? 'dark' : 'light')
  }, [dark, themeLoaded])

  // Close menus and remove the loading overlay when the new page loads.
  useEffect(() => {
    setMenuOpen(false)
    setMoreOpen(false)
    setNavigationLoading(false)
  }, [pathname])

  // Close menus with the Escape key.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setMoreOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Detect internal page navigation.
  const handleNavigationClick = (event: MouseEvent<HTMLDivElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const target = event.target

    if (!(target instanceof Element)) return

    const anchor = target.closest<HTMLAnchorElement>('a[href]')

    if (
      !anchor ||
      anchor.target === '_blank' ||
      anchor.hasAttribute('download')
    ) {
      return
    }

    const destination = new URL(anchor.href, window.location.href)

    // Ignore external websites and same-page links.
    if (
      destination.origin !== window.location.origin ||
      destination.pathname === pathname
    ) {
      return
    }

    setNavigationLoading(true)
  }

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  const navLinkClass = (active: boolean) =>
    `group relative whitespace-nowrap py-3 text-[12px] font-semibold tracking-wide transition-colors duration-300 ${
      active
        ? 'text-[#8b2635] dark:text-[#e9bd93]'
        : 'text-current/70 hover:text-[#8b2635] dark:hover:text-[#e9bd93]'
    }`

  return (
    <div
      className="min-h-screen overflow-x-hidden bg-[#f3efe7] text-[#231f1b] transition-colors duration-500 dark:bg-[#131311] dark:text-[#f5f0e8]"
      onClickCapture={handleNavigationClick}
    >
      {/* Page navigation loading overlay */}
      {navigationLoading && (
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading page"
          className="pointer-events-none fixed inset-0 z-[100] flex min-h-screen flex-col items-center justify-center bg-[#101820] text-white"
        >
          <div className="relative mb-8 flex h-20 w-20 items-center justify-center">
            <div className="absolute inset-0 animate-ping rounded-full border border-amber-400/30" />
            <div className="absolute inset-1 animate-spin rounded-full border-2 border-amber-400/20 border-t-amber-400" />
            <Cross className="h-10 w-10 text-amber-400" />
          </div>

          <h1 className="text-center font-serif text-xl font-semibold tracking-wide sm:text-2xl">
            Martyrs' of Uganda
          </h1>

          <p className="mt-2 text-sm uppercase tracking-[0.25em] text-amber-400">
            Catholic Church
          </p>

          <div className="mt-10 h-1 w-40 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-amber-400" />
          </div>

          <p className="mt-4 text-xs text-white/50">
            Preparing your experience...
          </p>
        </div>
      )}

      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-3 grid w-[calc(100%-24px)] max-w-[1440px] grid-cols-[1fr_auto] items-center gap-3 rounded-[28px] border border-white/50 bg-[#f8f5ee]/95 px-4 py-3 shadow-[0_8px_40px_rgba(34,27,19,.08)] backdrop-blur-xl dark:border-white/10 dark:bg-[#1c1b18]/95 sm:mt-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:rounded-full">

          {/* Church logo */}
          <Link
            href="/"
            className="flex min-w-0 shrink-0 items-center gap-2.5 justify-self-start"
            aria-label="Martyrs' of Uganda Catholic Church home"
          >
            <Cross className="h-9 w-9 shrink-0 text-[#8b2635]" />

            <span className="flex flex-col font-serif text-sm leading-tight sm:text-base">
              Martyrs' of Uganda
              <span className="mt-1 font-sans text-[9px] uppercase tracking-[.17em] opacity-60">
                Catholic Church
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center justify-center gap-3 xl:gap-5 lg:flex"
          >
            {desktopNav.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? 'page' : undefined}
                className={navLinkClass(isActive(href))}
              >
                {label}

                <span
                  className={`absolute bottom-1 left-0 h-[2px] rounded-full bg-[#8b2635] transition-all duration-300 dark:bg-[#e9bd93] ${
                    isActive(href) ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}

            {/* More dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMoreOpen(!moreOpen)}
                onFocus={() => setMoreOpen(true)}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 ${navLinkClass(
                  moreNav.some(([, href]) => isActive(href)),
                )}`}
              >
                More

                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    moreOpen ? 'rotate-180' : ''
                  }`}
                >
                  <path
                    d="m5 7.5 5 5 5-5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <span
                  className={`absolute bottom-1 left-0 h-[2px] rounded-full bg-[#8b2635] transition-all duration-300 dark:bg-[#e9bd93] ${
                    moreNav.some(([, href]) => isActive(href))
                      ? 'w-full'
                      : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>

              {moreOpen && (
                <div className="absolute right-0 top-full z-50 w-56 pt-4">
                  <div className="overflow-hidden rounded-2xl border border-current/10 bg-[#f8f5ee] p-2 shadow-[0_15px_45px_rgba(0,0,0,.15)] dark:bg-[#1c1b18]">
                    {moreNav.map(([label, href]) => (
                      <Link
                        key={href}
                        href={href}
                        aria-current={isActive(href) ? 'page' : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-all duration-200 hover:translate-x-1 hover:bg-[#8b2635]/10 hover:text-[#8b2635] dark:hover:text-[#e9bd93] ${
                          isActive(href)
                            ? 'bg-[#8b2635]/10 font-semibold text-[#8b2635] dark:text-[#e9bd93]'
                            : 'text-current/75'
                        }`}
                      >
                        {label}

                        {isActive(href) && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#8b2635] dark:bg-[#e9bd93]" />
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Header actions */}
          <div className="flex shrink-0 items-center gap-1.5 justify-self-end">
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
              className="hidden rounded-full bg-[#8b2635] px-5 py-2.5 text-xs font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#721d2a] hover:shadow-lg sm:block"
            >
              Plan a visit
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="icon-button lg:hidden"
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

        {/* Mobile navigation */}
        {menuOpen && (
          <nav
            id="site-navigation"
            aria-label="Mobile navigation"
            className="mx-auto mt-2 max-h-[85vh] w-[calc(100%-24px)] max-w-[1440px] overflow-y-auto rounded-[26px] border border-current/5 bg-[#f8f5ee] p-4 shadow-xl dark:bg-[#1c1b18] lg:hidden"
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
