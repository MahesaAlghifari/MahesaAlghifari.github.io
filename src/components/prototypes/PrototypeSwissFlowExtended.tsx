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

  const leftHighlights = ABOUT_SNAPSHOT.highlights.slice(0, 2)
  const rightHighlights = ABOUT_SNAPSHOT.highlights.slice(2, 4)

  return (
    <div className="relative overflow-x-clip bg-[#F4F8FD] text-[#0B0D12]">
      {/* Single Continuous Full-Page Backdrop */}
      <PageBackdrop theme="light" />

      {/* 1. Hero Section */}
      <section
        id="hero"
        className="relative z-10 flex min-h-[100svh] flex-col justify-between bg-transparent pt-24 pb-8 sm:pt-28 sm:pb-10"
      >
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/85 px-3.5 py-1.5 font-sans text-xs font-medium text-[#0B0D12] backdrop-blur-sm">
              <IconPenTool className="h-3.5 w-3.5 text-[#245bdb]" />
              <span>Design</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/85 px-3.5 py-1.5 font-sans text-xs font-medium text-[#0B0D12] backdrop-blur-sm">
              <IconCode className="h-3.5 w-3.5 text-[#245bdb]" />
              <span>Web</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/85 px-3.5 py-1.5 font-sans text-xs font-medium text-[#0B0D12] backdrop-blur-sm">
              <IconCamera className="h-3.5 w-3.5 text-[#245bdb]" />
              <span>Photo</span>
            </span>
          </div>

          <span className="rounded-full border border-[#245bdb]/25 bg-white/80 px-3.5 py-1.5 font-sans text-[11px] font-medium tracking-[0.2em] text-[#245bdb] uppercase">
            00 / Portfolio · 2026
          </span>
        </div>

        <div className="shell relative z-10 my-auto py-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <p className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#245bdb] uppercase">
                Multidisciplinary Portfolio
              </p>
              <h1 className="font-display text-[clamp(44px,7.5vw,96px)] tracking-[-0.04em] leading-[0.94] text-[#0B0D12] uppercase">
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
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0B0D12] px-6 py-3 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#245bdb]"
                >
                  <span>Our Project</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-300 bg-white/85 px-6 py-3 font-sans text-xs font-medium text-[#0B0D12] transition-colors hover:border-[#0B0D12]"
                >
                  <span>About Mahesa</span>
                </button>
              </div>
            </div>

            <div className="space-y-2.5 lg:col-span-4 lg:text-right">
              <p className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                Visual Design · UI/UX · Web Dev
              </p>
              <p className="font-display text-xl tracking-tight text-[#0B0D12]">
                <span className="font-extrabold">2020 — 2026</span>
                <span className="font-light"> · Cross-Functional</span>
              </p>
            </div>
          </div>
        </div>

        <div className="shell relative z-10 flex items-center justify-between font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
          <span className="text-[#0B0D12]">Bogor · {wibTime} WIB</span>
          <button
            type="button"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-[#245bdb] transition-colors hover:text-[#0B0D12]"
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
        <SectionOrnaments variant="about" theme="light" />

        <div className="shell relative z-10">
          <div className="mx-auto mb-10 max-w-2xl space-y-3 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#245bdb] uppercase">
                01 / About Mahesa
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-0.5 font-sans text-[11px] font-medium tracking-[0.16em] text-emerald-700 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Available
              </span>
              <span className="inline-flex items-center rounded-full border border-[#245bdb]/20 bg-[#245bdb]/[0.06] px-3 py-0.5 font-sans text-[11px] font-medium tracking-[0.16em] text-[#245bdb] uppercase">
                AI Engineering
              </span>
            </div>
            <h2 className="font-display text-[clamp(32px,4.4vw,52px)] tracking-[-0.035em] leading-[1.04] text-[#0B0D12]">
              <span className="font-light">Design. Code. </span>
              <span className="font-extrabold">Capture.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Info Flanking Cutout */}
            <div className="order-2 space-y-6 lg:order-1 lg:col-span-4 lg:text-right">
              <p className="font-sans text-sm leading-relaxed font-light text-zinc-700 sm:text-base">
                {ABOUT_SNAPSHOT.studioNote}
              </p>

              <div className="space-y-4">
                {leftHighlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center gap-3 lg:justify-end">
                      <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                        {item.label}
                      </span>
                      <span aria-hidden="true" className="hidden h-px w-8 bg-[#245bdb] lg:inline-block" />
                    </div>
                    <p className="font-display text-2xl font-extrabold text-[#0B0D12]">{item.value}</p>
                    <p className="font-sans text-xs font-normal text-[#245bdb]">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Cutout Portrait — Pure Alpha PNG, Zero Box Shadow/Background */}
            <div className="order-1 lg:order-2 lg:col-span-4">
              <div className="mx-auto max-w-[340px]">
                <img
                  src={resolveMediaUrl(ABOUT_SNAPSHOT.portraitUrl)}
                  alt={ABOUT_SNAPSHOT.portraitCaption}
                  className={`aspect-[4/5] w-full bg-transparent object-cover object-top [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] transition-all duration-500 ${
                    portraitMono ? 'grayscale contrast-125' : ''
                  }`}
                />

                <div className="mt-2 flex items-center justify-center gap-3">
                  <span className="font-sans text-[11px] font-light text-zinc-500">
                    {ABOUT_SNAPSHOT.portraitCaption}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPortraitMono((prev) => !prev)}
                    className="font-sans text-[11px] font-medium tracking-[0.18em] text-[#245bdb] uppercase hover:underline"
                  >
                    {portraitMono ? 'Color' : 'B&W Mono'}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Info Flanking Cutout */}
            <div className="order-3 space-y-6 lg:col-span-4">
              <div className="flex gap-5" role="tablist" aria-label="About details">
                <button
                  type="button"
                  role="tab"
                  aria-selected={aboutTab === 'profile'}
                  onClick={() => setAboutTab('profile')}
                  className={`pb-1 font-sans text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                    aboutTab === 'profile'
                      ? 'text-[#245bdb]'
                      : 'text-zinc-400 hover:text-zinc-700'
                  }`}
                >
                  Core Strengths
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={aboutTab === 'coords'}
                  onClick={() => setAboutTab('coords')}
                  className={`pb-1 font-sans text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                    aboutTab === 'coords'
                      ? 'text-[#245bdb]'
                      : 'text-zinc-400 hover:text-zinc-700'
                  }`}
                >
                  Open for Full-Time &amp; Contract
                </button>
              </div>

              {aboutTab === 'profile' ? (
                <div className="space-y-4">
                  {rightHighlights.map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span aria-hidden="true" className="hidden h-px w-8 bg-[#245bdb] lg:inline-block" />
                        <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                          {item.label}
                        </span>
                      </div>
                      <p className="font-display text-2xl font-extrabold text-[#0B0D12]">{item.value}</p>
                      <p className="font-sans text-xs font-normal text-[#245bdb]">{item.note}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-400 uppercase">
                      Tagline
                    </span>
                    <p className="mt-1 font-sans text-sm font-normal text-[#0B0D12]">{ABOUT_SNAPSHOT.tagline}</p>
                  </div>
                  <div>
                    <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-400 uppercase">
                      Focus
                    </span>
                    <p className="mt-1 font-sans text-xs font-medium text-[#245bdb]">
                      Design · Web Engineering · Photography
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#0B0D12] px-4 py-2 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#245bdb]"
                >
                  <span>Our Project</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-10 items-center rounded-full bg-white/80 px-4 py-2 font-sans text-xs font-medium text-[#0B0D12] transition-colors hover:bg-white"
                >
                  Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Merged Disciplines & Tools (#disciplines — 0 Images, 0 Ornaments, Large Logos Only) */}
      <section
        id="disciplines"
        className="relative z-10 flex min-h-[100svh] scroll-mt-24 flex-col justify-center bg-transparent py-16 sm:py-24"
      >
        <div className="shell space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#245bdb] uppercase">
                02 / Disciplines &amp; Stack
              </span>
              <h2 className="mt-2 font-display text-3xl tracking-tight text-[#0B0D12] sm:text-4xl">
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
              const isActive = activeDisciplineIdx === idx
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
                    <span className={isActive ? 'text-[#245bdb]' : 'text-zinc-400'}>
                      {pillar.code} · {pillar.shortTag}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-2xl tracking-tight transition-all sm:text-3xl ${
                      isActive
                        ? 'font-extrabold text-[#0B0D12]'
                        : 'font-light text-zinc-400 group-hover:text-zinc-700'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                </button>
              )
            })}
          </div>

          {/* Large Tool Logos Stage */}
          <div
            key={activePillar.code}
            className="flex flex-col justify-between gap-8 border-t border-zinc-200/80 pt-10 transition-all duration-300 lg:flex-row lg:items-end"
          >
            <div className="flex flex-1 flex-wrap items-center gap-4 sm:gap-6">
              {activePillar.stackKeys.map((key) => {
                const item = getStackItem(key)
                return (
                  <div
                    key={key}
                    className="group flex flex-col items-center gap-2.5 text-center transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span className="inline-flex items-center justify-center rounded-2xl border border-zinc-200/70 bg-white/85 p-2 shadow-2xs sm:p-2.5">
                      <StackLogoIcon stackKey={key} className="h-12 w-12 sm:h-14 sm:w-14" />
                    </span>
                    <span className="font-sans text-xs font-medium text-zinc-600 transition-colors group-hover:text-[#0B0D12]">
                      {item?.label ?? key}
                    </span>
                  </div>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => handleDisciplineJump(activePillar.discipline)}
              className="inline-flex shrink-0 items-center gap-2 font-sans text-xs font-semibold tracking-[0.16em] text-[#245bdb] uppercase transition-colors hover:text-[#0B0D12]"
            >
              <span>Filter Our Project</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Our Project (#work — Behance-Style Compact 2-Column Showcase) */}
      <section
        id="work"
        className="relative z-10 flex min-h-[100svh] scroll-mt-24 flex-col justify-center bg-transparent py-16 sm:py-24"
      >
        <SectionOrnaments variant="work" theme="light" />

        <div className="shell relative z-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#245bdb] uppercase">
                03 / Selected Showcase
              </span>
              <h2 className="mt-2 font-display text-3xl tracking-tight text-[#0B0D12] sm:text-4xl">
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
                        ? 'bg-[#0B0D12] text-white'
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
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-200/70">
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
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#245bdb] px-3.5 py-1.5 font-sans text-xs font-semibold text-white shadow-sm">
                          <span>View Case Study ↗</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-3 px-0.5">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-base font-bold text-[#0B0D12] transition-colors group-hover:text-[#245bdb]">
                        {project.name}
                      </h3>
                      <p className="truncate font-sans text-xs font-light text-zinc-500">{project.scopeLabel}</p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <div className="flex items-center gap-1.5">
                        {project.stackKeys.slice(0, 4).map((key) => (
                          <span key={key} title={getStackItem(key)?.label ?? key}>
                            <StackLogoIcon stackKey={key} className="h-4 w-4" />
                          </span>
                        ))}
                      </div>
                      <span className="font-sans text-[11px] font-medium tracking-[0.16em] text-zinc-400">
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

      {/* 5. Experience (#experience — Zero Ornaments, Full-Viewport) */}
      <PrototypeExperienceTimeline theme="light" />

      {/* 6. Highlights (#highlights — Editorial Split + Interactive Principle Index) */}
      <section
        id="highlights"
        className="relative z-10 flex min-h-[100svh] scroll-mt-24 flex-col justify-center bg-transparent py-16 sm:py-24"
      >
        <SectionOrnaments variant="highlights" theme="light" />

        <div className="shell relative z-10 space-y-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-9">
              <span className="inline-block font-sans text-[11px] font-medium tracking-[0.2em] text-[#245bdb] uppercase">
                05 / Highlights &amp; Principles
              </span>
              <p
                aria-label={HIGHLIGHT_STATEMENTS.manifesto}
                className="font-display text-[clamp(30px,4.5vw,56px)] font-light tracking-[-0.03em] leading-[1.08] text-[#0B0D12]"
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
                      active ? 'translate-x-2' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`w-14 shrink-0 font-display text-4xl font-light tracking-tighter transition-colors sm:w-20 sm:text-5xl ${
                        active ? 'text-[#245bdb]' : 'text-zinc-300 group-hover:text-zinc-500'
                      }`}
                    >
                      {line.tag}
                    </span>

                    <div className="flex flex-1 flex-wrap items-center justify-between gap-4">
                      <p
                        className={`font-display text-xl tracking-tight transition-colors sm:text-2xl ${
                          active ? 'font-bold text-[#0B0D12]' : 'font-light text-zinc-700'
                        }`}
                      >
                        {line.text}
                      </p>

                      <span
                        className={`inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                          active ? 'text-[#245bdb]' : 'text-zinc-400'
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
      <PrototypeContactSection settings={settings} variantStyle="swiss" />
    </div>
  )
}
