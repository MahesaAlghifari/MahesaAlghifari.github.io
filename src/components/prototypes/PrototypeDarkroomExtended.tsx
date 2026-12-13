import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  ABOUT_SNAPSHOT,
  DISCIPLINE_PILLARS,
  EXPERIENCE_ROWS,
  HIGHLIGHT_STATEMENTS,
  STACK_VISUAL_KEYS,
} from '@/data/portfolioExtended'
import { DISCIPLINE_FILTERS, resolveProjectDiscipline } from '@/data/projects'
import type { Project, ProjectDiscipline, SiteSettings } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { getStackItem, StackLogoIcon } from '@/components/work/StackLogoRegistry'
import {
  DisciplineIcon,
  IconArrowUpRight,
  IconCamera,
  IconCode,
  IconPenTool,
} from './PortfolioIcons'
import { PrototypeContactSection } from './PrototypeContactSection'
import { SectionOrnaments } from './SectionOrnaments'

interface PrototypeDarkroomExtendedProps {
  projects: Project[]
  settings: SiteSettings
}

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

type ExposureMode = 'natural' | 'monochrome' | 'cobalt'

export function PrototypeDarkroomExtended({ projects, settings }: PrototypeDarkroomExtendedProps) {
  const [workFilter, setWorkFilter] = useState<'All' | ProjectDiscipline>('All')
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const [wibTime, setWibTime] = useState(getBogorTime)
  const [exposureMode, setExposureMode] = useState<ExposureMode>('natural')
  const [activeDialIdx, setActiveDialIdx] = useState(0)
  const [activeEraIdx, setActiveEraIdx] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setWibTime(getBogorTime()), 30000)
    return () => window.clearInterval(id)
  }, [])

  const filteredProjects = useMemo(() => {
    if (workFilter === 'All') return projects
    return projects.filter((p) => resolveProjectDiscipline(p) === workFilter)
  }, [projects, workFilter])

  const spotlightIndex = useMemo(() => {
    if (activeSlug) {
      const idx = filteredProjects.findIndex((p) => p.slug === activeSlug)
      if (idx >= 0) return idx
    }
    return 0
  }, [activeSlug, filteredProjects])

  const spotlightProject = filteredProjects[spotlightIndex] ?? projects[0]
  const activeDial = DISCIPLINE_PILLARS[activeDialIdx] ?? DISCIPLINE_PILLARS[0]

  function handleDisciplineFilterJump(discipline: ProjectDiscipline) {
    setWorkFilter(discipline)
    setActiveSlug(null)
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
  }

  const portraitFilterClass =
    exposureMode === 'monochrome'
      ? 'grayscale contrast-125'
      : exposureMode === 'cobalt'
        ? 'saturate-75 contrast-110 brightness-95'
        : ''

  const leftHighlights = ABOUT_SNAPSHOT.highlights.slice(0, 2)
  const rightHighlights = ABOUT_SNAPSHOT.highlights.slice(2, 4)

  return (
    <div className="bg-[#08090C] text-[#F4F4F5]">
      {/* 1. Hero Section — Dark Mode Equivalent of Flow v2 (Full-Viewport, 0 Images) */}
      <section className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#08090C] via-[#0D121C] to-[#08090C] py-8 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-[#3B82F6]/14 blur-3xl"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 text-[#3B82F6]/18 sm:h-[540px] sm:w-[540px]"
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
          <p className="font-display text-[clamp(96px,22vw,290px)] font-extrabold tracking-[-0.06em] leading-[0.84] text-white/[0.04]">
            MAHESA.
          </p>
        </div>

        <div className="shell relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#101218]/90 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              <IconPenTool className="h-3.5 w-3.5 text-[#93C5FD]" />
              <span>Design</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#101218]/90 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              <IconCode className="h-3.5 w-3.5 text-[#93C5FD]" />
              <span>Web</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#101218]/90 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              <IconCamera className="h-3.5 w-3.5 text-[#93C5FD]" />
              <span>Photo</span>
            </span>
          </div>

          <span className="rounded-full border border-[#3B82F6]/30 bg-[#101218]/90 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#93C5FD]">
            00 / DARKROOM · 2026
          </span>
        </div>

        <div className="shell relative z-10 my-auto py-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#93C5FD] uppercase">
                MULTIDISCIPLINARY PORTFOLIO
              </p>
              <h1 className="font-display text-[clamp(44px,7.5vw,96px)] font-extrabold tracking-[-0.05em] leading-[0.92] text-white uppercase">
                DESIGN.
                <br />
                ENGINEERING.
                <br />
                LIGHT.
              </h1>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#3B82F6] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
                >
                  <span>Our Project</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-xs font-semibold text-white transition-colors hover:border-white/40"
                >
                  <span>About Mahesa</span>
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-4 lg:text-right">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                DARKROOM CRAFT · PRECISION CODE
              </p>
              <p className="font-display text-xl font-bold text-white">
                4+ Years · 24+ Projects
              </p>
            </div>
          </div>
        </div>

        <div className="shell relative z-10 flex items-center justify-between text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
          <span className="font-mono text-zinc-300">BOGOR · {wibTime} WIB</span>
          <button
            type="button"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-[#93C5FD] transition-colors hover:text-white"
          >
            SCROLL ↓
          </button>
        </div>
      </section>

      {/* 2. About (#about — 3-Column Centered Portrait Composition) */}
      <section
        id="about"
        className="relative scroll-mt-24 overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#08090C] via-[#0B0D14] to-[#08090C] py-16 sm:py-24"
      >
        <SectionOrnaments variant="about" theme="dark" />

        <div className="shell relative z-10">
          {/* Top Centered Header */}
          <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-[#93C5FD] uppercase">
                02 / ABOUT MAHESA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                AVAILABLE
              </span>
            </div>
            <h2 className="font-display text-[clamp(32px,4.4vw,52px)] font-extrabold tracking-[-0.04em] leading-[1.02] text-white">
              {ABOUT_SNAPSHOT.headline}
            </h2>
          </div>

          {/* 3-Column Centered Portrait Grid */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Info Flanking Portrait */}
            <div className="order-2 space-y-6 lg:order-1 lg:col-span-4 lg:text-right">
              <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                {ABOUT_SNAPSHOT.studioNote}
              </p>

              <div className="space-y-4">
                {leftHighlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center gap-3 lg:justify-end">
                      <span className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                        {item.label}
                      </span>
                      <span aria-hidden="true" className="hidden h-px w-8 bg-[#3B82F6] lg:inline-block" />
                    </div>
                    <p className="font-display text-2xl font-extrabold text-white">{item.value}</p>
                    <p className="font-mono text-[11px] text-[#93C5FD]">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Anchor Darkroom Proof Frame */}
            <div className="order-1 lg:order-2 lg:col-span-4">
              <div className="mx-auto max-w-[330px] border border-white/15 bg-[#050608] p-3.5 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
                <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] text-zinc-400">
                  <span>FRAME 00A // PROOF</span>
                  <span className="text-[#93C5FD]">ISO 200</span>
                </div>

                <div className="relative overflow-hidden bg-black">
                  <img
                    src={resolveMediaUrl(ABOUT_SNAPSHOT.portraitUrl)}
                    alt={ABOUT_SNAPSHOT.portraitCaption}
                    className={`aspect-[4/5] w-full object-cover object-top transition-all duration-500 ${portraitFilterClass}`}
                  />
                  {exposureMode === 'cobalt' && (
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#3B82F6]/15 mix-blend-color" />
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                  <span className="font-mono text-[10px] text-zinc-500">EXPOSURE:</span>
                  <div className="flex gap-1 font-mono text-[10px]">
                    {(['natural', 'monochrome', 'cobalt'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setExposureMode(mode)}
                        className={`px-2 py-0.5 uppercase transition-colors ${
                          exposureMode === mode
                            ? 'bg-[#3B82F6] font-bold text-white'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {mode === 'monochrome' ? 'B&W' : mode}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Info Flanking Portrait */}
            <div className="order-3 space-y-6 lg:col-span-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[11px]">
                <span className="text-[#93C5FD]">TELEMETRY</span>
                <span className="text-zinc-500">BOGOR · GMT+7</span>
              </div>

              <div className="space-y-4">
                {rightHighlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span aria-hidden="true" className="hidden h-px w-8 bg-[#3B82F6] lg:inline-block" />
                      <span className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                        {item.label}
                      </span>
                    </div>
                    <p className="font-display text-2xl font-extrabold text-white">{item.value}</p>
                    <p className="font-mono text-[11px] text-[#93C5FD]">{item.note}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
                >
                  <span>Our Project</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-10 items-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-white/35"
                >
                  Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Discipline (#disciplines — Interactive Aperture Dial, ZERO Logos) */}
      <section
        id="disciplines"
        className="relative scroll-mt-24 overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#08090C] to-[#0C1018] py-16 sm:py-24"
      >
        <SectionOrnaments variant="disciplines" theme="dark" />

        <div className="shell relative z-10">
          <div className="mb-10 flex items-end justify-between">
            <span className="font-mono text-xs tracking-[0.2em] text-[#93C5FD] uppercase">
              03 / APERTURE DIAL (DISCIPLINES)
            </span>
            <span className="font-mono text-xs text-zinc-500">SELECT MODE</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
              {DISCIPLINE_PILLARS.map((pillar, idx) => {
                const isSelected = activeDialIdx === idx
                return (
                  <button
                    key={pillar.code}
                    type="button"
                    onMouseEnter={() => setActiveDialIdx(idx)}
                    onClick={() => setActiveDialIdx(idx)}
                    className="flex w-full items-center justify-between py-6 text-left transition-colors"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isSelected ? 'text-[#3B82F6]' : 'text-zinc-600'
                        }`}
                      >
                        {pillar.code}
                      </span>
                      <span
                        className={`font-display text-2xl font-extrabold tracking-tight uppercase transition-all sm:text-3xl ${
                          isSelected ? 'translate-x-2 text-white' : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        {pillar.title}
                      </span>
                    </div>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? 'bg-[#3B82F6]' : 'bg-zinc-800'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            <div className="space-y-6 lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-12">
              <div className="flex items-center justify-between font-mono text-xs text-[#93C5FD]">
                <span>
                  MODE {activeDial.code} // {activeDial.shortTag.toUpperCase()}
                </span>
                <span className="font-bold text-white">{activeDial.metric}</span>
              </div>

              <h3 className="font-display text-[clamp(32px,4vw,52px)] font-extrabold tracking-tight text-white">
                {activeDial.title}
              </h3>

              <p className="max-w-xl text-base leading-relaxed text-zinc-400">{activeDial.focusNote}</p>

              <div className="grid grid-cols-2 gap-3 border-y border-white/10 py-5 font-mono text-xs text-zinc-300">
                {activeDial.deliverables.map((item, i) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <span className="text-[#93C5FD]">[0{i + 1}]</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleDisciplineFilterJump(activeDial.discipline)}
                className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#93C5FD] uppercase hover:text-white"
              >
                <span>Filter Our Project</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Tools & Stack (#stack — Darkroom Icon Matrix, Design & Code Stack Only) */}
      <section
        id="stack"
        className="relative scroll-mt-24 overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#08090C] to-[#0B0D12] py-14 sm:py-20"
      >
        <SectionOrnaments variant="stack" theme="dark" />

        <div className="shell relative z-10 space-y-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Tools &amp; Stack
            </h2>
            <span className="font-mono text-xs text-[#93C5FD]">DESIGN · CODE STACK</span>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-7">
            {STACK_VISUAL_KEYS.map((key) => {
              const item = getStackItem(key)
              return (
                <div
                  key={key}
                  className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-[#101218]/90 p-4 text-center backdrop-blur-xs transition-colors hover:border-[#3B82F6]/50"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/95">
                    <StackLogoIcon stackKey={key} className="h-6 w-6" />
                  </span>
                  <span className="text-[11px] font-medium text-zinc-300">{item?.label ?? key}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Our Project (#work — Frameless Exposure Crop-Mark Plate + Kinetic Index) */}
      <section
        id="work"
        className="relative scroll-mt-24 overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#0B0D12] to-[#08090C] py-16 sm:py-24"
      >
        <SectionOrnaments variant="work" theme="dark" />

        <div className="shell relative z-10">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-xs tracking-[0.18em] text-[#93C5FD] uppercase">
                05 / SELECTED PROJECTS
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white">Our Project</h2>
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
                    onClick={() => {
                      setWorkFilter(filter)
                      setActiveSlug(null)
                    }}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#3B82F6] text-white'
                        : 'border border-white/12 bg-[#101218] text-zinc-400 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <DisciplineIcon discipline={filter} className="h-3.5 w-3.5" />
                    <span>{filter}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {spotlightProject && (
            <Link
              to={`/work/${spotlightProject.slug}`}
              className="group relative grid grid-cols-1 items-end lg:grid-cols-12"
            >
              <div className="relative overflow-hidden bg-black lg:col-span-8">
                <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 z-20 h-5 w-5 border-t-2 border-l-2 border-[#93C5FD]" />
                <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 z-20 h-5 w-5 border-t-2 border-r-2 border-[#93C5FD]" />
                <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 z-20 h-5 w-5 border-b-2 border-l-2 border-[#93C5FD]" />
                <span aria-hidden="true" className="pointer-events-none absolute right-3 bottom-3 z-20 h-5 w-5 border-r-2 border-b-2 border-[#93C5FD]" />

                <span className="pointer-events-none absolute top-6 left-7 z-20 font-display text-6xl font-extrabold tracking-tighter text-white/30 select-none sm:text-7xl">
                  {String(spotlightIndex + 1).padStart(2, '0')}
                </span>
                <div className="pointer-events-none absolute top-6 right-6 z-20 inline-flex items-center gap-2 bg-[#08090C]/85 px-3 py-1 font-mono text-[11px] text-[#93C5FD] backdrop-blur-sm">
                  <DisciplineIcon discipline={resolveProjectDiscipline(spotlightProject)} className="h-3.5 w-3.5" />
                  <span>
                    {resolveProjectDiscipline(spotlightProject)} · {spotlightProject.year || '2026'}
                  </span>
                </div>

                <img
                  src={resolveMediaUrl(spotlightProject.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
                  alt={spotlightProject.name}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              <div className="relative z-10 mt-4 border border-white/15 bg-[#08090C]/92 p-6 backdrop-blur-md transition-transform duration-300 group-hover:translate-x-1 lg:col-span-5 lg:mt-0 lg:mb-6 lg:-ml-16">
                <div className="space-y-3">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#93C5FD] uppercase">
                    EXPOSURE PLATE · {spotlightProject.scopeLabel}
                  </p>
                  <h3 className="font-display text-2xl font-extrabold text-white group-hover:text-[#93C5FD] sm:text-3xl">
                    {spotlightProject.name}
                  </h3>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2">
                    {spotlightProject.stackKeys.slice(0, 5).map((key) => (
                      <span
                        key={key}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/95"
                      >
                        <StackLogoIcon stackKey={key} className="h-4 w-4" />
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#93C5FD]">
                    <span>Open Plate</span>
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {filteredProjects.map((project, idx) => {
              const discipline = resolveProjectDiscipline(project)
              const isSpotlight = spotlightProject?.slug === project.slug
              return (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  onMouseEnter={() => setActiveSlug(project.slug)}
                  onFocus={() => setActiveSlug(project.slug)}
                  className={`group grid grid-cols-12 items-center gap-3 px-2 py-4 transition-colors ${
                    isSpotlight ? 'bg-white/[0.04]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <span className={`col-span-2 font-mono text-xs font-semibold sm:col-span-1 ${isSpotlight ? 'text-[#93C5FD]' : 'text-zinc-500'}`}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="col-span-8 flex items-center gap-3 sm:col-span-5">
                    <DisciplineIcon discipline={discipline} className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                    <span
                      className={`truncate font-display text-base font-bold transition-transform duration-300 ${
                        isSpotlight
                          ? 'translate-x-2 text-[#93C5FD]'
                          : 'text-white group-hover:translate-x-2 group-hover:text-[#93C5FD]'
                      }`}
                    >
                      {project.name}
                    </span>
                  </div>

                  <span className="hidden font-mono text-xs text-zinc-400 sm:col-span-2 sm:block">
                    {project.year || '2026'}
                  </span>

                  <div className="hidden items-center gap-1.5 md:col-span-3 md:flex">
                    {project.stackKeys.slice(0, 4).map((key) => (
                      <span
                        key={key}
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/95"
                      >
                        <StackLogoIcon stackKey={key} className="h-3.5 w-3.5" />
                      </span>
                    ))}
                  </div>

                  <div className="col-span-2 flex justify-end sm:col-span-1">
                    <IconArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#93C5FD]" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. Experience (#experience — Staggered Architectural Chronology, ZERO Logos) */}
      <section
        id="experience"
        className="relative scroll-mt-24 overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#0A0C10] to-[#08090C] py-16 sm:py-24"
      >
        <SectionOrnaments variant="experience" theme="dark" />

        <div className="shell relative z-10">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-[#93C5FD] uppercase">
                06 / ARCHITECTURAL CHRONOLOGY
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white">
                Experience
              </h2>
            </div>
            <span className="font-mono text-xs text-zinc-500">2022 — NOW</span>
          </div>

          <div className="relative space-y-8 md:before:absolute md:before:inset-y-0 md:before:left-1/2 md:before:w-px md:before:bg-white/12">
            {EXPERIENCE_ROWS.map((row, idx) => {
              const isRight = idx % 2 === 1
              const isSelected = activeEraIdx === idx
              return (
                <div key={row.period + row.role} className="grid grid-cols-1 md:grid-cols-2 md:gap-12">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveEraIdx(idx)}
                    onClick={() => setActiveEraIdx(idx)}
                    className={`border-t py-5 text-left transition-colors ${
                      isRight ? 'md:col-start-2' : 'md:col-start-1 md:text-right'
                    } ${isSelected ? 'border-[#3B82F6]' : 'border-white/12 hover:border-white/30'}`}
                  >
                    <div
                      className={`flex items-center justify-between gap-3 font-mono text-xs ${
                        isRight ? '' : 'md:flex-row-reverse'
                      }`}
                    >
                      <span className={isSelected ? 'font-bold text-[#93C5FD]' : 'text-zinc-500'}>
                        {row.period}
                      </span>
                      <span className="text-zinc-500 uppercase">{row.discipline}</span>
                    </div>

                    <p className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                      {row.role}
                    </p>
                    <p className="mt-1 font-mono text-xs text-zinc-400">{row.place}</p>

                    {isSelected && <p className="mt-3 font-mono text-xs text-[#93C5FD]">{row.outcome}</p>}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 7. Highlights (#highlights — Monochrome Darkroom Manifesto, 0 Images) */}
      <section
        id="highlights"
        className="relative scroll-mt-24 overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#050608] to-[#0B0D14] py-16 sm:py-22"
      >
        <SectionOrnaments variant="highlights" theme="dark" />

        <div className="shell relative z-10 space-y-12">
          <div className="space-y-4">
            <span className="font-mono text-xs tracking-[0.2em] text-[#93C5FD] uppercase">
              07 / DARKROOM MANIFESTO
            </span>
            <p className="max-w-4xl font-display text-[clamp(28px,4vw,48px)] font-extrabold tracking-[-0.035em] leading-[1.08] text-white">
              &ldquo;{HIGHLIGHT_STATEMENTS.manifesto}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {HIGHLIGHT_STATEMENTS.lines.map((line) => (
              <div key={line.tag} className="space-y-3 py-6 md:px-6 md:first:pl-0 md:last:pr-0">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#93C5FD]">{line.tag} //</span>
                  <DisciplineIcon discipline={line.discipline} className="h-5 w-5 text-[#93C5FD]" />
                </div>
                <p className="font-display text-lg font-bold tracking-tight text-zinc-100">
                  {line.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact (#contact) */}
      <PrototypeContactSection settings={settings} variantStyle="darkroom" />
    </div>
  )
}
