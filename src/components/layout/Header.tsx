import { type RefObject, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import type { SiteSettings } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { IconMoon, IconSun } from '@/components/prototypes/PortfolioIcons'
import { ArrowIcon } from '@/components/ui/ArrowIcon'
import { SHARED_COPY } from '@/data/translations'
import { pickLang, type SiteLanguage, useSiteLanguage } from '@/utils/siteLanguage'

interface HeaderProps {
  settings: SiteSettings
  menuOpen: boolean
  setMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void
  toggleButtonRef: RefObject<HTMLButtonElement | null>
  theme?: 'light' | 'dark'
  showThemeToggle?: boolean
  onToggleTheme?: () => void
}

const PAGE_NAV = [
  { key: 'about', to: '/about' },
  { key: 'work', to: '/work' },
  { key: 'service', to: '/service' },
] as const

const LANG_OPTIONS: readonly SiteLanguage[] = ['id', 'en']

export function Header({
  settings,
  menuOpen,
  setMenuOpen,
  toggleButtonRef,
  theme = 'light',
  showThemeToggle = false,
  onToggleTheme,
}: HeaderProps) {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [lang, setLang] = useSiteLanguage()
  const isDark = theme === 'dark'
  const isContactActive = pathname === '/contact'
  const themeToggleLabel = isDark
    ? pickLang(lang, SHARED_COPY.theme.toLightAria)
    : pickLang(lang, SHARED_COPY.theme.toDarkAria)
  const nextLangLabel = lang === 'en' ? 'ID' : 'EN'
  const nextLangAria =
    lang === 'en'
      ? pickLang(lang, SHARED_COPY.langSwitch.toIdAria)
      : pickLang(lang, SHARED_COPY.langSwitch.toEnAria)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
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

  const capsuleSurface = isDark
    ? `border-white/12 text-white shadow-[0_8px_30px_rgba(0,0,0,0.45)] ring-1 ring-white/[0.06] hover:border-white/25 hover:bg-[#0C1018]/70 hover:shadow-[0_12px_36px_rgba(59,130,246,0.14)] ${
        scrolled ? 'bg-[#0C1018]/75' : 'bg-[#0C1018]/55'
      }`
    : `border-white/60 text-[#0B0D12] shadow-[0_8px_30px_rgba(11,13,18,0.06)] ring-1 ring-zinc-900/[0.04] hover:border-white/90 hover:bg-white/60 hover:shadow-[0_12px_36px_rgba(36,91,219,0.08)] ${
        scrolled ? 'bg-white/65' : 'bg-white/45'
      }`

  const mobileDrawerSurface = isDark
    ? 'max-lg:border-white/12 max-lg:bg-[#0C1018]/85 max-lg:text-white max-lg:shadow-[0_20px_50px_rgba(0,0,0,0.6)] max-lg:ring-1 max-lg:ring-white/[0.06]'
    : 'max-lg:border-white/60 max-lg:bg-white/80 max-lg:text-[#0B0D12] max-lg:shadow-[0_20px_50px_rgba(11,13,18,0.1)] max-lg:ring-1 max-lg:ring-zinc-900/[0.05]'

  const themeToggleSurface = isDark
    ? 'border-white/15 bg-white/[0.07] text-[#93C5FD] hover:scale-[1.03] hover:border-white/30 hover:text-white'
    : 'border-zinc-300/70 bg-white/70 text-[#0B0D12] hover:scale-[1.03] hover:border-[#0B0D12]'

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 sm:top-4">
      <div className="shell relative z-2">
        <div
          className={`pointer-events-auto flex h-14 items-center justify-between gap-2 rounded-2xl border px-3.5 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 sm:h-15 sm:gap-3 sm:px-5 ${capsuleSurface}`}
        >
          {/* Left: Brand Avatar & Availability */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className={`inline-flex min-h-10 items-center gap-2.5 rounded-full pr-1 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isDark ? 'focus-visible:outline-white' : 'focus-visible:outline-[#0B0D12]'
              }`}
              onClick={() => setMenuOpen(false)}
            >
              <img
                src={resolveMediaUrl('/media/team/mahesa-avatar.webp')}
                alt={settings.siteName || 'Mahesa Alghifari'}
                width={36}
                height={36}
                className={`h-8 w-8 shrink-0 rounded-full border object-cover object-top sm:h-9 sm:w-9 ${
                  isDark ? 'border-white/20 bg-white/10' : 'border-zinc-200/80 bg-[#0B0D12]/10'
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
              <span>{pickLang(lang, SHARED_COPY.status.available)}</span>
            </span>
          </div>

          {/* Center / Right: Transparent Desktop Menu + Underline Active + Language + Theme Switch + Contact CTA */}
          <nav
            id="main-navigation"
            aria-label="Main navigation"
            className={`max-lg:fixed max-lg:top-[74px] max-lg:right-4 max-lg:left-4 max-lg:z-2 max-lg:flex max-lg:flex-col max-lg:gap-2 max-lg:rounded-2xl max-lg:border max-lg:p-4 max-lg:backdrop-blur-xl max-lg:backdrop-saturate-150 transition-[opacity,transform,visibility] duration-200 ease-out sm:max-lg:top-[82px] lg:static lg:flex lg:flex-row lg:items-center lg:gap-5 ${mobileDrawerSurface} ${
              menuOpen
                ? 'max-lg:visible max-lg:translate-y-0 max-lg:opacity-100'
                : 'max-lg:pointer-events-none max-lg:invisible max-lg:-translate-y-2 max-lg:opacity-0'
            }`}
          >
            {PAGE_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `relative inline-flex items-center gap-2.5 px-1.5 py-2 font-sans text-xs transition-colors duration-200 sm:text-[13px] max-lg:after:hidden after:content-[''] after:absolute after:bottom-0.5 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:origin-center after:transition-transform after:duration-300 ${
                    isDark
                      ? isActive
                        ? 'font-semibold text-white after:scale-x-100 after:bg-[#3B82F6]'
                        : 'font-normal text-zinc-300 hover:text-[#93C5FD] after:scale-x-0 after:bg-[#93C5FD] hover:after:scale-x-100'
                      : isActive
                        ? 'font-semibold text-[#0B0D12] after:scale-x-100 after:bg-[#245bdb]'
                        : 'font-medium text-zinc-600 hover:text-[#245bdb] after:scale-x-0 after:bg-[#245bdb] hover:after:scale-x-100'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full transition-colors lg:hidden ${
                        isActive
                          ? isDark
                            ? 'bg-[#3B82F6]'
                            : 'bg-[#245bdb]'
                          : isDark
                            ? 'bg-white/20'
                            : 'bg-zinc-300'
                      }`}
                    />
                    <span>{pickLang(lang, SHARED_COPY.nav[item.key])}</span>
                  </>
                )}
              </NavLink>
            ))}

            <div
              className={`mt-2 flex flex-col gap-2 border-t pt-3 lg:mt-0 lg:ml-1 lg:flex-row lg:items-center lg:border-t-0 lg:pt-0 ${
                isDark ? 'border-white/10' : 'border-zinc-200/70'
              }`}
            >
              <div
                role="group"
                aria-label={pickLang(lang, SHARED_COPY.langSwitch.groupAria)}
                className={`hidden min-h-10 items-center rounded-full border p-0.5 lg:inline-flex ${
                  isDark ? 'border-white/15 bg-white/[0.05]' : 'border-zinc-300/70 bg-white/70'
                }`}
              >
                {LANG_OPTIONS.map((option) => {
                  const active = lang === option
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setLang(option)}
                      aria-pressed={active}
                      aria-label={
                        option === 'id'
                          ? pickLang(lang, SHARED_COPY.langSwitch.toIdAria)
                          : pickLang(lang, SHARED_COPY.langSwitch.toEnAria)
                      }
                      className={`inline-flex h-8.5 items-center justify-center rounded-full px-2.5 font-sans text-[11px] font-semibold uppercase tracking-wider transition-all duration-200 ${
                        active
                          ? isDark
                            ? 'bg-[#3B82F6] text-white'
                            : 'bg-[#0B0D12] text-white'
                          : isDark
                            ? 'text-zinc-400 hover:text-white'
                            : 'text-zinc-500 hover:text-[#0B0D12]'
                      }`}
                    >
                      {option.toUpperCase()}
                    </button>
                  )
                })}
              </div>

              {showThemeToggle && onToggleTheme && (
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={themeToggleLabel}
                  className={`hidden min-h-10 items-center justify-center gap-1.5 rounded-full border px-3.5 py-2 font-sans text-xs font-medium transition-all duration-200 lg:inline-flex ${themeToggleSurface}`}
                >
                  {isDark ? <IconSun className="h-3.5 w-3.5" /> : <IconMoon className="h-3.5 w-3.5" />}
                  <span>
                    {isDark
                      ? pickLang(lang, SHARED_COPY.theme.lightLabel)
                      : pickLang(lang, SHARED_COPY.theme.darkLabel)}
                  </span>
                </button>
              )}

              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className={`inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full px-4 py-2 font-sans text-xs font-semibold tracking-wide transition-all duration-200 hover:scale-[1.02] lg:w-auto ${
                  isDark
                    ? isContactActive
                      ? 'bg-[#3B82F6] text-white'
                      : 'bg-white text-[#0A0B0E] hover:bg-[#93C5FD]'
                    : isContactActive
                      ? 'bg-[#245bdb] text-white'
                      : 'bg-[#0B0D12] text-white hover:bg-[#245bdb]'
                }`}
              >
                <span>{pickLang(lang, SHARED_COPY.nav.letsTalk)}</span>
                <ArrowIcon />
              </Link>
            </div>
          </nav>

          {/* Mobile Controls */}
          <div className="z-3 flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLang()}
              aria-label={nextLangAria}
              className={`inline-flex h-10 min-w-10 items-center justify-center rounded-full border px-2.5 font-sans text-[11px] font-semibold tracking-wider backdrop-blur-md transition-all duration-200 ${themeToggleSurface}`}
            >
              {nextLangLabel}
            </button>

            {showThemeToggle && onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={themeToggleLabel}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 ${themeToggleSurface}`}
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
              aria-label={
                menuOpen
                  ? pickLang(lang, SHARED_COPY.menu.closeMenu)
                  : pickLang(lang, SHARED_COPY.menu.openMenu)
              }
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
        aria-label={pickLang(lang, SHARED_COPY.menu.closeMenu)}
        aria-hidden={!menuOpen}
        tabIndex={menuOpen ? 0 : -1}
      />
    </header>
  )
}
