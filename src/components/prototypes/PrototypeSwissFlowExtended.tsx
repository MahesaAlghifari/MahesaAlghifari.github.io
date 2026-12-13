import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  ABOUT_SNAPSHOT,
  DISCIPLINE_PILLARS,
  EXPERIENCE_ROWS,
  getVisibleWorkProjects,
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

interface PrototypeSwissFlowExtendedProps {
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

export function PrototypeSwissFlowExtended({ projects, settings }: PrototypeSwissFlowExtendedProps) {
  const [workFilter, setWorkFilter] = useState<'All' | ProjectDiscipline>('All')
  const [wibTime, setWibTime] = useState(getBogorTime)
  const [portraitMono, setPortraitMono] = useState(false)
  const [aboutTab, setAboutTab] = useState<'profile' | 'coords'>('profile')
  const [activeDisciplineIdx, setActiveDisciplineIdx] = useState(0)
  const [activeExpIdx, setActiveExpIdx] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setWibTime(getBogorTime()), 30000)
    return () => window.clearInterval(id)
  }, [])

  const filteredProjects = useMemo(
    () => getVisibleWorkProjects(projects, workFilter, 4),
    [projects, workFilter],
  )

  function handleDisciplineJump(discipline: ProjectDiscipline) {
    setWorkFilter(discipline)
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
  }

  const leftHighlights = ABOUT_SNAPSHOT.highlights.slice(0, 2)
  const rightHighlights = ABOUT_SNAPSHOT.highlights.slice(2, 4)

  return (
    <div className="bg-white text-[#0B0D12]">
      {/* 1. Hero Section (Flow v2 Full-Screen Typographic Poster, 0 Images) */}
      <section className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden border-b border-zinc-200/80 bg-gradient-to-b from-[#EEF4FA] via-[#F7FAFD] to-white py-8 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-[#245bdb]/12 blur-3xl"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 text-[#245bdb]/14 sm:h-[540px] sm:w-[540px]"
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
          <p className="font-display text-[clamp(96px,22vw,290px)] font-extrabold tracking-[-0.06em] leading-[0.84] text-[#0B0D12]/[0.05]">
            MAHESA.
          </p>
        </div>

        <div className="shell relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#0B0D12] backdrop-blur-sm">
              <IconPenTool className="h-3.5 w-3.5 text-[#245bdb]" />
              <span>Design</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#0B0D12] backdrop-blur-sm">
              <IconCode className="h-3.5 w-3.5 text-[#245bdb]" />
              <span>Web</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#0B0D12] backdrop-blur-sm">
              <IconCamera className="h-3.5 w-3.5 text-[#245bdb]" />
              <span>Photo</span>
            </span>
          </div>

          <span className="rounded-full border border-[#245bdb]/25 bg-white/80 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#245bdb]">
            00 / PORTFOLIO · 2026
          </span>
        </div>

        <div className="shell relative z-10 my-auto py-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#245bdb] uppercase">
                MULTIDISCIPLINARY PORTFOLIO
              </p>
              <h1 className="font-display text-[clamp(44px,7.5vw,96px)] font-extrabold tracking-[-0.05em] leading-[0.92] text-[#0B0D12] uppercase">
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
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0B0D12] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#245bdb]"
                >
                  <span>Our Project</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-300 bg-white/85 px-6 py-3 text-xs font-semibold text-[#0B0D12] transition-colors hover:border-[#0B0D12]"
                >
                  <span>About Mahesa</span>
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-4 lg:text-right">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-zinc-500 uppercase">
                SWISS CLARITY · PRECISION CODE
              </p>
              <p className="font-display text-xl font-bold text-[#0B0D12]">
                4+ Years · 24+ Projects
              </p>
            </div>
          </div>
        </div>

        <div className="shell relative z-10 flex items-center justify-between text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
          <span className="font-mono text-[#0B0D12]">BOGOR · {wibTime} WIB</span>
          <button
            type="button"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-[#245bdb] transition-colors hover:text-[#0B0D12]"
          >
            SCROLL ↓
          </button>
        </div>
      </section>

      {/* 2. About (#about — 3-Column Centered Portrait Composition) */}
      <section
        id="about"
        className="relative scroll-mt-24 overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-white via-[#F7FAFD] to-white py-16 sm:py-24"
      >
        <SectionOrnaments variant="about" theme="light" />

        <div className="shell relative z-10">
          {/* Top Centered Header */}
          <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
                02 / ABOUT MAHESA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                AVAILABLE
              </span>
            </div>
            <h2 className="font-display text-[clamp(32px,4.4vw,52px)] font-extrabold tracking-[-0.04em] leading-[1.02] text-[#0B0D12]">
              {ABOUT_SNAPSHOT.headline}
            </h2>
          </div>

          {/* 3-Column Centered Portrait Grid */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Info Flanking Portrait */}
            <div className="order-2 space-y-6 lg:order-1 lg:col-span-4 lg:text-right">
              <p className="text-sm leading-relaxed font-medium text-zinc-700 sm:text-base">
                {ABOUT_SNAPSHOT.studioNote}
              </p>

              <div className="space-y-4">
                {leftHighlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center gap-3 lg:justify-end">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                        {item.label}
                      </span>
                      <span aria-hidden="true" className="hidden h-px w-8 bg-[#245bdb] lg:inline-block" />
                    </div>
                    <p className="font-display text-2xl font-extrabold text-[#0B0D12]">{item.value}</p>
                    <p className="font-mono text-[11px] text-[#245bdb]">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Anchor Portrait */}
            <div className="order-1 lg:order-2 lg:col-span-4">
              <div className="mx-auto max-w-[330px]">
                <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-2 shadow-[0_24px_65px_rgba(36,91,219,0.12)]">
                  <div className="relative overflow-hidden rounded-xl bg-zinc-100">
                    <img
                      src={resolveMediaUrl(ABOUT_SNAPSHOT.portraitUrl)}
                      alt={ABOUT_SNAPSHOT.portraitCaption}
                      className={`aspect-[4/5] w-full object-cover object-top transition-all duration-500 ${
                        portraitMono ? 'grayscale contrast-125' : ''
                      }`}
                    />
                    <span className="pointer-events-none absolute top-3 left-3 bg-[#0B0D12] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-widest text-white">
                      &apos;22 — &apos;26
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between px-1">
                    <span className="font-mono text-[10px] text-zinc-500">
                      {ABOUT_SNAPSHOT.portraitCaption}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPortraitMono((prev) => !prev)}
                      className="font-mono text-[10px] font-bold tracking-wider text-[#245bdb] uppercase hover:underline"
                    >
                      [{portraitMono ? 'COLOR' : 'B&W MONO'}]
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Info Flanking Portrait */}
            <div className="order-3 space-y-6 lg:col-span-4">
              <div className="flex gap-4 border-b border-zinc-200 pb-2" role="tablist" aria-label="About details">
                <button
                  type="button"
                  role="tab"
                  aria-selected={aboutTab === 'profile'}
                  onClick={() => setAboutTab('profile')}
                  className={`border-b-2 pb-1 font-mono text-[11px] font-semibold transition-colors ${
                    aboutTab === 'profile'
                      ? 'border-[#0B0D12] text-[#0B0D12]'
                      : 'border-transparent text-zinc-400 hover:text-zinc-700'
                  }`}
                >
                  01 · PROFILE
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={aboutTab === 'coords'}
                  onClick={() => setAboutTab('coords')}
                  className={`border-b-2 pb-1 font-mono text-[11px] font-semibold transition-colors ${
                    aboutTab === 'coords'
                      ? 'border-[#0B0D12] text-[#0B0D12]'
                      : 'border-transparent text-zinc-400 hover:text-zinc-700'
                  }`}
                >
                  02 · TELEMETRY
                </button>
              </div>

              {aboutTab === 'profile' ? (
                <div className="space-y-4">
                  {rightHighlights.map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span aria-hidden="true" className="hidden h-px w-8 bg-[#245bdb] lg:inline-block" />
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                          {item.label}
                        </span>
                      </div>
                      <p className="font-display text-2xl font-extrabold text-[#0B0D12]">{item.value}</p>
                      <p className="font-mono text-[11px] text-[#245bdb]">{item.note}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="divide-y divide-zinc-200 border-b border-zinc-200">
                  <div className="py-2.5">
                    <span className="font-mono text-[10px] text-zinc-400 uppercase">TAGLINE</span>
                    <p className="mt-1 text-sm font-semibold text-[#0B0D12]">{ABOUT_SNAPSHOT.tagline}</p>
                  </div>
                  <div className="py-2.5">
                    <span className="font-mono text-[10px] text-zinc-400 uppercase">FOCUS</span>
                    <p className="mt-1 font-mono text-xs font-semibold text-[#245bdb]">
                      Design · Web Engineering · Photography
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#0B0D12] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#245bdb]"
                >
                  <span>Our Project</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-10 items-center rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B0D12] transition-colors hover:border-[#0B0D12]"
                >
                  Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Discipline (#disciplines — Kinetic Typographic Bands, ZERO Logos) */}
      <section
        id="disciplines"
        className="relative scroll-mt-24 overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-[#F7FAFD] to-[#EEF4FA]/65 py-16 sm:py-24"
      >
        <SectionOrnaments variant="disciplines" theme="light" />

        <div className="shell relative z-10">
          <div className="mb-10 flex items-end justify-between">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
              03 / DISCIPLINES (INTERACTIVE)
            </span>
            <span className="font-mono text-xs text-zinc-500">HOVER OR SELECT</span>
          </div>

          <div className="divide-y divide-zinc-300/80 border-y border-zinc-300/80">
            {DISCIPLINE_PILLARS.map((pillar, idx) => {
              const isActive = activeDisciplineIdx === idx
              return (
                <div
                  key={pillar.code}
                  onMouseEnter={() => setActiveDisciplineIdx(idx)}
                  onClick={() => setActiveDisciplineIdx(idx)}
                  className="cursor-pointer py-7 transition-colors sm:py-9"
                >
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-baseline">
                    <div
                      className={`flex items-baseline gap-5 transition-transform duration-300 ${
                        isActive ? 'translate-x-2 sm:translate-x-4' : ''
                      }`}
                    >
                      <span
                        className={`font-mono text-sm font-bold ${
                          isActive ? 'text-[#245bdb]' : 'text-zinc-400'
                        }`}
                      >
                        {pillar.code}
                      </span>
                      <h3
                        className={`font-display text-[clamp(30px,5vw,64px)] font-extrabold tracking-[-0.04em] leading-none uppercase transition-colors ${
                          isActive ? 'text-[#0B0D12]' : 'text-zinc-400'
                        }`}
                      >
                        {pillar.title}
                      </h3>
                    </div>

                    <span
                      className={`font-mono text-xs font-semibold tracking-wider uppercase ${
                        isActive ? 'text-[#245bdb]' : 'text-zinc-400'
                      }`}
                    >
                      {pillar.metric}
                    </span>
                  </div>

                  {isActive && (
                    <div className="mt-6 grid grid-cols-1 items-center gap-6 border-t border-dashed border-zinc-300 pt-5 md:grid-cols-12">
                      <p className="text-sm font-medium text-zinc-700 md:col-span-5">
                        {pillar.focusNote}
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-zinc-600 md:col-span-5">
                        {pillar.deliverables.map((item) => (
                          <span key={item} className="before:mr-1.5 before:text-[#245bdb] before:content-['/']">
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="md:col-span-2 md:text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDisciplineJump(pillar.discipline)
                          }}
                          className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#245bdb] uppercase hover:underline"
                        >
                          <span>Filter Work</span>
                          <span>→</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Tools & Stack (#stack — Design & Engineering Stack Only) */}
      <section
        id="stack"
        className="relative scroll-mt-24 overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-white to-[#F7FAFD]/60 py-14 sm:py-20"
      >
        <SectionOrnaments variant="stack" theme="light" />

        <div className="shell relative z-10 space-y-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D12] sm:text-3xl">
              Tools &amp; Stack
            </h2>
            <span className="font-mono text-xs text-[#245bdb]">DESIGN · CODE STACK</span>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-7">
            {STACK_VISUAL_KEYS.map((key) => {
              const item = getStackItem(key)
              return (
                <div
                  key={key}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-center backdrop-blur-xs transition-colors hover:border-[#245bdb]/45 hover:bg-white"
                >
                  <StackLogoIcon stackKey={key} className="h-8 w-8" />
                  <span className="text-[11px] font-semibold text-[#0B0D12]">{item?.label ?? key}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Our Project (#work — Behance-Style Compact 2-Column Showcase) */}
      <section
        id="work"
        className="relative scroll-mt-24 overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-[#F7FAFD] to-white py-16 sm:py-24"
      >
        <SectionOrnaments variant="work" theme="light" />

        <div className="shell relative z-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-6">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#245bdb] uppercase">
                05 / SELECTED SHOWCASE
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0B0D12] sm:text-4xl">
                Our Project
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
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#0B0D12] text-white'
                        : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-[#0B0D12]'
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
                  {/* Compact Behance Visual Cover */}
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-100">
                    <img
                      src={resolveMediaUrl(project.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
                      alt={project.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    {/* Subtle Dark Hover Overlay */}
                    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#0B0D12]/80 via-[#0B0D12]/20 to-[#0B0D12]/35 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#0B0D12]">
                          <DisciplineIcon discipline={discipline} className="h-3.5 w-3.5 text-[#245bdb]" />
                          <span>{discipline}</span>
                        </span>
                        <span className="rounded-full bg-black/75 px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
                          {project.year || '2026'}
                        </span>
                      </div>

                      <div className="flex justify-end">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#245bdb] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm">
                          <span>View Case Study ↗</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Compact Behance Meta Strip */}
                  <div className="mt-2.5 flex items-center justify-between gap-3 px-0.5">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-base font-bold text-[#0B0D12] transition-colors group-hover:text-[#245bdb]">
                        {project.name}
                      </h3>
                      <p className="truncate font-mono text-[11px] text-zinc-500">{project.scopeLabel}</p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <div className="flex items-center gap-1.5">
                        {project.stackKeys.slice(0, 4).map((key) => (
                          <span key={key} title={getStackItem(key)?.label ?? key}>
                            <StackLogoIcon stackKey={key} className="h-4 w-4" />
                          </span>
                        ))}
                      </div>
                      <span className="font-mono text-[11px] font-bold text-zinc-400">{indexLabel}</span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. Experience (#experience — Staggered Architectural Chronology Matching 05, ZERO Logos) */}
      <section
        id="experience"
        className="relative scroll-mt-24 overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-white via-[#F7FAFD] to-white py-16 sm:py-24"
      >
        <SectionOrnaments variant="experience" theme="light" />

        <div className="shell relative z-10">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
                06 / ARCHITECTURAL CHRONOLOGY
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0B0D12]">
                Experience
              </h2>
            </div>
            <span className="font-mono text-xs text-zinc-500">2022 — NOW</span>
          </div>

          <div className="relative space-y-8 md:before:absolute md:before:inset-y-0 md:before:left-1/2 md:before:w-px md:before:bg-zinc-200">
            {EXPERIENCE_ROWS.map((row, idx) => {
              const isRight = idx % 2 === 1
              const isSelected = activeExpIdx === idx
              return (
                <div key={row.period + row.role} className="grid grid-cols-1 md:grid-cols-2 md:gap-12">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveExpIdx(idx)}
                    onClick={() => setActiveExpIdx(idx)}
                    className={`border-t py-5 text-left transition-colors ${
                      isRight ? 'md:col-start-2' : 'md:col-start-1 md:text-right'
                    } ${isSelected ? 'border-[#245bdb]' : 'border-zinc-200 hover:border-zinc-400'}`}
                  >
                    <div
                      className={`flex items-center justify-between gap-3 font-mono text-xs ${
                        isRight ? '' : 'md:flex-row-reverse'
                      }`}
                    >
                      <span className={isSelected ? 'font-bold text-[#245bdb]' : 'text-zinc-500'}>
                        {row.period}
                      </span>
                      <span className="text-zinc-400 uppercase">{row.discipline}</span>
                    </div>

                    <p className="mt-3 font-display text-xl font-bold text-[#0B0D12] sm:text-2xl">
                      {row.role}
                    </p>
                    <p className="mt-1 font-mono text-xs text-zinc-500">{row.place}</p>

                    {isSelected && <p className="mt-3 font-mono text-xs text-[#245bdb]">{row.outcome}</p>}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 7. Highlights (#highlights — Swiss Hairline Manifesto Spread, 0 Images) */}
      <section
        id="highlights"
        className="relative scroll-mt-24 overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-[#EEF4FA]/70 to-white py-16 sm:py-22"
      >
        <SectionOrnaments variant="highlights" theme="light" />

        <div className="shell relative z-10 space-y-12">
          <div className="space-y-4">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
              07 / HIGHLIGHTS &amp; PRINCIPLES
            </span>
            <p className="max-w-4xl font-display text-[clamp(28px,4vw,48px)] font-extrabold tracking-[-0.035em] leading-[1.08] text-[#0B0D12]">
              &ldquo;{HIGHLIGHT_STATEMENTS.manifesto}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-zinc-200 border-y border-zinc-200 md:grid-cols-3 md:divide-x md:divide-y-0">
            {HIGHLIGHT_STATEMENTS.lines.map((line) => (
              <div key={line.tag} className="space-y-3 py-6 md:px-6 md:first:pl-0 md:last:pr-0">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#245bdb]">{line.tag}</span>
                  <DisciplineIcon discipline={line.discipline} className="h-5 w-5 text-[#0B0D12]" />
                </div>
                <p className="font-display text-lg font-bold tracking-tight text-[#0B0D12]">
                  {line.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact (#contact) */}
      <PrototypeContactSection settings={settings} variantStyle="swiss" />
    </div>
  )
}
