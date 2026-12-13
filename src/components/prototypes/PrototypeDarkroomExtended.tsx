import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  ABOUT_SNAPSHOT,
  DISCIPLINE_PILLARS,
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
  const [activeHighlightIdx, setActiveHighlightIdx] = useState(0)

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
    <div className="relative overflow-x-clip bg-[#08090C] text-[#F4F4F5]">
      {/* Single Continuous Full-Page Backdrop */}
      <PageBackdrop theme="dark" />

      {/* 1. Hero Section */}
      <section
        id="hero"
        className="relative z-10 flex min-h-[100svh] flex-col justify-between bg-transparent pt-20 pb-8 sm:pt-24 sm:pb-10"
      >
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

        <div className="shell relative z-10 flex flex-wrap items-center justify-between gap-3 pr-28 sm:pr-32">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#101218]/90 px-3.5 py-1.5 font-sans text-xs font-medium text-white backdrop-blur-sm">
              <IconPenTool className="h-3.5 w-3.5 text-[#93C5FD]" />
              <span>Design</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#101218]/90 px-3.5 py-1.5 font-sans text-xs font-medium text-white backdrop-blur-sm">
              <IconCode className="h-3.5 w-3.5 text-[#93C5FD]" />
              <span>Web</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#101218]/90 px-3.5 py-1.5 font-sans text-xs font-medium text-white backdrop-blur-sm">
              <IconCamera className="h-3.5 w-3.5 text-[#93C5FD]" />
              <span>Photo</span>
            </span>
          </div>

          <span className="rounded-full border border-[#3B82F6]/30 bg-[#101218]/90 px-3.5 py-1.5 font-sans text-[11px] font-medium tracking-[0.2em] text-[#93C5FD] uppercase">
            00 / Darkroom · 2026
          </span>
        </div>

        <div className="shell relative z-10 my-auto py-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <p className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#93C5FD] uppercase">
                Multidisciplinary Portfolio
              </p>
              <h1 className="font-display text-[clamp(44px,7.5vw,96px)] tracking-[-0.04em] leading-[0.94] text-white uppercase">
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
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#3B82F6] px-6 py-3 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
                >
                  <span>Our Project</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 font-sans text-xs font-medium text-white transition-colors hover:border-white/40"
                >
                  <span>About Mahesa</span>
                </button>
              </div>
            </div>

            <div className="space-y-2.5 lg:col-span-4 lg:text-right">
              <p className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-400 uppercase">
                Darkroom Craft · Precision Code
              </p>
              <p className="font-display text-xl tracking-tight text-white">
                <span className="font-extrabold">4+</span>{' '}
                <span className="font-light">Years · </span>
                <span className="font-extrabold">24+</span>{' '}
                <span className="font-light">Projects</span>
              </p>
            </div>
          </div>
        </div>

        <div className="shell relative z-10 flex items-center justify-between font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
          <span className="text-zinc-300">Bogor · {wibTime} WIB</span>
          <button
            type="button"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-[#93C5FD] transition-colors hover:text-white"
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
        <SectionOrnaments variant="about" theme="dark" />

        <div className="shell relative z-10">
          <div className="mx-auto mb-10 max-w-2xl space-y-3 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#93C5FD] uppercase">
                01 / About Mahesa
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-3 py-0.5 font-sans text-[11px] font-medium tracking-[0.16em] text-emerald-400 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Available
              </span>
            </div>
            <h2 className="font-display text-[clamp(32px,4.4vw,52px)] tracking-[-0.035em] leading-[1.04] text-white">
              <span className="font-light">Design. Code. </span>
              <span className="font-extrabold">Capture.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Info Flanking Cutout */}
            <div className="order-2 space-y-6 lg:order-1 lg:col-span-4 lg:text-right">
              <p className="font-sans text-sm leading-relaxed font-light text-zinc-300 sm:text-base">
                {ABOUT_SNAPSHOT.studioNote}
              </p>

              <div className="space-y-4">
                {leftHighlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center gap-3 lg:justify-end">
                      <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                        {item.label}
                      </span>
                      <span aria-hidden="true" className="hidden h-px w-8 bg-[#3B82F6] lg:inline-block" />
                    </div>
                    <p className="font-display text-2xl font-extrabold text-white">{item.value}</p>
                    <p className="font-sans text-xs font-normal text-[#93C5FD]">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Cutout Portrait — Pure Alpha PNG, Zero Box Shadow/Background */}
            <div className="order-1 lg:order-2 lg:col-span-4">
              <div className="mx-auto max-w-[340px]">
                <div className="relative">
                  <img
                    src={resolveMediaUrl(ABOUT_SNAPSHOT.portraitUrl)}
                    alt={ABOUT_SNAPSHOT.portraitCaption}
                    className={`aspect-[4/5] w-full bg-transparent object-cover object-top [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] transition-all duration-500 ${portraitFilterClass}`}
                  />
                  {exposureMode === 'cobalt' && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#3B82F6]/15 mix-blend-color [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
                    />
                  )}
                </div>

                <div className="mt-2 flex items-center justify-center gap-3">
                  <span className="font-sans text-[11px] font-medium tracking-[0.16em] text-zinc-500 uppercase">
                    Tone
                  </span>
                  <div className="flex gap-1.5 font-sans text-[11px] font-medium tracking-wider uppercase">
                    {(['natural', 'monochrome', 'cobalt'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setExposureMode(mode)}
                        className={`rounded-full px-2.5 py-0.5 transition-colors ${
                          exposureMode === mode
                            ? 'bg-[#3B82F6] font-semibold text-white'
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

            {/* Right Info Flanking Cutout */}
            <div className="order-3 space-y-6 lg:col-span-4">
              <div className="flex items-center justify-between font-sans text-[11px] font-medium tracking-[0.2em] uppercase">
                <span className="text-[#93C5FD]">Telemetry</span>
                <span className="text-zinc-500">Bogor · GMT+7</span>
              </div>

              <div className="space-y-4">
                {rightHighlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span aria-hidden="true" className="hidden h-px w-8 bg-[#3B82F6] lg:inline-block" />
                      <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                        {item.label}
                      </span>
                    </div>
                    <p className="font-display text-2xl font-extrabold text-white">{item.value}</p>
                    <p className="font-sans text-xs font-normal text-[#93C5FD]">{item.note}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#3B82F6] px-4 py-2 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
                >
                  <span>Our Project</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-10 items-center rounded-full bg-white/[0.06] px-4 py-2 font-sans text-xs font-medium text-white transition-colors hover:bg-white/[0.12]"
                >
                  Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Merged Disciplines & Tools (#disciplines — 0 Images, 0 Ornaments, No Heavy Cards) */}
      <section
        id="disciplines"
        className="relative z-10 flex min-h-[100svh] scroll-mt-24 flex-col justify-center bg-transparent py-16 sm:py-24"
      >
        <div className="shell space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#93C5FD] uppercase">
                02 / Disciplines &amp; Stack
              </span>
              <h2 className="mt-2 font-display text-3xl tracking-tight text-white sm:text-4xl">
                <span className="font-light">Craft &amp; </span>
                <span className="font-extrabold">Capabilities</span>
              </h2>
            </div>
            <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
              Hover or select discipline
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12">
            {DISCIPLINE_PILLARS.map((pillar, idx) => {
              const isSelected = activeDialIdx === idx
              return (
                <button
                  key={pillar.code}
                  type="button"
                  onMouseEnter={() => setActiveDialIdx(idx)}
                  onFocus={() => setActiveDialIdx(idx)}
                  onClick={() => setActiveDialIdx(idx)}
                  className="group space-y-4 text-left transition-all duration-300"
                >
                  <div className="flex items-center justify-between font-sans text-[11px] font-medium tracking-[0.2em] uppercase">
                    <span className={isSelected ? 'text-[#93C5FD]' : 'text-zinc-600'}>
                      {pillar.code} · {pillar.shortTag}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 transition-colors ${
                        isSelected ? 'bg-[#3B82F6]/20 text-[#93C5FD]' : 'text-zinc-500'
                      }`}
                    >
                      {pillar.metric}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-2xl tracking-tight transition-all sm:text-3xl ${
                      isSelected
                        ? 'font-extrabold text-white drop-shadow-[0_0_20px_rgba(147,197,253,0.22)]'
                        : 'font-light text-zinc-500 group-hover:text-zinc-300'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                </button>
              )
            })}
          </div>

          {/* Dynamic Discipline Detail + Stack Panel */}
          <div
            key={activeDial.code}
            className="grid grid-cols-1 items-start gap-8 border-t border-white/10 pt-8 transition-all duration-300 lg:grid-cols-12"
          >
            <div className="space-y-4 lg:col-span-5">
              <p className="font-sans text-base leading-relaxed font-light text-zinc-200 sm:text-lg">
                {activeDial.focusNote}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 font-sans text-xs font-normal text-zinc-400">
                {activeDial.deliverables.map((item, i) => (
                  <span key={item}>
                    <span className="mr-1.5 font-medium text-[#93C5FD]">0{i + 1}</span>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <p className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                Core Tools &amp; Stack
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {activeDial.stackKeys.map((key) => {
                  const item = getStackItem(key)
                  return (
                    <div
                      key={key}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2"
                    >
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/95">
                        <StackLogoIcon stackKey={key} className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-sans text-xs font-medium text-zinc-200">
                        {item?.label ?? key}
                      </span>
                    </div>
                  )
                })}
                {activeDial.toolLabels?.map((label) => (
                  <span
                    key={label}
                    className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 font-sans text-xs font-medium text-zinc-200"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex lg:col-span-2 lg:justify-end">
              <button
                type="button"
                onClick={() => handleDisciplineFilterJump(activeDial.discipline)}
                className="inline-flex items-center gap-2 font-sans text-xs font-semibold tracking-[0.16em] text-[#93C5FD] uppercase transition-colors hover:text-white"
              >
                <span>Filter Projects</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Project (#work — Exposure Crop-Mark Plate + Kinetic Index) */}
      <section
        id="work"
        className="relative z-10 flex min-h-[100svh] scroll-mt-24 flex-col justify-center bg-transparent py-16 sm:py-24"
      >
        <SectionOrnaments variant="work" theme="dark" />

        <div className="shell relative z-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#93C5FD] uppercase">
                03 / Selected Projects
              </span>
              <h2 className="mt-2 font-display text-3xl tracking-tight text-white sm:text-4xl">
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
                    onClick={() => {
                      setWorkFilter(filter)
                      setActiveSlug(null)
                    }}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 font-sans text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#3B82F6] text-white'
                        : 'bg-[#101218]/80 text-zinc-400 hover:bg-[#151922] hover:text-white'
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

                <span className="pointer-events-none absolute top-6 left-7 z-20 font-display text-6xl font-light tracking-tighter text-white/35 select-none sm:text-7xl">
                  {String(spotlightIndex + 1).padStart(2, '0')}
                </span>
                <div className="pointer-events-none absolute top-6 right-6 z-20 inline-flex items-center gap-2 bg-[#08090C]/85 px-3 py-1 font-sans text-[11px] font-medium tracking-[0.14em] text-[#93C5FD] uppercase backdrop-blur-sm">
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
                  <p className="font-sans text-[11px] font-medium tracking-[0.18em] text-[#93C5FD] uppercase">
                    Exposure Plate · {spotlightProject.scopeLabel}
                  </p>
                  <h3 className="font-display text-2xl font-extrabold text-white group-hover:text-[#93C5FD] sm:text-3xl">
                    {spotlightProject.name}
                  </h3>
                </div>

                <div className="mt-5 flex items-center justify-between pt-3">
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
                  <span className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-[#93C5FD]">
                    <span>Open Plate</span>
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          <div className="mt-10 space-y-1">
            {filteredProjects.map((project, idx) => {
              const discipline = resolveProjectDiscipline(project)
              const isSpotlight = spotlightProject?.slug === project.slug
              return (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  onMouseEnter={() => setActiveSlug(project.slug)}
                  onFocus={() => setActiveSlug(project.slug)}
                  className={`group grid grid-cols-12 items-center gap-3 rounded-xl px-3 py-4 transition-colors ${
                    isSpotlight ? 'bg-white/[0.05]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <span
                    className={`col-span-2 font-sans text-[11px] font-medium tracking-[0.2em] sm:col-span-1 ${
                      isSpotlight ? 'text-[#93C5FD]' : 'text-zinc-500'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="col-span-8 flex items-center gap-3 sm:col-span-5">
                    <DisciplineIcon discipline={discipline} className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                    <span
                      className={`truncate font-display text-base transition-transform duration-300 ${
                        isSpotlight
                          ? 'translate-x-2 font-bold text-[#93C5FD]'
                          : 'font-light text-white group-hover:translate-x-2 group-hover:font-bold group-hover:text-[#93C5FD]'
                      }`}
                    >
                      {project.name}
                    </span>
                  </div>

                  <span className="hidden font-sans text-xs font-light text-zinc-400 sm:col-span-2 sm:block">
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

      {/* 5. Experience (#experience — Zero Ornaments, Full-Viewport) */}
      <PrototypeExperienceTimeline theme="dark" />

      {/* 6. Highlights (#highlights — Editorial Split + Interactive Principle Index) */}
      <section
        id="highlights"
        className="relative z-10 flex min-h-[100svh] scroll-mt-24 flex-col justify-center bg-transparent py-16 sm:py-24"
      >
        <SectionOrnaments variant="highlights" theme="dark" />

        <div className="shell relative z-10 space-y-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-9">
              <span className="inline-block font-sans text-[11px] font-medium tracking-[0.2em] text-[#93C5FD] uppercase">
                05 / Darkroom Manifesto
              </span>
              <p
                aria-label={HIGHLIGHT_STATEMENTS.manifesto}
                className="font-display text-[clamp(30px,4.5vw,56px)] font-light tracking-[-0.03em] leading-[1.08] text-white"
              >
                &ldquo;Design <strong className="font-extrabold">sharpens</strong> the message. Code{' '}
                <strong className="font-extrabold">delivers</strong> the speed. Photography{' '}
                <strong className="font-extrabold">freezes</strong> the truth.&rdquo;
              </p>
            </div>

            <div className="lg:col-span-3 lg:text-right">
              <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                Core Philosophy
              </span>
            </div>
          </div>

          {/* Interactive Principle Index with Thin Watermark Numbers */}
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
                      active ? 'translate-x-2' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`w-14 shrink-0 font-display text-4xl font-light tracking-tighter transition-colors sm:w-20 sm:text-5xl ${
                        active ? 'text-[#93C5FD]' : 'text-white/20 group-hover:text-white/45'
                      }`}
                    >
                      {line.tag}
                    </span>

                    <div className="flex flex-1 flex-wrap items-center justify-between gap-4">
                      <p
                        className={`font-display text-xl tracking-tight transition-colors sm:text-2xl ${
                          active ? 'font-bold text-white' : 'font-light text-zinc-300'
                        }`}
                      >
                        {line.text}
                      </p>

                      <span
                        className={`inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                          active ? 'text-[#93C5FD]' : 'text-zinc-500'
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
      <PrototypeContactSection settings={settings} variantStyle="darkroom" />
    </div>
  )
}
