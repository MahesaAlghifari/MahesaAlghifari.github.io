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
  { id: 'work', code: '03', label: 'Projects' },
  { id: 'experience', code: '04', label: 'Experience' },
  { id: 'highlights', code: '05', label: 'Highlights' },
  { id: 'contact', code: '06', label: 'Contact' },
] as const

const DRAWER_LINKS = RAIL_SECTIONS.slice(1)

export function FloatingEditorialNav({ theme, settings }: FloatingEditorialNavProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('hero')

  const isDark = theme === 'dark'
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const whatsappDisplay = formatWhatsAppDisplay(settings.whatsappNumber) || settings.whatsappNumber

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

  const triggerSurface = isDark
    ? 'border-white/15 bg-[#0C1018]/80 text-white shadow-[0_10px_30px_rgba(0,0,0,0.45)] hover:border-white/30'
    : 'border-zinc-200/85 bg-white/82 text-[#0B0D12] shadow-[0_10px_30px_rgba(11,13,18,0.08)] hover:border-zinc-300'

  return (
    <>
      {/* Single Floating Action Trigger Top-Right */}
      <div className="fixed top-5 right-5 z-50">
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation drawer' : 'Open navigation drawer'}
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`inline-flex min-h-10 items-center gap-3 rounded-full border px-4 py-2 font-sans text-[11px] font-medium tracking-[0.2em] uppercase backdrop-blur-md transition-all ${triggerSurface}`}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span className="flex flex-col gap-1" aria-hidden="true">
            <span
              className={`block h-[1.5px] w-4 transition-transform duration-300 ${
                isDark ? 'bg-white' : 'bg-[#0B0D12]'
              } ${menuOpen ? 'translate-y-[2.75px] rotate-45' : ''}`}
            />
            <span
              className={`block h-[1.5px] w-4 transition-transform duration-300 ${
                isDark ? 'bg-white' : 'bg-[#0B0D12]'
              } ${menuOpen ? '-translate-y-[2.75px] -rotate-45' : ''}`}
            />
          </span>
        </button>
      </div>

      {/* Desktop Left-Edge Architectural Rail (7 Nodes) */}
      <nav
        aria-label="Section architectural rail"
        className="fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 lg:flex"
      >
        <div className="relative flex flex-col items-start gap-3.5 pl-4">
          <span
            aria-hidden="true"
            className={`absolute top-1.5 bottom-1.5 left-0 w-px ${
              isDark ? 'bg-white/15' : 'bg-zinc-300/80'
            }`}
          />
          {RAIL_SECTIONS.map((sec) => {
            const active = activeId === sec.id
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                aria-label={`Jump to ${sec.label}`}
                className="group relative flex items-center gap-2.5 py-0.5 text-left"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-1/2 -left-4 h-px -translate-y-1/2 transition-all duration-300 ${
                    active
                      ? isDark
                        ? 'w-3.5 bg-[#93C5FD]'
                        : 'w-3.5 bg-[#245bdb]'
                      : isDark
                        ? 'w-1.5 bg-white/30 group-hover:w-3 group-hover:bg-white/70'
                        : 'w-1.5 bg-zinc-400/70 group-hover:w-3 group-hover:bg-[#0B0D12]'
                  }`}
                />
                <span
                  className={`font-sans text-[11px] tracking-[0.16em] uppercase transition-all duration-200 ${
                    active
                      ? isDark
                        ? 'translate-x-1 font-semibold text-[#93C5FD]'
                        : 'translate-x-1 font-semibold text-[#245bdb]'
                      : isDark
                        ? 'font-light text-zinc-500 group-hover:translate-x-1 group-hover:text-zinc-200'
                        : 'font-light text-zinc-500 group-hover:translate-x-1 group-hover:text-[#0B0D12]'
                  }`}
                >
                  {sec.label}
                </span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Slide-Over Side Drawer Backdrop */}
      <div
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 backdrop-blur-xs transition-opacity duration-300 ${
          menuOpen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        } ${isDark ? 'bg-black/60' : 'bg-[#0B0D12]/25'}`}
      />

      {/* Slide-Over Side Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Portfolio navigation drawer"
        aria-hidden={!menuOpen}
        className={`fixed inset-y-0 right-0 z-45 flex w-full max-w-md flex-col justify-between border-l p-7 pt-20 transition-transform duration-300 ease-out sm:p-10 sm:pt-24 ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        } ${
          isDark
            ? 'border-white/12 bg-[#0B0E15] text-white shadow-[-24px_0_80px_rgba(0,0,0,0.7)]'
            : 'border-zinc-200 bg-white/96 text-[#0B0D12] shadow-[-24px_0_80px_rgba(11,13,18,0.12)] backdrop-blur-xl'
        }`}
      >
        <div>
          <div className="mb-8 flex items-center justify-between font-sans text-[11px] font-medium tracking-[0.2em] uppercase">
            <span className={isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'}>Navigation</span>
            <span className="text-zinc-500">Bogor · ID</span>
          </div>

          <ul className="space-y-1.5">
            {DRAWER_LINKS.map((item) => {
              const active = activeId === item.id
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`group flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left transition-colors ${
                      isDark ? 'hover:bg-white/[0.04]' : 'hover:bg-[#F4F8FD]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-sans text-[11px] font-medium tracking-[0.2em] ${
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
                        className={`font-display text-2xl tracking-tight transition-transform duration-200 group-hover:translate-x-1.5 sm:text-3xl ${
                          active
                            ? isDark
                              ? 'font-extrabold text-[#93C5FD]'
                              : 'font-extrabold text-[#245bdb]'
                            : isDark
                              ? 'font-light text-white group-hover:font-bold'
                              : 'font-light text-[#0B0D12] group-hover:font-bold'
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
        </div>

        <div
          className={`space-y-4 border-t pt-6 ${
            isDark ? 'border-white/10' : 'border-zinc-200/80'
          }`}
        >
          <p className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
            Direct Contact
          </p>
          <a
            href={`mailto:${settings.contactEmail}`}
            className={`flex items-center gap-2.5 font-sans text-sm font-normal transition-colors ${
              isDark ? 'text-zinc-200 hover:text-[#93C5FD]' : 'text-[#0B0D12] hover:text-[#245bdb]'
            }`}
          >
            <IconMail className="h-4 w-4 shrink-0" />
            <span className="truncate">{settings.contactEmail}</span>
          </a>

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 font-sans text-xs font-semibold text-white transition-colors ${
                isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
              }`}
            >
              <IconMessage className="h-4 w-4" />
              <span>WhatsApp ({whatsappDisplay})</span>
            </a>
          )}
        </div>
      </aside>
    </>
  )
}
