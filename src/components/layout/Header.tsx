import { type RefObject, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import type { SiteSettings } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { ArrowIcon } from '@/components/ui/ArrowIcon'

interface HeaderProps {
  settings: SiteSettings
  menuOpen: boolean
  setMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void
  toggleButtonRef: RefObject<HTMLButtonElement | null>
}

const ANCHOR_NAV = [
  { label: 'Work', hash: '#work' },
  { label: 'Photography', hash: '#photography' },
] as const

export function Header({ settings, menuOpen, setMenuOpen, toggleButtonRef }: HeaderProps) {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const contactHref = whatsappUrl ?? `mailto:${settings.contactEmail}`
  const isExternalContact = Boolean(whatsappUrl)
  const isHome = pathname === '/' || pathname === '/work'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname, setMenuOpen])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 64rem)')
    const onResize = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    mq.addEventListener('change', onResize)
    return () => mq.removeEventListener('change', onResize)
  }, [setMenuOpen])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        toggleButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen, setMenuOpen, toggleButtonRef])

  function handleAnchorClick(hash: string) {
    setMenuOpen(false)
    if (!isHome) return
    const target = document.getElementById(hash.slice(1))
    if (target) {
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 88)
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 h-18 border-b border-zinc-200/80 bg-white/85 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_4px_24px_rgba(24,24,27,0.05)]' : ''
      }`}
    >
      <div className="shell relative z-2 flex h-full items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-full pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={resolveMediaUrl('/media/team/mahesa-alghifari.webp')}
              alt={settings.siteName || 'Mahesa Alghifari'}
              className="h-9 w-9 shrink-0 rounded-full border border-zinc-200 bg-zinc-100 object-cover object-top"
            />
            <span className="truncate font-display text-sm font-bold tracking-tight text-zinc-900 sm:text-base">
              {settings.siteName || 'Mahesa Alghifari'}
            </span>
          </Link>

          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-2.5 py-1 text-[11px] font-medium text-emerald-700 sm:inline-flex">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Available for work</span>
          </span>
        </div>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`fixed top-[72px] right-4 left-4 z-2 flex flex-col gap-2 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xl transition-[opacity,transform,visibility] duration-200 ease-out lg:static lg:flex lg:flex-row lg:items-center lg:gap-1.5 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none ${
            menuOpen
              ? 'visible translate-y-0 opacity-100'
              : 'invisible -translate-y-2 opacity-0 pointer-events-none lg:visible lg:translate-y-0 lg:opacity-100 lg:pointer-events-auto'
          }`}
        >
          {ANCHOR_NAV.map((item) =>
            isHome ? (
              <a
                key={item.hash}
                href={item.hash}
                onClick={(e) => {
                  e.preventDefault()
                  handleAnchorClick(item.hash)
                }}
                className="inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.hash}
                to={`/${item.hash}`}
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
              >
                {item.label}
              </Link>
            ),
          )}

          <div className="mt-2 border-t border-zinc-100 pt-3 lg:mt-0 lg:ml-2 lg:border-t-0 lg:pt-0">
            <a
              href={contactHref}
              target={isExternalContact ? '_blank' : undefined}
              rel={isExternalContact ? 'noopener noreferrer' : undefined}
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-zinc-700 lg:w-auto"
            >
              <span>Let&apos;s Talk</span>
              <ArrowIcon />
            </a>
          </div>
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          className={`menu-toggle z-3 rounded-full border border-zinc-200 bg-white lg:hidden ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span />
          <span />
        </button>
      </div>

      <button
        type="button"
        className={`fixed inset-0 top-[72px] z-1 bg-zinc-950/20 backdrop-blur-[2px] transition-[opacity,visibility] duration-200 lg:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none'
        }`}
        onClick={() => setMenuOpen(false)}
        aria-label="Close menu"
        aria-hidden={!menuOpen}
        tabIndex={menuOpen ? 0 : -1}
      />
    </header>
  )
}
