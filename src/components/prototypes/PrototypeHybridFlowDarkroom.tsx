import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  ABOUT_SNAPSHOT,
  CAMERA_GEAR_ITEMS,
  CREATIVE_PROCESS,
  DISCIPLINE_PILLARS,
  EXPERIENCE_ROWS,
  getVisibleWorkProjects,
  HERO_PORTRAIT_URL,
  PHOTOGRAPHY_EXHIBITION_FRAMES,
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
  IconCamera,
  IconCode,
  IconPenTool,
  ProcessStepIcon,
} from './PortfolioIcons'
import { PrototypeContactSection } from './PrototypeContactSection'
import { PrototypePhotoLightbox } from './PrototypePhotoLightbox'

interface PrototypeHybridFlowDarkroomProps {
  projects: Project[]
  settings: SiteSettings
}

const HYBRID_FILTERS: Array<{ value: 'All' | ProjectDiscipline; label: string }> = [
  { value: 'All', label: 'All' },
  { value: 'Design', label: 'Design' },
  { value: 'Web Development', label: 'Web Dev' },
  { value: 'Photography', label: 'Photo' },
]

export function PrototypeHybridFlowDarkroom({ projects, settings }: PrototypeHybridFlowDarkroomProps) {
  const [activeDisciplineIndex, setActiveDisciplineIndex] = useState(0)
  const [workFilter, setWorkFilter] = useState<'All' | ProjectDiscipline>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const activePillar = DISCIPLINE_PILLARS[activeDisciplineIndex] ?? DISCIPLINE_PILLARS[0]

  const filteredProjects = useMemo(
    () => getVisibleWorkProjects(projects, workFilter),
    [projects, workFilter],
  )

  const recentExperience = EXPERIENCE_ROWS.slice(0, 2)
  const earlierExperience = EXPERIENCE_ROWS.slice(2, 4)

  return (
    <div>
      {/* 1. Full-Viewport Light Neo-Swiss Hero Poster (1 Image Only) */}
      <section className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-[#EEF4FA] via-[#F7FAFD] to-white py-8 text-[#0B0D12] sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#245bdb]/12 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 overflow-hidden text-center select-none"
        >
          <p className="font-display text-[clamp(68px,15vw,210px)] font-extrabold tracking-[-0.06em] leading-[0.84] text-[#0B0D12]/[0.06]">
            FLOW × FRAME
          </p>
        </div>

        <div className="shell relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/85 px-3.5 py-1.5 text-xs font-semibold">
              <IconPenTool className="h-3.5 w-3.5 text-[#245bdb]" />
              <span>Design</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/85 px-3.5 py-1.5 text-xs font-semibold">
              <IconCode className="h-3.5 w-3.5 text-[#245bdb]" />
              <span>Web Dev</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/85 px-3.5 py-1.5 text-xs font-semibold">
              <IconCamera className="h-3.5 w-3.5 text-[#245bdb]" />
              <span>Photo</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#0B0D12] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#245bdb]"
          >
            <span>Darkroom Archive</span>
            <IconArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="shell relative z-10 my-auto py-6">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="order-2 space-y-4 lg:order-1 lg:col-span-4">
              <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#245bdb] uppercase">
                HYBRID EDITION
              </span>
              <h1 className="font-display text-[clamp(36px,4.2vw,54px)] font-extrabold tracking-[-0.045em] leading-[0.96] text-[#0B0D12] uppercase">
                MAHESA
                <br />
                ALGHIFARI
              </h1>
            </div>

            <div className="order-1 flex justify-center lg:order-2 lg:col-span-4">
              <div className="w-full max-w-[330px] overflow-hidden rounded-[30px] border-4 border-white bg-zinc-100 shadow-[0_24px_70px_rgba(36,91,219,0.16)]">
                <img
                  src={resolveMediaUrl(HERO_PORTRAIT_URL)}
                  alt="Mahesa Alghifari"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="order-3 flex flex-col gap-3 lg:col-span-4 lg:items-end lg:text-right">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#245bdb]">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                  <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M12 2V22M2 12H22" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                <span>BOGOR · GMT+7</span>
              </div>
              <div className="flex flex-wrap gap-2 lg:justify-end">
                {(['figma', 'react', 'typescript', 'supabase'] as const).map((key) => (
                  <span
                    key={key}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-2xs"
                  >
                    <StackLogoIcon stackKey={key} className="h-5 w-5" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="shell relative z-10 flex items-center justify-between text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
          <span>DAYLIGHT × DARKROOM</span>
          <button
            type="button"
            onClick={() => document.getElementById('disciplines')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-[#245bdb] transition-colors hover:text-[#0B0D12]"
          >
            SCROLL ↓
          </button>
        </div>
      </section>

      {/* 2. Three Disciplines — Interactive Icon Tab Rail */}
      <section id="disciplines" className="scroll-mt-24 border-b border-zinc-200 bg-white py-14 text-[#0B0D12] sm:py-20">
        <div className="shell">
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4"
            role="tablist"
            aria-label="Three Disciplines"
          >
            {DISCIPLINE_PILLARS.map((pillar, idx) => {
              const active = idx === activeDisciplineIndex
              return (
                <button
                  key={pillar.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onMouseEnter={() => setActiveDisciplineIndex(idx)}
                  onClick={() => setActiveDisciplineIndex(idx)}
                  className={`flex items-center gap-3 border-b-2 pb-3 text-left transition-colors ${
                    active
                      ? 'border-[#245bdb] text-[#0B0D12]'
                      : 'border-transparent text-zinc-400 hover:text-zinc-700'
                  }`}
                >
                  <DisciplineIcon
                    discipline={pillar.discipline}
                    className={`h-7 w-7 ${active ? 'text-[#245bdb]' : 'text-zinc-400'}`}
                  />
                  <span className="font-display text-lg font-extrabold tracking-tight uppercase sm:text-xl">
                    {pillar.code} · {pillar.title}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex flex-col items-start justify-between gap-8 pt-10 md:flex-row md:items-center">
            <div className="flex items-center gap-6">
              <DisciplineIcon
                discipline={activePillar.discipline}
                className="h-14 w-14 shrink-0 text-[#245bdb]"
              />
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#245bdb] uppercase">
                  {activePillar.metric}
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0B0D12] sm:text-4xl">
                  {activePillar.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-zinc-500">{activePillar.shortTag}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {activePillar.stackKeys.map((key) => (
                <span key={key} title={getStackItem(key)?.label ?? key}>
                  <StackLogoIcon stackKey={key} className="h-8 w-8" />
                </span>
              ))}
              {activePillar.discipline === 'Photography' && (
                <div className="flex items-center gap-3 border-l border-zinc-200 pl-4 font-mono text-xs text-zinc-600">
                  <IconCamera className="h-5 w-5 text-[#245bdb]" />
                  <span>Sony A7 IV · 35mm / 85mm</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. About (#about) — Zero Images, Icon & Typo Focus */}
      <section id="about" className="scroll-mt-24 border-b border-zinc-200 bg-[#F7FAFD] py-14 text-[#0B0D12] sm:py-20">
        <div className="shell grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#245bdb] uppercase">
              ABOUT
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0B0D12] sm:text-4xl">
              {ABOUT_SNAPSHOT.headline}
            </h2>
            <p className="text-sm font-medium text-zinc-600 sm:text-base">{ABOUT_SNAPSHOT.tagline}</p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {(['figma', 'react', 'typescript', 'photoshop'] as const).map((key) => (
                <span
                  key={key}
                  title={getStackItem(key)?.label ?? key}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white"
                >
                  <StackLogoIcon stackKey={key} className="h-5 w-5" />
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
            {ABOUT_SNAPSHOT.highlights.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-2 rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <AboutHighlightIcon iconKey={item.iconKey} className="h-5 w-5 text-[#245bdb]" />
                <p className="font-display text-xl font-extrabold text-[#0B0D12]">{item.value}</p>
                <p className="text-[11px] font-medium text-zinc-500 uppercase">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Light Icon Process Strip (Zero Images — Icon & Title Only) */}
      <section className="bg-white py-14 text-[#0B0D12] sm:py-18">
        <div className="shell">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Process</h2>
            <span className="font-mono text-xs text-[#245bdb]">01 — 04</span>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {CREATIVE_PROCESS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-[#F7FAFD] p-5 transition-colors hover:border-[#245bdb]/50 hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#245bdb] shadow-2xs">
                    <ProcessStepIcon iconKey={item.iconKey} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-[#245bdb]">{item.step}</span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0B0D12]">{item.title}</h3>
                  <p className="font-mono text-[11px] text-zinc-500 uppercase">{item.microLabel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Darkroom Work Exhibition (#work) — 3 Curated Cards on All */}
      <section id="work" className="scroll-mt-24 border-y border-white/10 bg-[#0A0B0E] py-16 text-white sm:py-22">
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white">
              Darkroom Exhibition
            </h2>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter exhibition works">
              {DISCIPLINE_FILTERS.map((filter) => {
                const active = workFilter === filter
                const label = HYBRID_FILTERS.find((item) => item.value === filter)?.label ?? filter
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
                        : 'border border-white/12 bg-[#111318] text-zinc-400 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <DisciplineIcon discipline={filter} className="h-3.5 w-3.5" />
                    <span>{label}</span>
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
                  className="group overflow-hidden rounded-3xl border border-white/10 bg-[#111318] p-3 transition-colors hover:border-[#3B82F6]/60"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-black">
                    <img
                      src={resolveMediaUrl(project.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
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

      {/* 6. Experience (#experience) — Light/Dark Split Timeline */}
      <section id="experience" className="scroll-mt-24 grid grid-cols-1 border-b border-white/10 lg:grid-cols-2">
        <div className="bg-white px-6 py-14 text-[#0B0D12] sm:px-10 lg:py-20 lg:pr-12 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+1.5rem))]">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-2xl font-extrabold tracking-tight">Experience · Recent</h2>
            <span className="font-mono text-xs text-[#245bdb]">2024 — PRESENT</span>
          </div>

          <div className="divide-y divide-zinc-200 border-y border-zinc-200">
            {recentExperience.map((row) => (
              <div key={row.period + row.role} className="flex items-center justify-between gap-4 py-5">
                <div className="flex items-center gap-3">
                  <DisciplineIcon discipline={row.discipline} className="h-5 w-5 shrink-0 text-[#245bdb]" />
                  <div>
                    <p className="font-display text-base font-bold text-[#0B0D12]">{row.role}</p>
                    <p className="text-xs text-zinc-500">
                      {row.period} · {row.place}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  {row.stackKeys.map((key) => (
                    <StackLogoIcon key={key} stackKey={key} className="h-5 w-5" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#111319] px-6 py-14 text-white sm:px-10 lg:py-20 lg:pl-12 lg:pr-[max(2.5rem,calc((100vw-80rem)/2+1.5rem))]">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold tracking-tight">Experience · Foundation</h2>
            <span className="font-mono text-xs text-[#93C5FD]">2022 — 2024</span>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {earlierExperience.map((row) => (
              <div key={row.period + row.role} className="flex items-center justify-between gap-4 py-5">
                <div className="flex items-center gap-3">
                  <DisciplineIcon discipline={row.discipline} className="h-5 w-5 shrink-0 text-[#93C5FD]" />
                  <div>
                    <p className="font-display text-base font-bold text-white">{row.role}</p>
                    <p className="font-mono text-xs text-zinc-400">
                      {row.period} · {row.place}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  {row.stackKeys.map((key) => (
                    <span
                      key={key}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/95"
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

      {/* 7. Curated 3-Frame Darkroom Gallery (#photography) + Lightbox */}
      <section id="photography" className="scroll-mt-24 border-b border-white/10 bg-[#07080B] py-14 text-white sm:py-20">
        <div className="shell">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <IconAperture className="h-6 w-6 text-[#93C5FD]" />
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Photo Gallery</h2>
            </div>
            <span className="font-mono text-xs text-zinc-500">03 PLATES</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PHOTOGRAPHY_EXHIBITION_FRAMES.map((frame, idx) => (
              <button
                key={frame.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111318] p-2 text-left"
              >
                <div className="relative overflow-hidden rounded-xl bg-black">
                  <img
                    src={resolveMediaUrl(frame.src)}
                    alt={frame.title}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/80 px-2.5 py-1 font-mono text-[10px] text-[#93C5FD] backdrop-blur-sm">
                    <IconAperture className="h-3 w-3" />
                    <span>{frame.exif}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Dual-Contrast Icon Split (Zero Images — Stack Terang vs Camera Kit Gelap) */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="bg-white px-6 py-14 text-[#0B0D12] sm:px-10 lg:py-20 lg:pr-12 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+1.5rem))]">
          <div className="mb-6 flex items-center gap-2.5">
            <IconCode className="h-5 w-5 text-[#245bdb]" />
            <h2 className="font-display text-2xl font-extrabold tracking-tight">Design &amp; Dev Stack</h2>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {STACK_VISUAL_KEYS.slice(0, 12).map((key) => {
              const item = getStackItem(key)
              return (
                <div
                  key={key}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-[#F7FAFD] p-3.5 text-center"
                >
                  <StackLogoIcon stackKey={key} className="h-7 w-7" />
                  <span className="text-[11px] font-semibold text-[#0B0D12]">{item?.label ?? key}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-[#111319] px-6 py-14 text-white sm:px-10 lg:py-20 lg:pl-12 lg:pr-[max(2.5rem,calc((100vw-80rem)/2+1.5rem))]">
          <div className="mb-6 flex items-center gap-2.5">
            <IconCamera className="h-5 w-5 text-[#93C5FD]" />
            <h2 className="font-display text-2xl font-bold tracking-tight">Camera &amp; Optics</h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {CAMERA_GEAR_ITEMS.map((gear) => (
              <div
                key={gear.id}
                className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#0A0B0E] p-3.5"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#93C5FD]">
                  <GearKindIcon kind={gear.kind} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">{gear.name}</p>
                  <p className="truncate font-mono text-[10px] text-zinc-400">{gear.spec}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Contact (#contact) */}
      <PrototypeContactSection settings={settings} variantStyle="hybrid" />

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
