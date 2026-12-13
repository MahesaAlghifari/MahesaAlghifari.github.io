import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  ABOUT_SNAPSHOT,
  DISCIPLINE_PILLARS,
  getVisibleWorkProjects,
  HIGHLIGHT_STATEMENTS,
} from '@/data/portfolioExtended'
import { DISCIPLINE_FILTERS, resolveProjectDiscipline } from '@/data/projects'
import type { Project, ProjectDiscipline, SiteSettings } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { getStackItem, StackLogoIcon } from '@/components/work/StackLogoRegistry'
import { PageBackdrop } from './PageBackdrop'
import {
  DisciplineIcon,
  IconArrowUpRight,
  IconCamera,
  IconCode,
  IconPenTool,
} from './PortfolioIcons'
import { PrototypeContactSection } from './PrototypeContactSection'
import { PrototypeExperienceTimeline } from './PrototypeExperienceTimeline'
import { SectionOrnaments } from './SectionOrnaments'

interface PrototypeUnifiedPortfolioProps {
  projects: Project[]
  settings: SiteSettings
  theme: 'light' | 'dark'
}

type ExposureMode = 'natural' | 'monochrome'

function getBogorTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '--:--'
  }
}

export function PrototypeUnifiedPortfolio({ projects, settings, theme }: PrototypeUnifiedPortfolioProps) {
  const isDark = theme === 'dark'
  const [workFilter, setWorkFilter] = useState<'All' | ProjectDiscipline>('All')
  const [wibTime, setWibTime] = useState(getBogorTime)
  const [exposureMode, setExposureMode] = useState<ExposureMode>('natural')
  const [activeDisciplineIdx, setActiveDisciplineIdx] = useState(0)
  const [activeHighlightIdx, setActiveHighlightIdx] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setWibTime(getBogorTime()), 30000)
    return () => window.clearInterval(id)
  }, [])

  const filteredProjects = useMemo(
    () => getVisibleWorkProjects(projects, workFilter, 4),
    [projects, workFilter],
  )

  const activePillar = DISCIPLINE_PILLARS[activeDisciplineIdx] ?? DISCIPLINE_PILLARS[0]

  function handleDisciplineJump(discipline: ProjectDiscipline) {
    setWorkFilter(discipline)
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
  }

  const portraitFilterClass = exposureMode === 'monochrome' ? 'grayscale contrast-125' : ''

  const leftHighlights = ABOUT_SNAPSHOT.highlights.slice(0, 2)
  const rightHighlights = ABOUT_SNAPSHOT.highlights.slice(2, 4)
  const accentText = isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'

  return (
    <div
      className={`relative overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#08090C] text-[#F4F4F5]' : 'bg-[#F4F8FD] text-[#0B0D12]'
      }`}
    >
      {/* Single Continuous Full-Page Backdrop */}
      <PageBackdrop theme={theme} />

      {/* 1. Hero Section */}
      <section
        id="hero"
        className="relative z-10 flex min-h-[100svh] flex-col justify-between bg-transparent pt-24 pb-8 sm:pt-28 sm:pb-10"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className={`pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 sm:h-[540px] sm:w-[540px] ${
            isDark ? 'text-[#3B82F6]/18' : 'text-[#245bdb]/14'
          }`}
          fill="none"
        >
          <circle cx="300" cy="300" r="240" stroke="currentColor" strokeWidth="1" />
          <circle cx="300" cy="300" r="175" stroke="currentColor" strokeWidth="0.75" strokeDasharray="6 8" />
          <path d="M60 300H540M300 60V540" stroke="currentColor" strokeWidth="0.5" opacity="0.55" />
        </svg>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 overflow-hidden text-center select-none"
        >
          <p
            className={`font-display text-[clamp(96px,22vw,290px)] font-extrabold tracking-[-0.06em] leading-[0.84] ${
              isDark ? 'text-white/[0.04]' : 'text-[#0B0D12]/[0.05]'
            }`}
          >
            MAHESA.
          </p>
        </div>

        <div className="shell relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: 'Design', Icon: IconPenTool },
              { label: 'Web', Icon: IconCode },
              { label: 'Photographer', Icon: IconCamera },
            ].map(({ label, Icon }) => (
              <span
                key={label}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium backdrop-blur-sm ${
                  isDark
                    ? 'border-white/12 bg-[#101218]/90 text-white'
                    : 'border-zinc-200/90 bg-white/85 text-[#0B0D12]'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${accentText}`} />
                <span>{label}</span>
              </span>
            ))}
          </div>

          <span
            className={`rounded-full border px-3.5 py-1.5 font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
              isDark
                ? 'border-[#3B82F6]/30 bg-[#101218]/90 text-[#93C5FD]'
                : 'border-[#245bdb]/25 bg-white/80 text-[#245bdb]'
            }`}
          >
            00 / Portfolio · 2026
          </span>
        </div>

        <div className="shell relative z-10 my-auto py-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <p className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                Multidisciplinary Portfolio
              </p>
              <h1
                className={`font-display text-[clamp(44px,7.5vw,96px)] tracking-[-0.04em] leading-[0.94] uppercase ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                <span className="font-light">Design.</span>
                <br />
                <span className="font-extrabold">Engineering.</span>
                <br />
                <span className="font-light">Light.</span>
              </h1>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 font-sans text-xs font-semibold text-white transition-colors ${
                    isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                  }`}
                >
                  <span>Our Project</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-6 py-3 font-sans text-xs font-medium transition-colors ${
                    isDark
                      ? 'border-white/20 bg-white/[0.04] text-white hover:border-white/40'
                      : 'border-zinc-300 bg-white/85 text-[#0B0D12] hover:border-[#0B0D12]'
                  }`}
                >
                  <span>About Mahesa</span>
                </button>
              </div>
            </div>

            <div className="space-y-2.5 lg:col-span-4 lg:text-right">
              <p
                className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                Visual Design · UI/UX · Web Dev
              </p>
              <p className={`font-display text-xl tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-extrabold">2020 — 2026</span>
                <span className="font-light"> · Cross-Functional</span>
              </p>
            </div>
          </div>
        </div>

        <div
          className={`shell relative z-10 flex items-center justify-between font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
            isDark ? 'text-zinc-400' : 'text-zinc-500'
          }`}
        >
          <span className={isDark ? 'text-zinc-300' : 'text-[#0B0D12]'}>Bogor · {wibTime} WIB</span>
          <button
            type="button"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className={`transition-colors ${
              isDark ? 'text-[#93C5FD] hover:text-white' : 'text-[#245bdb] hover:text-[#0B0D12]'
            }`}
          >
            Scroll ↓
          </button>
        </div>
      </section>

      {/* 2. About (#about — True Alpha Cutout Portrait Centered) */}
      <section
        id="about"
        className="relative z-10 flex min-h-[100svh] scroll-mt-24 flex-col justify-center bg-transparent py-16 sm:py-24"
      >
        <SectionOrnaments variant="about" theme={theme} />

        <div className="shell relative z-10">
          <div className="mx-auto mb-10 max-w-2xl space-y-3 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                01 / About Mahesa
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
                  isDark ? 'bg-emerald-500/12 text-emerald-400' : 'bg-emerald-500/10 text-emerald-700'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-emerald-400' : 'bg-emerald-500'}`} />
                Available
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-0.5 font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
                  isDark
                    ? 'border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#93C5FD]'
                    : 'border-[#245bdb]/20 bg-[#245bdb]/[0.06] text-[#245bdb]'
                }`}
              >
                AI Engineering
              </span>
            </div>
            <h2
              className={`font-display text-[clamp(32px,4.4vw,52px)] tracking-[-0.035em] leading-[1.04] ${
                isDark ? 'text-white' : 'text-[#0B0D12]'
              }`}
            >
              <span className="font-light">Design. Code. </span>
              <span className="font-extrabold">Capture.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Info Flanking Cutout */}
            <div className="order-2 space-y-6 lg:order-1 lg:col-span-4 lg:text-right">
              <p
                className={`font-sans text-sm leading-relaxed font-light sm:text-base ${
                  isDark ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                {ABOUT_SNAPSHOT.studioNote}
              </p>

              <div className="space-y-4">
                {leftHighlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center gap-3 lg:justify-end">
                      <span
                        className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                          isDark ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`hidden h-px w-8 lg:inline-block ${
                          isDark ? 'bg-[#3B82F6]' : 'bg-[#245bdb]'
                        }`}
                      />
                    </div>
                    <p className={`font-display text-2xl font-extrabold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                      {item.value}
                    </p>
                    <p className={`font-sans text-xs font-normal ${accentText}`}>{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Cutout Portrait */}
            <div className="order-1 lg:order-2 lg:col-span-4">
              <div className="mx-auto max-w-[340px]">
                <img
                  src={resolveMediaUrl(ABOUT_SNAPSHOT.portraitUrl)}
                  alt={ABOUT_SNAPSHOT.portraitCaption}
                  className={`aspect-[4/5] w-full bg-transparent object-cover object-top [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] transition-all duration-500 ${portraitFilterClass}`}
                />

                <div className="mt-2 flex items-center justify-center gap-3">
                  <span
                    className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
                      isDark ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    Tone
                  </span>
                  <div className="flex gap-1.5 font-sans text-[11px] font-medium tracking-wider uppercase">
                    {(['natural', 'monochrome'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setExposureMode(mode)}
                        className={`rounded-full px-2.5 py-0.5 transition-colors ${
                          exposureMode === mode
                            ? isDark
                              ? 'bg-[#3B82F6] font-semibold text-white'
                              : 'bg-[#245bdb] font-semibold text-white'
                            : isDark
                              ? 'text-zinc-400 hover:text-white'
                              : 'text-zinc-500 hover:text-[#0B0D12]'
                        }`}
                      >
                        {mode === 'monochrome' ? 'B&W' : 'Natural'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Info Flanking Cutout */}
            <div className="order-3 space-y-6 lg:col-span-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-sans text-[11px] font-medium tracking-[0.2em] uppercase">
                <span className={accentText}>Core Strengths</span>
                <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>Open for Full-Time &amp; Contract</span>
              </div>

              <div className="space-y-4">
                {rightHighlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`hidden h-px w-8 lg:inline-block ${
                          isDark ? 'bg-[#3B82F6]' : 'bg-[#245bdb]'
                        }`}
                      />
                      <span
                        className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                          isDark ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <p className={`font-display text-2xl font-extrabold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                      {item.value}
                    </p>
                    <p className={`font-sans text-xs font-normal ${accentText}`}>{item.note}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-semibold text-white transition-colors ${
                    isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                  }`}
                >
                  <span>Our Project</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`inline-flex min-h-10 items-center rounded-full px-4 py-2 font-sans text-xs font-medium transition-colors ${
                    isDark
                      ? 'bg-white/[0.06] text-white hover:bg-white/[0.12]'
                      : 'bg-white/80 text-[#0B0D12] hover:bg-white'
                  }`}
                >
                  Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Craft & Capabilities (#disciplines — Darkroom v2 3-Col Clean Selector + Large Tool Logos Only) */}
      <section
        id="disciplines"
        className="relative z-10 flex min-h-[100svh] scroll-mt-24 flex-col justify-center bg-transparent py-16 sm:py-24"
      >
        <div className="shell space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                02 / Disciplines &amp; Stack
              </span>
              <h2 className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-light">Craft &amp; </span>
                <span className="font-extrabold">Capabilities</span>
              </h2>
            </div>
            <span
              className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                isDark ? 'text-zinc-400' : 'text-zinc-500'
              }`}
            >
              Hover or select discipline
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12">
            {DISCIPLINE_PILLARS.map((pillar, idx) => {
              const isSelected = activeDisciplineIdx === idx
              return (
                <button
                  key={pillar.code}
                  type="button"
                  onMouseEnter={() => setActiveDisciplineIdx(idx)}
                  onFocus={() => setActiveDisciplineIdx(idx)}
                  onClick={() => setActiveDisciplineIdx(idx)}
                  className="group space-y-3 text-left transition-all duration-300"
                >
                  <div className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase">
                    <span className={isSelected ? accentText : isDark ? 'text-zinc-400' : 'text-zinc-400'}>
                      {pillar.code} · {pillar.shortTag}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-2xl tracking-tight transition-all sm:text-3xl ${
                      isSelected
                        ? isDark
                          ? 'font-extrabold text-white drop-shadow-[0_0_20px_rgba(147,197,253,0.22)]'
                          : 'font-extrabold text-[#0B0D12]'
                        : isDark
                          ? 'font-light text-zinc-400 group-hover:text-zinc-200'
                          : 'font-light text-zinc-400 group-hover:text-zinc-700'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                </button>
              )
            })}
          </div>

          {/* Large Tool Logos Stage — Zero Metric / FocusNote / Deliverables */}
          <div
            key={activePillar.code}
            className={`flex flex-col justify-between gap-8 border-t pt-10 transition-all duration-300 lg:flex-row lg:items-end ${
              isDark ? 'border-white/10' : 'border-zinc-200/80'
            }`}
          >
            <div className="flex flex-1 flex-wrap items-center gap-4 sm:gap-6">
              {activePillar.stackKeys.map((key) => {
                const item = getStackItem(key)
                return (
                  <div
                    key={key}
                    className="group flex flex-col items-center gap-2.5 text-center transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span
                      className={`inline-flex items-center justify-center rounded-2xl border p-2 sm:p-2.5 ${
                        isDark
                          ? 'border-white/10 bg-white/95 shadow-sm'
                          : 'border-zinc-200/70 bg-white/85 shadow-2xs'
                      }`}
                    >
                      <StackLogoIcon stackKey={key} className="h-12 w-12 sm:h-14 sm:w-14" />
                    </span>
                    <span
                      className={`font-sans text-xs font-medium transition-colors ${
                        isDark
                          ? 'text-zinc-400 group-hover:text-white'
                          : 'text-zinc-600 group-hover:text-[#0B0D12]'
                      }`}
                    >
                      {item?.label ?? key}
                    </span>
                  </div>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => handleDisciplineJump(activePillar.discipline)}
              className={`inline-flex shrink-0 items-center gap-2 font-sans text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
                isDark ? 'text-[#93C5FD] hover:text-white' : 'text-[#245bdb] hover:text-[#0B0D12]'
              }`}
            >
              <span>Filter Our Project</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Our Project (#work — 04 Flow v2 Behance-Style 2-Column Compact Showcase) */}
      <section
        id="work"
        className="relative z-10 flex min-h-[100svh] scroll-mt-24 flex-col justify-center bg-transparent py-16 sm:py-24"
      >
        <SectionOrnaments variant="work" theme={theme} />

        <div className="shell relative z-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                03 / Selected Showcase
              </span>
              <h2
                className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                <span className="font-light">Our </span>
                <span className="font-extrabold">Project</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {DISCIPLINE_FILTERS.map((filter) => {
                const active = workFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setWorkFilter(filter)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-colors ${
                      active
                        ? isDark
                          ? 'bg-[#3B82F6] text-white'
                          : 'bg-[#0B0D12] text-white'
                        : isDark
                          ? 'bg-[#101218]/80 text-zinc-400 hover:bg-[#151922] hover:text-white'
                          : 'bg-white/80 text-zinc-600 hover:bg-white hover:text-[#0B0D12]'
                    }`}
                  >
                    <DisciplineIcon discipline={filter} className="h-3.5 w-3.5" />
                    <span>{filter}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {filteredProjects.map((project, idx) => {
              const discipline = resolveProjectDiscipline(project)
              const indexLabel = String(idx + 1).padStart(2, '0')
              return (
                <Link key={project.slug} to={`/work/${project.slug}`} className="group block">
                  <div
                    className={`relative aspect-[16/10] overflow-hidden rounded-xl ${
                      isDark ? 'bg-[#101218]' : 'bg-zinc-200/70'
                    }`}
                  >
                    <img
                      src={resolveMediaUrl(project.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
                      alt={project.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#0B0D12]/80 via-[#0B0D12]/20 to-[#0B0D12]/35 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 font-sans text-[11px] font-medium text-[#0B0D12]">
                          <DisciplineIcon discipline={discipline} className="h-3.5 w-3.5 text-[#245bdb]" />
                          <span>{discipline}</span>
                        </span>
                        <span className="rounded-full bg-black/75 px-2.5 py-1 font-sans text-[11px] font-medium tracking-[0.14em] text-white">
                          {project.year || '2026'}
                        </span>
                      </div>

                      <div className="flex justify-end">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold text-white shadow-sm ${
                            isDark ? 'bg-[#3B82F6]' : 'bg-[#245bdb]'
                          }`}
                        >
                          <span>View Case Study ↗</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-3 px-0.5">
                    <div className="min-w-0">
                      <h3
                        className={`truncate font-display text-base font-bold transition-colors ${
                          isDark
                            ? 'text-white group-hover:text-[#93C5FD]'
                            : 'text-[#0B0D12] group-hover:text-[#245bdb]'
                        }`}
                      >
                        {project.name}
                      </h3>
                      <p className={`truncate font-sans text-xs font-light ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                        {project.scopeLabel}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <div className="flex items-center gap-1.5">
                        {project.stackKeys.slice(0, 4).map((key) => (
                          <span
                            key={key}
                            title={getStackItem(key)?.label ?? key}
                            className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
                              isDark ? 'bg-white/95' : 'border border-zinc-200/80 bg-white'
                            }`}
                          >
                            <StackLogoIcon stackKey={key} className="h-4 w-4" />
                          </span>
                        ))}
                      </div>
                      <span
                        className={`font-sans text-[11px] font-medium tracking-[0.16em] ${
                          isDark ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {indexLabel}
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Experience (#experience — Center-Line Timeline) */}
      <PrototypeExperienceTimeline theme={theme} />

      {/* 6. Highlights (#highlights — 05 / Darkroom Manifesto Editorial Split + Principle Index) */}
      <section
        id="highlights"
        className="relative z-10 flex min-h-[100svh] scroll-mt-24 flex-col justify-center bg-transparent py-16 sm:py-24"
      >
        <SectionOrnaments variant="highlights" theme={theme} />

        <div className="shell relative z-10 space-y-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-9">
              <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                05 / Darkroom Manifesto
              </span>
              <p
                aria-label={HIGHLIGHT_STATEMENTS.manifesto}
                className={`font-display text-[clamp(30px,4.5vw,56px)] font-light tracking-[-0.03em] leading-[1.08] ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                &ldquo;Design <strong className="font-extrabold">sharpens</strong> the message. Code{' '}
                <strong className="font-extrabold">delivers</strong> the speed. Photography{' '}
                <strong className="font-extrabold">freezes</strong> the truth.&rdquo;
              </p>
            </div>

            <div className="lg:col-span-3 lg:text-right">
              <span
                className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                Core Philosophy
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-10 lg:col-start-3">
              {HIGHLIGHT_STATEMENTS.lines.map((line, idx) => {
                const active = activeHighlightIdx === idx
                return (
                  <div
                    key={line.tag}
                    onMouseEnter={() => setActiveHighlightIdx(idx)}
                    onClick={() => setActiveHighlightIdx(idx)}
                    className={`group flex cursor-pointer items-center gap-6 py-3 transition-all duration-300 sm:gap-10 ${
                      active ? 'translate-x-2' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`w-14 shrink-0 font-display text-4xl font-light tracking-tighter transition-colors sm:w-20 sm:text-5xl ${
                        active
                          ? accentText
                          : isDark
                            ? 'text-white/20 group-hover:text-white/45'
                            : 'text-zinc-300 group-hover:text-zinc-500'
                      }`}
                    >
                      {line.tag}
                    </span>

                    <div className="flex flex-1 flex-wrap items-center justify-between gap-4">
                      <p
                        className={`font-display text-xl tracking-tight transition-colors sm:text-2xl ${
                          active
                            ? isDark
                              ? 'font-bold text-white'
                              : 'font-bold text-[#0B0D12]'
                            : isDark
                              ? 'font-light text-zinc-300'
                              : 'font-light text-zinc-700'
                        }`}
                      >
                        {line.text}
                      </p>

                      <span
                        className={`inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                          active ? accentText : isDark ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        <DisciplineIcon discipline={line.discipline} className="h-4 w-4" />
                        <span>{line.discipline}</span>
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Contact (#contact) */}
      <PrototypeContactSection settings={settings} variantStyle={isDark ? 'darkroom' : 'swiss'} />
    </div>
  )
}
