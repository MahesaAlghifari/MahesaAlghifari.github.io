import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  ABOUT_SNAPSHOT,
  CAMERA_GEAR_ITEMS,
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
  AboutHighlightIcon,
  DisciplineIcon,
  GearKindIcon,
  IconAperture,
  IconArrowUpRight,
  IconCode,
  IconFocus,
  IconPenTool,
} from './PortfolioIcons'
import { PrototypeContactSection } from './PrototypeContactSection'

interface PrototypeDarkroomExtendedProps {
  projects: Project[]
  settings: SiteSettings
}

export function PrototypeDarkroomExtended({ projects, settings }: PrototypeDarkroomExtendedProps) {
  const [workFilter, setWorkFilter] = useState<'All' | ProjectDiscipline>('All')
  const [activeSlug, setActiveSlug] = useState<string | null>(null)

  const filteredProjects = useMemo(() => {
    if (workFilter === 'All') return projects
    return projects.filter((p) => resolveProjectDiscipline(p) === workFilter)
  }, [projects, workFilter])

  const spotlightProject = useMemo(() => {
    if (activeSlug) {
      const match = filteredProjects.find((p) => p.slug === activeSlug)
      if (match) return match
    }
    return filteredProjects[0] ?? projects[0]
  }, [activeSlug, filteredProjects, projects])

  return (
    <div className="bg-[#08090C] text-[#F4F4F5]">
      {/* 1. Hero Section (Full-Viewport Viewfinder Typographic Hero, 0 Images) */}
      <section className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden border-b border-white/10 py-8 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-[420px] w-[420px] rounded-full bg-[#3B82F6]/12 blur-[130px]"
        />

        {/* 4 Corner Viewfinder Reticle Marks */}
        <span aria-hidden="true" className="pointer-events-none absolute top-6 left-6 h-8 w-8 border-t-2 border-l-2 border-[#93C5FD]/55" />
        <span aria-hidden="true" className="pointer-events-none absolute top-6 right-6 h-8 w-8 border-t-2 border-r-2 border-[#93C5FD]/55" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-6 left-6 h-8 w-8 border-b-2 border-l-2 border-[#93C5FD]/55" />
        <span aria-hidden="true" className="pointer-events-none absolute right-6 bottom-6 h-8 w-8 border-r-2 border-b-2 border-[#93C5FD]/55" />

        {/* Top Status Row */}
        <div className="shell relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#101218] px-3.5 py-1.5 font-mono text-[11px] text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>LIVE · BOGOR</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#101218] px-3.5 py-1.5 font-mono text-[11px] text-[#93C5FD]">
              <IconFocus className="h-3.5 w-3.5" />
              <span>VIEWFINDER MODE</span>
            </span>
          </div>

          <span className="font-mono text-xs text-zinc-400">AF-C · 2026</span>
        </div>

        {/* Center High-Contrast Display Typo + Telemetry Bar */}
        <div className="shell relative z-10 my-auto py-8">
          <div className="mx-auto max-w-5xl space-y-8">
            <p className="font-mono text-xs tracking-[0.22em] text-[#93C5FD] uppercase">
              MAHESA ALGHIFARI — DESIGNER · WEB DEV · PHOTOGRAPHER
            </p>

            <h1 className="font-display text-[clamp(44px,7.6vw,98px)] font-extrabold tracking-[-0.05em] leading-[0.93] text-white">
              INTERFACES.
              <span className="block text-zinc-400">SYSTEMS &amp; FRAMES.</span>
            </h1>

            {/* Telemetry Bar */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#101218] px-4 py-3.5">
                <IconAperture className="h-5 w-5 text-[#93C5FD]" />
                <span className="font-mono text-xs font-semibold text-white">f/1.4</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#101218] px-4 py-3.5">
                <IconFocus className="h-5 w-5 text-[#93C5FD]" />
                <span className="font-mono text-xs font-semibold text-white">35mm</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#101218] px-4 py-3.5">
                <IconCode className="h-5 w-5 text-[#93C5FD]" />
                <span className="font-mono text-xs font-semibold text-white">REACT 19</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#101218] px-4 py-3.5">
                <IconPenTool className="h-5 w-5 text-[#93C5FD]" />
                <span className="font-mono text-xs font-semibold text-white">FIGMA</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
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
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-xs font-semibold text-white transition-colors hover:border-white/35"
              >
                <span>About Mahesa</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Guide */}
        <div className="shell relative z-10 flex items-center justify-between font-mono text-[11px] text-zinc-500">
          <span>EXP 00 · DARKROOM EDITION</span>
          <button
            type="button"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-[#93C5FD] transition-colors hover:text-white"
          >
            SCROLL ↓
          </button>
        </div>
      </section>

      {/* 2. About (#about — Mahesa Portrait in Dark Gallery Frame) */}
      <section id="about" className="scroll-mt-24 border-b border-white/10 bg-[#0B0D12] py-14 sm:py-20">
        <div className="shell grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm rounded-2xl border border-white/12 bg-[#101218] p-3 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
              <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                <span>PLATE 00</span>
                <span className="text-[#93C5FD]">BOGOR, ID</span>
              </div>
              <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                <img
                  src={resolveMediaUrl(ABOUT_SNAPSHOT.portraitUrl)}
                  alt={ABOUT_SNAPSHOT.portraitCaption}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <span className="font-mono text-xs tracking-[0.18em] text-[#93C5FD] uppercase">
              02 / ABOUT MAHESA
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {ABOUT_SNAPSHOT.headline}
            </h2>
            <p className="font-mono text-xs text-zinc-400 sm:text-sm">{ABOUT_SNAPSHOT.tagline}</p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {ABOUT_SNAPSHOT.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-[#101218] p-4"
                >
                  <AboutHighlightIcon iconKey={item.iconKey} className="h-5 w-5 text-[#93C5FD]" />
                  <p className="mt-3 font-display text-lg font-bold text-white">{item.value}</p>
                  <p className="font-mono text-[10px] text-zinc-400 uppercase">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Discipline (#disciplines — Icon-Only Vertical Hairline Columns) */}
      <section id="disciplines" className="scroll-mt-24 border-b border-white/10 bg-[#08090C]">
        <div className="shell">
          <div className="grid grid-cols-1 divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {DISCIPLINE_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="flex flex-col justify-between gap-8 py-12 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-xs text-[#93C5FD]">
                    <span>{pillar.code} //</span>
                    <span>{pillar.metric}</span>
                  </div>
                  <DisciplineIcon discipline={pillar.discipline} className="h-11 w-11 text-[#93C5FD]" />
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                      {pillar.title}
                    </h2>
                    <p className="mt-1 font-mono text-xs text-zinc-500 uppercase">{pillar.shortTag}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {pillar.stackKeys.map((key) => (
                    <span
                      key={key}
                      title={getStackItem(key)?.label ?? key}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90"
                    >
                      <StackLogoIcon stackKey={key} className="h-4 w-4" />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Tools & Stack (#stack — Darkroom Icon Matrix, 0 Images) */}
      <section id="stack" className="scroll-mt-24 border-b border-white/10 py-14 sm:py-20">
        <div className="shell space-y-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Tools &amp; Stack
            </h2>
            <span className="font-mono text-xs text-[#93C5FD]">STACK · OPTICS</span>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-7">
            {STACK_VISUAL_KEYS.map((key) => {
              const item = getStackItem(key)
              return (
                <div
                  key={key}
                  className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-[#101218] p-4 text-center transition-colors hover:border-[#3B82F6]/50"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/95">
                    <StackLogoIcon stackKey={key} className="h-6 w-6" />
                  </span>
                  <span className="text-[11px] font-medium text-zinc-300">{item?.label ?? key}</span>
                </div>
              )
            })}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CAMERA_GEAR_ITEMS.map((gear) => (
              <div
                key={gear.id}
                className="flex flex-col items-start gap-2 rounded-2xl border border-[#3B82F6]/25 bg-[#101218] p-4"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#93C5FD]">
                  <GearKindIcon kind={gear.kind} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-white">{gear.name}</p>
                  <p className="font-mono text-[10px] text-zinc-400">{gear.spec}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Project (#work — 1 Featured Spotlight + Index List) */}
      <section id="work" className="scroll-mt-24 border-b border-white/10 py-14 sm:py-20">
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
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
              className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-white/12 bg-[#101218] transition-colors hover:border-[#3B82F6]/60 lg:grid-cols-12"
            >
              <div className="overflow-hidden bg-black lg:col-span-7">
                <img
                  src={resolveMediaUrl(spotlightProject.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
                  alt={spotlightProject.name}
                  className="aspect-[16/9] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#93C5FD]">
                    <span className="inline-flex items-center gap-1.5">
                      <DisciplineIcon discipline={resolveProjectDiscipline(spotlightProject)} className="h-3.5 w-3.5" />
                      <span>{resolveProjectDiscipline(spotlightProject)}</span>
                    </span>
                    <span>{spotlightProject.year || '2026'}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#93C5FD]">
                    {spotlightProject.name}
                  </h3>
                  <p className="font-mono text-xs text-zinc-400">{spotlightProject.scopeLabel}</p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4">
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
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#93C5FD]">
                    <span>Open</span>
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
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
                    <span className="truncate font-display text-base font-bold text-white group-hover:text-[#93C5FD]">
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

      {/* 6. Experience (#experience — Dark Reticle Timeline, 0 Images) */}
      <section id="experience" className="scroll-mt-24 border-b border-white/10 bg-[#0A0C10] py-14 sm:py-20">
        <div className="shell">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Experience
            </h2>
            <span className="font-mono text-xs text-[#93C5FD]">TIMELINE</span>
          </div>

          <div className="relative space-y-4 border-l border-white/15 pl-6 sm:pl-8">
            {EXPERIENCE_ROWS.map((row) => (
              <div
                key={row.period + row.role}
                className="relative grid grid-cols-1 items-center gap-4 rounded-2xl border border-white/10 bg-[#101218] p-5 md:grid-cols-12"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -left-[29px] h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-[#3B82F6] bg-[#0A0C10] sm:-left-[37px]"
                />

                <span className="font-mono text-xs font-semibold text-[#93C5FD] md:col-span-3">
                  {row.period}
                </span>

                <div className="flex items-center gap-3 md:col-span-6">
                  <DisciplineIcon discipline={row.discipline} className="h-5 w-5 shrink-0 text-[#3B82F6]" />
                  <div>
                    <p className="font-display text-base font-bold text-white">{row.role}</p>
                    <p className="font-mono text-xs text-zinc-400">{row.place}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 md:col-span-3 md:justify-end">
                  {row.stackKeys.map((key) => (
                    <span
                      key={key}
                      title={getStackItem(key)?.label ?? key}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/95"
                    >
                      <StackLogoIcon stackKey={key} className="h-4 w-4" />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Highlights (#highlights — Monochrome Darkroom Manifesto, 0 Images) */}
      <section id="highlights" className="scroll-mt-24 border-b border-white/10 bg-[#050608] py-16 sm:py-22">
        <div className="shell space-y-12">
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
