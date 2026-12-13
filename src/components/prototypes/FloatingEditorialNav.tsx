import { useEffect, useState } from 'react'
import type { SiteSettings } from '@/types'
import { buildWhatsAppUrl, formatWhatsAppDisplay } from '@/utils/whatsapp'
import { IconArrowUpRight, IconMail, IconMessage } from './PortfolioIcons'

interface FloatingEditorialNavProps {
  theme: 'light' | 'dark'
  settings: SiteSettings
}

const RAIL_SECTIONS = [
  { id: 'hero', code: '00', label: 'Hero' },
  { id: 'about', code: '01', label: 'About' },
  { id: 'disciplines', code: '02', label: 'Disciplines' },
  { id: 'stack', code: '03', label: 'Stack' },
  { id: 'work', code: '04', label: 'Projects' },
  { id: 'experience', code: '05', label: 'Experience' },
  { id: 'highlights', code: '06', label: 'Highlights' },
  { id: 'contact', code: '07', label: 'Contact' },
] as const

const DRAWER_LINKS = RAIL_SECTIONS.slice(1)

export function FloatingEditorialNav({ theme, settings }: FloatingEditorialNavProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('hero')

  const isDark = theme === 'dark'
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const whatsappDisplay = formatWhatsAppDisplay(settings.whatsappNumber) || settings.whatsappNumber
  const contactHref = whatsappUrl ?? `mailto:${settings.contactEmail}`
  const isExternalContact = Boolean(whatsappUrl)

  useEffect(() => {
    const ids = RAIL_SECTIONS.map((s) => s.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] },
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  function scrollToSection(id: string) {
    setMenuOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const pillSurface = isDark
    ? 'border-white/15 bg-[#0C1018]/78 text-white shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
    : 'border-zinc-200/85 bg-white/80 text-[#0B0D12] shadow-[0_10px_30px_rgba(11,13,18,0.08)]'

  return (
    <>
      {/* Top-Left Floating Brand Pill */}
      <div className="fixed top-4 left-4 z-40 sm:top-6 sm:left-6">
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          className={`inline-flex min-h-10 items-center gap-2.5 rounded-full border px-4 py-2 backdrop-blur-md transition-transform hover:-translate-y-0.5 ${pillSurface}`}
        >
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="font-display text-xs font-bold tracking-tight sm:text-sm">
            {settings.siteName || 'Mahesa Alghifari'}
          </span>
          <span
            className={`hidden font-mono text-[10px] uppercase sm:inline ${
              isDark ? 'text-zinc-400' : 'text-zinc-500'
            }`}
          >
            · Available
          </span>
        </button>
      </div>

      {/* Top-Right Floating Controls (Let's Talk + Menu Trigger) */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2 sm:top-6 sm:right-6">
        <a
          href={contactHref}
          target={isExternalContact ? '_blank' : undefined}
          rel={isExternalContact ? 'noopener noreferrer' : undefined}
          className={`hidden min-h-10 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold backdrop-blur-md transition-colors sm:inline-flex ${
            isDark
              ? 'bg-[#3B82F6] text-white hover:bg-[#2563EB]'
              : 'bg-[#0B0D12] text-white hover:bg-[#245bdb]'
          }`}
        >
          <span>Let&apos;s Talk</span>
          <IconArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`inline-flex min-h-10 items-center gap-2.5 rounded-full border px-4 py-2 font-mono text-xs font-semibold tracking-wider backdrop-blur-md transition-all ${pillSurface}`}
        >
          <span>{menuOpen ? 'CLOSE' : '00 · MENU'}</span>
          <span className="flex flex-col gap-1" aria-hidden="true">
            <span
              className={`block h-0.5 w-4 transition-transform duration-300 ${
                isDark ? 'bg-white' : 'bg-[#0B0D12]'
              } ${menuOpen ? 'translate-y-[3px] rotate-45' : ''}`}
            />
            <span
              className={`block h-0.5 w-4 transition-transform duration-300 ${
                isDark ? 'bg-white' : 'bg-[#0B0D12]'
              } ${menuOpen ? '-translate-y-[3px] -rotate-45' : ''}`}
            />
          </span>
        </button>
      </div>

      {/* Desktop Right-Edge Vertical Section Index Rail */}
      <nav
        aria-label="Section index rail"
        className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
      >
        <span
          aria-hidden="true"
          className={`mb-1 h-8 w-px ${isDark ? 'bg-white/15' : 'bg-zinc-300/80'}`}
        />
        {RAIL_SECTIONS.map((sec) => {
          const active = activeId === sec.id
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              className="group flex items-center gap-2.5 py-0.5 text-right"
            >
              <span
                className={`pointer-events-none font-mono text-[10px] font-semibold tracking-wider uppercase transition-all duration-200 ${
                  active
                    ? isDark
                      ? 'translate-x-0 text-[#93C5FD] opacity-100'
                      : 'translate-x-0 text-[#245bdb] opacity-100'
                    : isDark
                      ? 'translate-x-2 text-zinc-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                      : 'translate-x-2 text-zinc-600 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {sec.code} {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? isDark
                      ? 'h-2.5 w-2.5 bg-[#3B82F6] ring-4 ring-[#3B82F6]/25'
                      : 'h-2.5 w-2.5 bg-[#245bdb] ring-4 ring-[#245bdb]/20'
                    : isDark
                      ? 'h-1.5 w-1.5 bg-white/30 group-hover:scale-125 group-hover:bg-white/70'
                      : 'h-1.5 w-1.5 bg-zinc-400/70 group-hover:scale-125 group-hover:bg-[#0B0D12]'
                }`}
              />
            </button>
          )
        })}
        <span
          aria-hidden="true"
          className={`mt-1 h-8 w-px ${isDark ? 'bg-white/15' : 'bg-zinc-300/80'}`}
        />
      </nav>

      {/* Editorial Overlay Menu Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Editorial navigation menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-45 flex items-center justify-center p-4 backdrop-blur-lg transition-all duration-300 ${
          menuOpen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        } ${isDark ? 'bg-[#07090E]/92 text-white' : 'bg-[#EEF4FA]/92 text-[#0B0D12]'}`}
        onClick={() => setMenuOpen(false)}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`w-full max-w-2xl rounded-3xl border p-6 transition-transform duration-300 sm:p-10 ${
            menuOpen ? 'translate-y-0 scale-100' : 'translate-y-4 scale-95'
          } ${
            isDark
              ? 'border-white/12 bg-[#0D111A] shadow-[0_32px_90px_rgba(0,0,0,0.75)]'
              : 'border-zinc-200 bg-white/95 shadow-[0_32px_90px_rgba(11,13,18,0.12)]'
          }`}
        >
          <div className="mb-6 flex items-center justify-between font-mono text-xs">
            <span className={isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'}>NAVIGATION INDEX</span>
            <span className="text-zinc-500">BOGOR · INDONESIA</span>
          </div>

          <ul className="space-y-1">
            {DRAWER_LINKS.map((item) => {
              const active = activeId === item.id
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`group flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left transition-colors ${
                      isDark ? 'hover:bg-white/[0.05]' : 'hover:bg-[#F7FAFD]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs font-bold ${
                          active
                            ? isDark
                              ? 'text-[#93C5FD]'
                              : 'text-[#245bdb]'
                            : 'text-zinc-400'
                        }`}
                      >
                        {item.code}
                      </span>
                      <span
                        className={`font-display text-2xl font-extrabold tracking-tight transition-transform duration-200 group-hover:translate-x-2 sm:text-3xl ${
                          active
                            ? isDark
                              ? 'text-[#93C5FD]'
                              : 'text-[#245bdb]'
                            : isDark
                              ? 'text-white'
                              : 'text-[#0B0D12]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>

                    <IconArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </li>
              )
            })}
          </ul>

          <div
            className={`mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6 ${
              isDark ? 'border-white/10' : 'border-zinc-200'
            }`}
          >
            <div className="space-y-1">
              <p className="font-mono text-[10px] text-zinc-500 uppercase">DIRECT CONTACT</p>
              <a
                href={`mailto:${settings.contactEmail}`}
                className={`inline-flex items-center gap-2 text-sm font-semibold ${
                  isDark ? 'text-white hover:text-[#93C5FD]' : 'text-[#0B0D12] hover:text-[#245bdb]'
                }`}
              >
                <IconMail className="h-4 w-4" />
                <span>{settings.contactEmail}</span>
              </a>
            </div>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-10 items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-white transition-colors ${
                  isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                }`}
              >
                <IconMessage className="h-4 w-4" />
                <span>WhatsApp ({whatsappDisplay})</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
