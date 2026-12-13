import { type RefObject, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import type { SiteSettings } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { IconMoon, IconSun } from '@/components/prototypes/PortfolioIcons'
import { ArrowIcon } from '@/components/ui/ArrowIcon'

interface HeaderProps {
  settings: SiteSettings
  menuOpen: boolean
  setMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void
  toggleButtonRef: RefObject<HTMLButtonElement | null>
  theme?: 'light' | 'dark'
  showThemeToggle?: boolean
  onToggleTheme?: () => void
}

const ANCHOR_NAV = [
  { label: 'About', hash: '#about' },
  { label: 'Disciplines', hash: '#disciplines' },
  { label: 'Projects', hash: '#work' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Highlights', hash: '#highlights' },
  { label: 'Contact', hash: '#contact' },
] as const

export function Header({
  settings,
  menuOpen,
  setMenuOpen,
  toggleButtonRef,
  theme = 'light',
  showThemeToggle = false,
  onToggleTheme,
}: HeaderProps) {
  const { pathname, search } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [activeHash, setActiveHash] = useState<string>('')
  const isDark = theme === 'dark'
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const contactHref = whatsappUrl ?? `mailto:${settings.contactEmail}`
  const isExternalContact = Boolean(whatsappUrl)
  const isHome = pathname === '/' || pathname === '/work'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isHome) {
      setActiveHash('')
      return
    }

    const elements = ANCHOR_NAV.map((item) => document.getElementById(item.hash.slice(1))).filter(
      (el): el is HTMLElement => el !== null,
    )

    if (elements.length === 0) {
      setActiveHash('')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveHash(`#${visible[0].target.id}`)
        }
      },
      { rootMargin: '-32% 0px -45% 0px', threshold: [0.08, 0.25, 0.5] },
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [isHome, pathname, search])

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
    setActiveHash(hash)
    const target = document.getElementById(hash.slice(1))
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const capsuleSurface = isDark
    ? `border-white/12 text-white shadow-[0_8px_30px_rgba(0,0,0,0.45)] ring-1 ring-white/[0.06] ${
        scrolled ? 'bg-[#0C1018]/75' : 'bg-[#0C1018]/55'
      }`
    : `border-white/60 text-[#0B0D12] shadow-[0_8px_30px_rgba(11,13,18,0.06)] ring-1 ring-zinc-900/[0.04] ${
        scrolled ? 'bg-white/65' : 'bg-white/45'
      }`

  const mobileDrawerSurface = isDark
    ? 'border-white/12 bg-[#0C1018]/85 text-white shadow-[0_20px_50px_rgba(0,0,0,0.6)] ring-1 ring-white/[0.06]'
    : 'border-white/60 bg-white/80 text-[#0B0D12] shadow-[0_20px_50px_rgba(11,13,18,0.1)] ring-1 ring-zinc-900/[0.05]'

  const themeToggleSurface = isDark
    ? 'border-white/15 bg-white/[0.07] text-[#93C5FD] hover:border-white/30 hover:text-white'
    : 'border-zinc-300/70 bg-white/70 text-[#0B0D12] hover:border-[#0B0D12]'

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 sm:top-4">
      <div className="shell relative z-2">
        <div
          className={`pointer-events-auto flex h-14 items-center justify-between gap-3 rounded-2xl border px-4 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 sm:h-15 sm:px-5 ${capsuleSurface}`}
        >
          {/* Left — Brand Avatar & Availability */}
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/"
              className={`inline-flex min-h-10 items-center gap-2.5 rounded-full pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isDark ? 'focus-visible:outline-white' : 'focus-visible:outline-[#0B0D12]'
              }`}
              onClick={() => {
                setMenuOpen(false)
                setActiveHash('')
              }}
            >
              <img
                src={resolveMediaUrl('/media/team/mahesa-alghifari.webp')}
                alt={settings.siteName || 'Mahesa Alghifari'}
                className={`h-8 w-8 shrink-0 rounded-full border object-cover object-top sm:h-9 sm:w-9 ${
                  isDark ? 'border-white/20 bg-zinc-900' : 'border-white/80 bg-zinc-100'
                }`}
              />
              <span
                className={`truncate font-display text-sm font-semibold tracking-tight sm:text-base ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                {settings.siteName || 'Mahesa Alghifari'}
              </span>
            </Link>

            <span
              className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 font-sans text-[11px] font-medium xl:inline-flex ${
                isDark
                  ? 'border-white/12 bg-white/[0.06] text-[#93C5FD]'
                  : 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-[#3B82F6]' : 'bg-emerald-500'}`}
              />
              <span>Available</span>
            </span>
          </div>

          {/* Center / Right — Navigation Links + CTA + Theme Switcher */}
          <nav
            id="main-navigation"
            aria-label="Main navigation"
            className={`fixed top-[74px] right-4 left-4 z-2 flex flex-col gap-1.5 rounded-2xl border p-4 backdrop-blur-xl backdrop-saturate-150 transition-[opacity,transform,visibility] duration-200 ease-out sm:top-[82px] lg:static lg:flex lg:flex-row lg:items-center lg:gap-1 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:ring-0 lg:backdrop-blur-none ${mobileDrawerSurface} ${
              menuOpen
                ? 'visible translate-y-0 opacity-100'
                : 'pointer-events-none invisible -translate-y-2 opacity-0 lg:pointer-events-auto lg:visible lg:translate-y-0 lg:opacity-100'
            }`}
          >
            {ANCHOR_NAV.map((item) => {
              const active = isHome && activeHash === item.hash
              const navItemClass = isDark
                ? `inline-flex min-h-10 items-center rounded-full px-3 py-1.5 font-sans text-xs transition-all sm:text-[13px] ${
                    active
                      ? 'bg-white/12 font-semibold text-white'
                      : 'font-normal text-zinc-300 hover:bg-white/[0.07] hover:text-white'
                  }`
                : `inline-flex min-h-10 items-center rounded-full px-3 py-1.5 font-sans text-xs transition-all sm:text-[13px] ${
                    active
                      ? 'bg-white/65 font-semibold text-[#0B0D12] shadow-2xs'
                      : 'font-medium text-zinc-600 hover:bg-white/45 hover:text-[#0B0D12]'
                  }`

              return isHome ? (
                <a
                  key={item.hash}
                  href={item.hash}
                  aria-current={active ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    handleAnchorClick(item.hash)
                  }}
                  className={navItemClass}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.hash}
                  to={`/${item.hash}`}
                  onClick={() => setMenuOpen(false)}
                  className={navItemClass}
                >
                  {item.label}
                </Link>
              )
            })}

            <div
              className={`mt-2 flex flex-col gap-2 border-t pt-3 lg:mt-0 lg:ml-2 lg:flex-row lg:items-center lg:border-t-0 lg:pt-0 ${
                isDark ? 'border-white/10' : 'border-zinc-200/70'
              }`}
            >
              <a
                href={contactHref}
                target={isExternalContact ? '_blank' : undefined}
                rel={isExternalContact ? 'noopener noreferrer' : undefined}
                onClick={() => setMenuOpen(false)}
                className={`inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full px-4 py-2 font-sans text-xs font-semibold tracking-wide transition-colors lg:w-auto ${
                  isDark
                    ? 'bg-white text-[#0A0B0E] hover:bg-[#93C5FD]'
                    : 'bg-[#0B0D12] text-white hover:bg-[#245bdb]'
                }`}
              >
                <span>Let&apos;s Talk</span>
                <ArrowIcon />
              </a>

              {showThemeToggle && onToggleTheme && (
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
                  className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border px-3.5 py-2 font-sans text-xs font-medium transition-colors ${themeToggleSurface}`}
                >
                  {isDark ? <IconSun className="h-3.5 w-3.5" /> : <IconMoon className="h-3.5 w-3.5" />}
                  <span>{isDark ? 'Light' : 'Dark'}</span>
                </button>
              )}
            </div>
          </nav>

          {/* Mobile Controls */}
          <div className="z-3 flex items-center gap-2 lg:hidden">
            {showThemeToggle && onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-colors ${themeToggleSurface}`}
              >
                {isDark ? <IconSun className="h-4 w-4" /> : <IconMoon className="h-4 w-4" />}
              </button>
            )}

            <button
              ref={toggleButtonRef}
              type="button"
              className={`menu-toggle rounded-full border backdrop-blur-md ${
                isDark
                  ? 'border-white/15 bg-white/[0.06] [&>span]:!bg-white'
                  : 'border-white/70 bg-white/55'
              } ${menuOpen ? 'active' : ''}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Backdrop */}
      <button
        type="button"
        className={`fixed inset-0 z-1 backdrop-blur-[2px] transition-[opacity,visibility] duration-200 lg:hidden ${
          isDark ? 'bg-black/60' : 'bg-zinc-950/20'
        } ${
          menuOpen ? 'pointer-events-auto visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
        onClick={() => setMenuOpen(false)}
        aria-label="Close menu"
        aria-hidden={!menuOpen}
        tabIndex={menuOpen ? 0 : -1}
      />
    </header>
  )
}
