import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  ABOUT_SNAPSHOT,
  CAMERA_GEAR_ITEMS,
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
  AboutHighlightIcon,
  DisciplineIcon,
  GearKindIcon,
  IconArrowUpRight,
  IconCamera,
  IconCode,
  IconPenTool,
} from './PortfolioIcons'
import { PrototypeContactSection } from './PrototypeContactSection'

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

  useEffect(() => {
    const id = window.setInterval(() => setWibTime(getBogorTime()), 30000)
    return () => window.clearInterval(id)
  }, [])

  const filteredProjects = useMemo(
    () => getVisibleWorkProjects(projects, workFilter),
    [projects, workFilter],
  )

  return (
    <div className="bg-white text-[#0B0D12]">
      {/* 1. Hero Section (Full-Screen Typographic Neo-Swiss Poster, 0 Images) */}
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

        {/* Giant Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 overflow-hidden text-center select-none"
        >
          <p className="font-display text-[clamp(96px,22vw,290px)] font-extrabold tracking-[-0.06em] leading-[0.84] text-[#0B0D12]/[0.05]">
            MAHESA.
          </p>
        </div>

        {/* Top Icon Role Pills */}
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

        {/* Center Monumental Typography */}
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

        {/* Bottom Scroll & Clock Row */}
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

      {/* 2. About (#about — Mahesa Portrait Placed Here) */}
      <section id="about" className="scroll-mt-24 border-b border-zinc-200 bg-white py-14 sm:py-20">
        <div className="shell grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm overflow-hidden rounded-[28px] bg-zinc-100">
              <img
                src={resolveMediaUrl(ABOUT_SNAPSHOT.portraitUrl)}
                alt={ABOUT_SNAPSHOT.portraitCaption}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <p className="mt-3 text-center font-mono text-[11px] text-zinc-500">
              {ABOUT_SNAPSHOT.portraitCaption}
            </p>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#245bdb] uppercase">
              02 / ABOUT MAHESA
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0B0D12] sm:text-4xl">
              {ABOUT_SNAPSHOT.headline}
            </h2>
            <p className="text-sm font-medium text-zinc-600 sm:text-base">{ABOUT_SNAPSHOT.tagline}</p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {ABOUT_SNAPSHOT.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-2 rounded-2xl border border-zinc-200 bg-[#F7FAFD] p-4"
                >
                  <AboutHighlightIcon iconKey={item.iconKey} className="h-5 w-5 text-[#245bdb]" />
                  <p className="font-display text-lg font-extrabold text-[#0B0D12]">{item.value}</p>
                  <p className="text-[11px] font-medium text-zinc-500 uppercase">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Discipline (#disciplines — Icon-Only Horizontal Hairline Index Rows) */}
      <section id="disciplines" className="scroll-mt-24 border-b border-zinc-200 bg-[#F7FAFD] py-14 sm:py-20">
        <div className="shell">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D12] sm:text-3xl">
              Discipline
            </h2>
            <span className="font-mono text-xs text-[#245bdb]">01 — 03</span>
          </div>

          <div className="divide-y divide-zinc-200 border-y border-zinc-200">
            {DISCIPLINE_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="flex flex-col gap-5 py-7 md:flex-row md:items-center md:justify-between md:py-8"
              >
                <div className="flex items-center gap-5">
                  <span className="font-mono text-sm font-bold text-zinc-400">{pillar.code}</span>
                  <DisciplineIcon discipline={pillar.discipline} className="h-9 w-9 shrink-0 text-[#245bdb]" />
                  <div>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D12] uppercase sm:text-3xl">
                      {pillar.title}
                    </h3>
                    <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase">{pillar.shortTag}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 md:justify-end">
                  <div className="flex items-center gap-3">
                    {pillar.stackKeys.map((key) => (
                      <span key={key} title={getStackItem(key)?.label ?? key}>
                        <StackLogoIcon stackKey={key} className="h-6 w-6" />
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#245bdb]">{pillar.metric}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Tools & Stack (#stack — 0 Images) */}
      <section id="stack" className="scroll-mt-24 border-b border-zinc-200 bg-white py-14 sm:py-20">
        <div className="shell space-y-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D12] sm:text-3xl">
              Tools &amp; Stack
            </h2>
            <span className="font-mono text-xs text-zinc-400">STACK · OPTICS</span>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-7">
            {STACK_VISUAL_KEYS.map((key) => {
              const item = getStackItem(key)
              return (
                <div
                  key={key}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-zinc-200/80 bg-[#F7FAFD] p-4 text-center transition-colors hover:border-[#245bdb]/45 hover:bg-white"
                >
                  <StackLogoIcon stackKey={key} className="h-8 w-8" />
                  <span className="text-[11px] font-semibold text-[#0B0D12]">{item?.label ?? key}</span>
                </div>
              )
            })}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CAMERA_GEAR_ITEMS.map((gear) => (
              <div
                key={gear.id}
                className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FA] text-[#245bdb]">
                  <GearKindIcon kind={gear.kind} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[#0B0D12]">{gear.name}</p>
                  <p className="truncate font-mono text-[10px] text-zinc-500">{gear.spec}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Project (#work) */}
      <section id="work" className="scroll-mt-24 border-b border-zinc-200 bg-[#F7FAFD] py-16 sm:py-22">
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#245bdb] uppercase">
                05 / CURATED ARCHIVE
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0B0D12]">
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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredProjects.map((project, idx) => {
              const discipline = resolveProjectDiscipline(project)
              return (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  className="group overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-3 transition-all hover:border-[#245bdb]/50 hover:shadow-md"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-zinc-100">
                    <img
                      src={resolveMediaUrl(project.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
                      alt={project.name}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#0B0D12] backdrop-blur-sm">
                      <DisciplineIcon discipline={discipline} className="h-3.5 w-3.5 text-[#245bdb]" />
                      <span>{discipline}</span>
                    </div>
                    <span className="absolute top-3 right-3 rounded-full bg-[#0B0D12]/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
                      {String(idx + 1).padStart(2, '0')} · {project.year || '2026'}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 px-1">
                    <h3 className="truncate font-display text-lg font-bold text-[#0B0D12] group-hover:text-[#245bdb]">
                      {project.name}
                    </h3>
                    <IconArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#245bdb]" />
                  </div>

                  <div className="mt-3 flex items-center gap-2 px-1 pb-1">
                    {project.stackKeys.slice(0, 5).map((key) => (
                      <span
                        key={key}
                        title={getStackItem(key)?.label ?? key}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 bg-[#F7FAFD]"
                      >
                        <StackLogoIcon stackKey={key} className="h-4 w-4" />
                      </span>
                    ))}
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. Experience (#experience — Swiss Hairline Ledger, 0 Images) */}
      <section id="experience" className="scroll-mt-24 border-b border-zinc-200 bg-white py-14 sm:py-20">
        <div className="shell">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D12] sm:text-3xl">
              Experience
            </h2>
            <span className="font-mono text-xs text-[#245bdb]">2022 — 2026</span>
          </div>

          <div className="divide-y divide-zinc-200 border-y border-zinc-200">
            {EXPERIENCE_ROWS.map((row) => (
              <div
                key={row.period + row.role}
                className="grid grid-cols-1 items-center gap-4 py-5 md:grid-cols-12"
              >
                <span className="font-mono text-xs font-semibold text-[#245bdb] md:col-span-3">
                  {row.period}
                </span>

                <div className="flex items-center gap-3 md:col-span-6">
                  <DisciplineIcon discipline={row.discipline} className="h-5 w-5 shrink-0 text-[#0B0D12]" />
                  <div>
                    <p className="font-display text-base font-bold text-[#0B0D12]">{row.role}</p>
                    <p className="text-xs text-zinc-500">{row.place}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 md:col-span-3 md:justify-end">
                  {row.stackKeys.map((key) => (
                    <span
                      key={key}
                      title={getStackItem(key)?.label ?? key}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-[#F7FAFD]"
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

      {/* 7. Highlights (#highlights — Swiss Hairline Manifesto Spread, 0 Images) */}
      <section id="highlights" className="scroll-mt-24 border-b border-zinc-200 bg-[#EEF4FA]/65 py-16 sm:py-22">
        <div className="shell space-y-12">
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
