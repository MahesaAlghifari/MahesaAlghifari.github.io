import { type RefObject, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import type { SiteSettings } from '@/types'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { ArrowIcon } from '@/components/ui/ArrowIcon'

interface HeaderProps {
  settings: SiteSettings
  menuOpen: boolean
  setMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void
  toggleButtonRef: RefObject<HTMLButtonElement | null>
}

export function Header({ settings, menuOpen, setMenuOpen, toggleButtonRef }: HeaderProps) {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const contactHref = whatsappUrl ?? `mailto:${settings.contactEmail}`
  const isExternalContact = Boolean(whatsappUrl)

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

  return (
    <header
      className={`sticky top-0 z-50 h-20 border-b border-navy/9 bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_10px_30px_rgba(17,24,39,0.06)]' : ''
      }`}
    >
      <div className="shell relative z-2 flex h-full items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2.5 lg:justify-self-start"
          onClick={() => setMenuOpen(false)}
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-none bg-blue font-display text-xs font-extrabold tracking-[0.08em] text-white uppercase"
          >
            MA
          </span>
          <span className="font-display text-base font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-lg">
            {settings.siteName || 'Mahesa Alghifari'}
          </span>
        </Link>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`fixed top-20 right-0 z-2 flex h-[calc(100svh-80px)] w-[min(430px,100%)] flex-col items-stretch justify-start gap-0 overflow-y-auto overscroll-contain bg-white px-10 pt-9 pb-11 shadow-[-24px_30px_60px_rgba(17,24,39,0.1)] transition-[transform,visibility] duration-300 ease-out lg:static lg:flex lg:h-auto lg:w-auto lg:translate-x-0 lg:visible lg:flex-row lg:items-center lg:justify-self-center lg:gap-2 lg:overflow-visible lg:bg-transparent lg:p-0 lg:shadow-none xl:gap-3 ${
            menuOpen ? 'translate-x-0 visible' : 'translate-x-full invisible lg:translate-x-0 lg:visible'
          }`}
        >
          {settings.navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `nav-link flex items-center border-b border-line py-[22px] font-display text-[25px] leading-[1.2] font-semibold tracking-[-0.035em] transition-colors lg:border-0 lg:px-4 lg:py-2.5 lg:font-display lg:text-[15px] lg:leading-none lg:font-bold lg:tracking-[-0.015em] xl:px-5 xl:text-[16px] ${
                  isActive
                    ? 'active text-blue lg:bg-soft/75 lg:text-blue lg:hover:bg-blue lg:hover:text-white'
                    : 'text-navy hover:bg-ice hover:text-blue lg:hover:bg-blue lg:hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="mt-8 flex flex-col gap-3 lg:hidden">
            <a
              href={contactHref}
              target={isExternalContact ? '_blank' : undefined}
              rel={isExternalContact ? 'noopener noreferrer' : undefined}
              className="inline-flex min-h-[54px] items-center justify-between gap-2.5 rounded-none bg-blue px-6 py-3 font-display text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-navy"
              onClick={() => setMenuOpen(false)}
            >
              <span>Let's Talk</span>
              <ArrowIcon />
            </a>
          </div>
        </nav>

        <div className="hidden items-center gap-2.5 lg:inline-flex lg:justify-self-end">
          <a
            href={contactHref}
            target={isExternalContact ? '_blank' : undefined}
            rel={isExternalContact ? 'noopener noreferrer' : undefined}
            className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-none bg-blue px-6 py-3 font-display text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-navy"
            onClick={() => setMenuOpen(false)}
          >
            <span>Let's Talk</span>
            <ArrowIcon />
          </a>
        </div>

        <button
          ref={toggleButtonRef}
          type="button"
          className={`menu-toggle z-3 lg:hidden ${menuOpen ? 'active' : ''}`}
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
        className={`fixed inset-0 top-20 z-1 bg-navy/22 transition-[opacity,visibility] duration-300 lg:hidden ${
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
