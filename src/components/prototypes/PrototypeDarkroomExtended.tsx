import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  ABOUT_SNAPSHOT,
  CAMERA_GEAR_ITEMS,
  DISCIPLINE_PILLARS,
  EXPERIENCE_ROWS,
  PHOTOGRAPHY_EXHIBITION_FRAMES,
  STACK_VISUAL_KEYS,
  VISUAL_COLLAGE_ASSETS,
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
  IconCamera,
  IconCode,
  IconFocus,
  IconPenTool,
} from './PortfolioIcons'
import { PrototypeContactSection } from './PrototypeContactSection'
import { PrototypePhotoLightbox } from './PrototypePhotoLightbox'

interface PrototypeDarkroomExtendedProps {
  projects: Project[]
  settings: SiteSettings
}

export function PrototypeDarkroomExtended({ projects, settings }: PrototypeDarkroomExtendedProps) {
  const [workFilter, setWorkFilter] = useState<'All' | ProjectDiscipline>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filteredProjects = useMemo(() => {
    if (workFilter === 'All') return projects
    return projects.filter((p) => resolveProjectDiscipline(p) === workFilter)
  }, [projects, workFilter])

  return (
    <div className="bg-[#08090C] text-[#F4F4F5]">
      {/* 1. Full-Viewport Cinematic Viewfinder Hero */}
      <section className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden border-b border-white/10 py-8 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-[380px] w-[380px] rounded-full bg-[#3B82F6]/12 blur-[130px]"
        />

        <div className="shell relative z-10 my-auto py-4">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Floating Work Preview + Headline */}
            <div className="space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#101218] px-3.5 py-1.5 font-mono text-[11px] text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>LIVE · BOGOR</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#101218] px-3.5 py-1.5 font-mono text-[11px] text-[#93C5FD]">
                  <IconFocus className="h-3.5 w-3.5" />
                  <span>DESIGN · CODE · PHOTO</span>
                </span>
              </div>

              <h1 className="font-display text-[clamp(38px,5.6vw,74px)] font-extrabold tracking-[-0.045em] leading-[0.95] text-white">
                MAHESA ALGHIFARI.
              </h1>
              <p className="font-mono text-xs tracking-[0.14em] text-zinc-400 uppercase sm:text-sm">
                Interfaces. Systems. Darkroom Frames.
              </p>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#101218] px-3.5 py-3">
                  <IconAperture className="h-5 w-5 text-[#93C5FD]" />
                  <span className="font-mono text-xs font-semibold text-white">f/1.4</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#101218] px-3.5 py-3">
                  <IconFocus className="h-5 w-5 text-[#93C5FD]" />
                  <span className="font-mono text-xs font-semibold text-white">35mm</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#101218] px-3.5 py-3">
                  <IconCode className="h-5 w-5 text-[#93C5FD]" />
                  <span className="font-mono text-xs font-semibold text-white">React / TS</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#101218] px-3.5 py-3">
                  <IconPenTool className="h-5 w-5 text-[#93C5FD]" />
                  <span className="font-mono text-xs font-semibold text-white">Figma</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-1">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101218] p-2">
                  <img
                    src={resolveMediaUrl(VISUAL_COLLAGE_ASSETS.devDashboard)}
                    alt="Engineering Interface"
                    className="aspect-[16/10] w-full rounded-xl object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101218] p-2">
                  <img
                    src={resolveMediaUrl(VISUAL_COLLAGE_ASSETS.studioBw)}
                    alt="Darkroom Studio"
                    className="aspect-[16/10] w-full rounded-xl object-cover grayscale contrast-125"
                  />
                </div>
              </div>
            </div>

            {/* Right Viewfinder Reticle Portrait */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md bg-[#101218] p-5">
                <span aria-hidden="true" className="absolute top-0 left-0 h-6 w-6 border-t-2 border-l-2 border-[#93C5FD]" />
                <span aria-hidden="true" className="absolute top-0 right-0 h-6 w-6 border-t-2 border-r-2 border-[#93C5FD]" />
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-[#93C5FD]" />
                <span aria-hidden="true" className="absolute right-0 bottom-0 h-6 w-6 border-r-2 border-b-2 border-[#93C5FD]" />

                <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">
                  <img
                    src={resolveMediaUrl(VISUAL_COLLAGE_ASSETS.portrait)}
                    alt="Mahesa Alghifari Viewfinder"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 border border-[#93C5FD]/45"
                  />
                  <button
                    type="button"
                    onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                    className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white shadow-lg hover:bg-[#2563EB]"
                  >
                    <span>Archive</span>
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Telemetry Scroll Row */}
        <div className="shell relative z-10 flex items-center justify-between font-mono text-[11px] text-zinc-500">
          <span>EXP 00 · PORTFOLIO 2026</span>
          <button
            type="button"
            onClick={() => document.getElementById('disciplines')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-[#93C5FD] transition-colors hover:text-white"
          >
            SCROLL ↓
          </button>
        </div>
      </section>

      {/* 2. Three Disciplines — Icon-Only Vertical Hairline Columns (Open Canvas, No Cards, No Images) */}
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

      {/* 3. About (#about) — Darkroom Profile Duo */}
      <section id="about" className="scroll-mt-24 border-b border-white/10 bg-[#0B0D12] py-14 sm:py-20">
        <div className="shell grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <span className="font-mono text-xs tracking-[0.18em] text-[#93C5FD] uppercase">
              ABOUT // SUBJECT 01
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

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="rounded-2xl border border-white/10 bg-[#101218] p-2">
              <img
                src={resolveMediaUrl(ABOUT_SNAPSHOT.images[0])}
                alt="Mahesa Alghifari portrait"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-xl object-cover object-top"
              />
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#101218] p-2">
              <img
                src={resolveMediaUrl(ABOUT_SNAPSHOT.images[1])}
                alt="Editorial portrait"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Image-First Archive Grid (#work) */}
      <section id="work" className="scroll-mt-24 border-b border-white/10 py-14 sm:py-20">
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white">Archive</h2>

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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => {
              const discipline = resolveProjectDiscipline(project)
              return (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  className="group overflow-hidden rounded-3xl border border-white/10 bg-[#101218] p-3 transition-colors hover:border-[#3B82F6]/60"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-black">
                    <img
                      src={resolveMediaUrl(project.coverImageUrl || VISUAL_COLLAGE_ASSETS.devDashboard)}
                      alt={project.name}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 font-mono text-[10px] text-[#93C5FD] backdrop-blur-sm">
                      <DisciplineIcon discipline={discipline} className="h-3 w-3" />
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 px-1">
                    <h3 className="truncate font-display text-lg font-bold text-white group-hover:text-[#93C5FD]">
                      {project.name}
                    </h3>
                    <IconArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-[#93C5FD]" />
                  </div>

                  <div className="mt-3 flex items-center gap-2 px-1 pb-1">
                    {project.stackKeys.slice(0, 5).map((key) => (
                      <span
                        key={key}
                        title={getStackItem(key)?.label ?? key}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/95"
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

      {/* 5. Experience (#experience) — Dark Reticle Timeline */}
      <section id="experience" className="scroll-mt-24 border-b border-white/10 bg-[#0A0C10] py-14 sm:py-20">
        <div className="shell">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Experience Log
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

      {/* 6. 35mm Filmstrip Wall (#photography) + Dark Lightbox */}
      <section id="photography" className="scroll-mt-24 border-b border-white/10 bg-[#050608] py-14 sm:py-20">
        <div className="shell">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <IconAperture className="h-6 w-6 text-[#93C5FD]" />
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                35mm Contact Sheet
              </h2>
            </div>
            <span className="font-mono text-xs text-zinc-500">EXP 01 — 08</span>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {PHOTOGRAPHY_EXHIBITION_FRAMES.map((frame, idx) => (
              <button
                key={frame.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#101218] p-2 text-left transition-colors hover:border-[#3B82F6]/60"
              >
                <div className="relative overflow-hidden rounded-xl bg-black">
                  <img
                    src={resolveMediaUrl(frame.src)}
                    alt={frame.title}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-black/75 px-2.5 py-1 font-mono text-[10px] text-amber-300 backdrop-blur-sm">
                    {frame.frameCode}
                  </span>
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 font-mono text-[10px] text-[#93C5FD] backdrop-blur-sm">
                    <IconCamera className="h-3 w-3" />
                    <span>{frame.exif}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Iconic Gear & Stack Matrix */}
      <section className="border-b border-white/10 py-14 sm:py-20">
        <div className="shell space-y-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Stack &amp; Optics Matrix
            </h2>
            <span className="font-mono text-xs text-[#93C5FD]">KIT</span>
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

      {/* 8. Contact (#contact) */}
      <PrototypeContactSection settings={settings} variantStyle="darkroom" />

      <PrototypePhotoLightbox
        frames={PHOTOGRAPHY_EXHIBITION_FRAMES}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        accent="electric"
      />
    </div>
  )
}
