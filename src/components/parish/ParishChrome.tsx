'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Arrow, Cross, Moon, Sun } from './Icons'


const navItems = [
  ['About', '/about'],
  ['Mass', '/liturgies'],
  ['Ministries', '/ministries'],
  ['Sacraments', '/sacraments'],
  ['Gallery', '/gallery'],
  ['Parish Life', '/events'],
  ['Prayer', '/prayer'],
  ['Calendar', '/calendar'],
  ['Updates', '/updates'],
  ['Member sign in', '/account'],
]


export function ParishChrome({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [navVisible, setNavVisible] = useState(true)
  const pathname = usePathname()

  useEffect(() => {
    const stored = localStorage.getItem('parish-theme')
    setDark(stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('parish-theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => setMenuOpen(false), [pathname])

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const currentY = window.scrollY
      setNavVisible(currentY < 80 || currentY < lastY)
      lastY = currentY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f3efe7] text-[#231f1b] transition-colors duration-500 dark:bg-[#131311] dark:text-[#f5f0e8]">
      <header className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ${navVisible || menuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="mx-auto mt-3 flex w-[calc(100%-24px)] max-w-[1440px] items-center justify-between rounded-full border border-white/40 bg-[#f8f5ee]/90 px-4 py-2.5 shadow-[0_8px_40px_rgba(34,27,19,.08)] backdrop-blur-xl dark:border-white/10 dark:bg-[#1c1b18]/90 sm:mt-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3" aria-label="Martyrs' of Uganda Catholic Church home">
            <Cross className="h-9 w-9 text-[#8b2635]" />
            <span className="flex flex-col font-serif text-[15px] leading-[1.05] sm:text-base">Martyrs' of Uganda <span className="mt-1 font-sans text-[9px] uppercase tracking-[.18em] opacity-60">Catholic Church</span></span>
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {navItems.map(([label, href]) => <Link key={href} href={href} className={`nav-link text-[13px] font-medium ${pathname === href || pathname.startsWith(`${href}/`) ? 'active' : ''}`}>{label}</Link>)}
          </nav>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setDark(!dark)} className="icon-button" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>{dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}</button>
            <Link href="/contact" className="hidden rounded-full bg-[#8b2635] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#721d2a] sm:block">Plan a visit</Link>
            <button onClick={() => setMenuOpen(!menuOpen)} className="icon-button lg:hidden" aria-label="Toggle menu" aria-expanded={menuOpen}>
              <span className="relative block h-4 w-5"><span className={`absolute left-0 top-1 h-px w-5 bg-current transition ${menuOpen ? 'translate-y-1.5 rotate-45' : ''}`} /><span className={`absolute left-0 top-3 h-px w-5 bg-current transition ${menuOpen ? '-translate-y-0.5 -rotate-45' : ''}`} /></span>
            </button>
          </div>
        </div>
        <div className={`mx-auto mt-2 w-[calc(100%-24px)] overflow-hidden rounded-[28px] bg-[#f8f5ee] shadow-xl transition-all duration-300 dark:bg-[#1c1b18] lg:hidden ${menuOpen ? 'max-h-[32rem] p-4 opacity-100' : 'max-h-0 p-0 opacity-0'}`}>
          {navItems.map(([label, href]) => <Link key={href} href={href} className="flex items-center justify-between border-b border-current/10 px-3 py-3.5 font-serif text-xl last:border-0">{label}<Arrow className="h-5 w-5 text-[#8b2635]" /></Link>)}
        </div>
      </header>

      <main>{children}</main>

      <footer className="section-shell py-12">
        <div className="flex flex-col justify-between gap-8 border-b border-current/15 pb-12 md:flex-row">
          <Link href="/" className="flex items-center gap-3"><Cross className="h-10 w-10 text-[#8b2635]" /><span className="max-w-xs font-serif text-2xl leading-tight">Martyrs' of Uganda Catholic Church</span></Link>
          <div className="grid gap-6 text-sm sm:grid-cols-2 sm:gap-16">
            <p className="leading-6 text-current/65"><strong className="text-current">Plan your visit</strong><br />Find Mass, prayer and parish information on this website. Please confirm current schedules before travelling.</p>
            <p className="leading-6 text-current/65"><strong className="text-current">Get in touch</strong><br />For current contact details, office hours and directions, please contact the parish through its verified channels.</p>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-7 text-[11px] uppercase tracking-[.16em] text-current/45 sm:flex-row"><p>© {new Date().getFullYear()} Martyrs' of Uganda Catholic Church</p><p>Faith · Hope · Love</p></div>
      </footer>
    </div>
  )
}
