import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { DISCIPLINE_FILTERS, resolveProjectDiscipline } from '@/data/projects'
import type { Project, ProjectDiscipline, SiteSettings } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { getStackItem } from '@/components/work/StackLogoRegistry'

interface PrototypeSwissIndexProps {
  projects: Project[]
  settings: SiteSettings
}

interface DisciplinePreview {
  code: string
  discipline: ProjectDiscipline
  label: string
  summary: string
  previewSrc: string
  spec: string
}

const HERO_DISCIPLINES: DisciplinePreview[] = [
  {
    code: '01',
    discipline: 'Design',
    label: '01 / DESIGN',
    summary: 'UI/UX architecture, editorial typography, and token systems.',
    previewSrc: '/work/dexs-digital/design-2-services.webp',
    spec: 'FIGMA · SWISS GRID · TOKENS',
  },
  {
    code: '02',
    discipline: 'Web Development',
    label: '02 / WEB DEV',
    summary: 'React, TypeScript, Tailwind CSS, and Supabase full-stack builds.',
    previewSrc: '/work/dexs-digital/dev-1-interactive-deliver.webp',
    spec: 'REACT · TYPESCRIPT · SUPABASE',
  },
  {
    code: '03',
    discipline: 'Photography',
    label: '03 / PHOTOGRAPHY',
    summary: 'Editorial portraits, studio light studies, and architectural framing.',
    previewSrc: '/media/studio/partner-portrait.webp',
    spec: '35MM / 50MM · NATURAL LIGHT',
  },
]

const CONTACT_SHEET_FRAMES = [
  {
    frameNo: 'FRAME 01A',
    src: '/media/studio/studio-workspace.webp',
    title: 'Morning Workspace Geometry',
    exif: '35mm · f/2.0 · ISO 200',
  },
  {
    frameNo: 'FRAME 02A',
    src: '/media/studio/team-1.webp',
    title: 'Editorial Portrait Study I',
    exif: '50mm · f/1.4 · ISO 160',
  },
  {
    frameNo: 'FRAME 03A',
    src: '/media/studio/team-2.webp',
    title: 'Editorial Portrait Study II',
    exif: '85mm · f/1.8 · ISO 250',
  },
  {
    frameNo: 'FRAME 04A',
    src: '/media/studio/team-3.webp',
    title: 'Architectural Frame & Tone',
    exif: '24mm · f/2.8 · ISO 100',
  },
]

function formatBogorClock(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '--:--:--'
  }
}

export function PrototypeSwissIndex({ projects, settings }: PrototypeSwissIndexProps) {
  const [bogorClock, setBogorClock] = useState(formatBogorClock)
  const [activeDisciplineIndex, setActiveDisciplineIndex] = useState(0)
  const [workFilter, setWorkFilter] = useState<'All' | ProjectDiscipline>('All')
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const id = window.setInterval(() => setBogorClock(formatBogorClock()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  useEffect(() => {
    if (lightboxIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.requestAnimationFrame(() => closeBtnRef.current?.focus())
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      else if (e.key === 'ArrowLeft')
        setLightboxIndex((p) => (p === null ? 0 : (p - 1 + CONTACT_SHEET_FRAMES.length) % CONTACT_SHEET_FRAMES.length))
      else if (e.key === 'ArrowRight')
        setLightboxIndex((p) => (p === null ? 0 : (p + 1) % CONTACT_SHEET_FRAMES.length))
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxIndex, closeLightbox])

  const activeDiscipline = HERO_DISCIPLINES[activeDisciplineIndex] ?? HERO_DISCIPLINES[0]

  const filteredProjects = useMemo(() => {
    if (workFilter === 'All') return projects
    return projects.filter((p) => resolveProjectDiscipline(p) === workFilter)
  }, [projects, workFilter])

  const previewProject = useMemo(() => {
    if (hoveredSlug) {
      const found = filteredProjects.find((p) => p.slug === hoveredSlug)
      if (found) return found
    }
    return filteredProjects[0] ?? projects[0]
  }, [filteredProjects, hoveredSlug, projects])

  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const emailHref = `mailto:${settings.contactEmail}`
  const activeLightbox = lightboxIndex !== null ? CONTACT_SHEET_FRAMES[lightboxIndex] ?? null : null

  return (
    <div className="bg-[#FAFAFA] text-[#0B0D12]">
      {/* 1. Meta Top Strip */}
      <div className="border-b border-zinc-200 bg-white pt-20 sm:pt-24">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-3 text-[11px] font-medium tracking-[0.14em] text-zinc-600 uppercase">
          <div className="flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#245bdb]" />
            <span>Available for Projects</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span>6.5971° S, 106.8060° E</span>
            <span className="font-mono text-[#0B0D12]">BOGOR · {bogorClock} WIB</span>
          </div>
        </div>
      </div>

      {/* 2. Hero Split Asimetris */}
      <section className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-between border-b border-zinc-200">
        <div className="shell my-auto">
          <div className="grid grid-cols-1 divide-y divide-zinc-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Monumental Type & Discipline Switcher */}
            <div className="flex flex-col justify-between gap-10 py-12 lg:col-span-7 lg:py-16 lg:pr-10">
              <div className="space-y-4">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
                  INDEX VOL. 02 — MULTIDISCIPLINARY ARCHIVE
                </p>
                <h1 className="font-display text-[clamp(44px,6.2vw,84px)] font-extrabold tracking-[-0.05em] leading-[0.94] text-[#0B0D12] uppercase">
                  MAHESA
                  <br />
                  ALGHIFARI
                </h1>
                <p className="max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base">
                  Architectural digital products, design systems, and natural-light photography engineered with Swiss structural clarity.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-zinc-400 uppercase">
                  SELECT DISCIPLINE PREVIEW
                </p>
                <div className="divide-y divide-zinc-200 border-y border-zinc-200">
                  {HERO_DISCIPLINES.map((item, idx) => {
                    const active = idx === activeDisciplineIndex
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onMouseEnter={() => setActiveDisciplineIndex(idx)}
                        onFocus={() => setActiveDisciplineIndex(idx)}
                        onClick={() => setActiveDisciplineIndex(idx)}
                        className={`flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors ${
                          active ? 'text-[#0B0D12]' : 'text-zinc-400 hover:text-zinc-700'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`h-2 w-2 rounded-full transition-colors ${
                              active ? 'bg-[#245bdb]' : 'bg-zinc-200'
                            }`}
                          />
                          <span className="font-display text-sm font-bold tracking-[0.08em] uppercase sm:text-base">
                            {item.label}
                          </span>
                        </div>
                        <span className="hidden text-xs text-zinc-500 sm:inline">{item.spec}</span>
                      </button>
                    )
                  })}
                </div>
                <p className="pt-1 text-xs text-zinc-600">{activeDiscipline.summary}</p>
              </div>
            </div>

            {/* Right Portrait + Dynamic Preview Panel */}
            <div className="grid grid-cols-1 gap-4 py-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:py-12 lg:pl-10">
              <div className="border border-zinc-200 bg-white p-2.5">
                <img
                  src={resolveMediaUrl('/media/team/mahesa-alghifari.webp')}
                  alt="Mahesa Alghifari portrait"
                  className="aspect-[16/11] w-full object-cover object-top"
                />
                <div className="mt-2.5 flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
                  <span>MAHESA ALGHIFARI</span>
                  <span>BOGOR / REMOTE</span>
                </div>
              </div>

              <div className="border border-zinc-200 bg-white p-2.5">
                <div className="overflow-hidden bg-zinc-100">
                  <img
                    src={resolveMediaUrl(activeDiscipline.previewSrc)}
                    alt={activeDiscipline.label}
                    className={`aspect-[16/10] w-full object-cover transition-all duration-300 ${
                      activeDiscipline.discipline === 'Photography' ? '' : 'grayscale hover:grayscale-0'
                    }`}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[10px] font-semibold tracking-[0.14em] uppercase">
                  <span className="text-[#245bdb]">{activeDiscipline.label}</span>
                  <span className="text-zinc-500">{activeDiscipline.spec}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Editorial Work Index */}
      <section id="work" className="scroll-mt-24 border-b border-zinc-200 bg-white py-14 sm:py-20">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">WORK INDEX (01–06)</p>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0B0D12] sm:text-3xl">
                Selected Case Studies
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by discipline">
              {DISCIPLINE_FILTERS.map((filter) => {
                const active = workFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setWorkFilter(filter)}
                    className={`border px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                      active
                        ? 'border-[#245bdb] bg-[#245bdb] text-white'
                        : 'border-zinc-200 bg-[#FAFAFA] text-zinc-600 hover:border-zinc-400 hover:text-[#0B0D12]'
                    }`}
                  >
                    {filter}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-zinc-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Editorial Table Rows */}
            <div className="divide-y divide-zinc-200 lg:col-span-8">
              {filteredProjects.map((project, index) => {
                const discipline = resolveProjectDiscipline(project)
                const isSelected = previewProject?.slug === project.slug
                const stackLabels = project.stackKeys
                  .slice(0, 3)
                  .map((key) => getStackItem(key)?.label ?? key)
                  .join(' · ')

                return (
                  <Link
                    key={project.slug}
                    to={`/work/${project.slug}`}
                    onMouseEnter={() => setHoveredSlug(project.slug)}
                    onFocus={() => setHoveredSlug(project.slug)}
                    className={`group grid grid-cols-12 items-center gap-3 py-5 transition-colors lg:pr-8 ${
                      isSelected ? 'bg-[#FAFAFA]' : 'hover:bg-[#FAFAFA]'
                    }`}
                  >
                    <span className={`col-span-2 font-mono text-xs font-semibold sm:col-span-1 ${isSelected ? 'text-[#245bdb]' : 'text-zinc-400'}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="col-span-10 sm:col-span-5">
                      <p className="font-display text-base font-bold tracking-tight text-[#0B0D12] group-hover:text-[#245bdb]">
                        {project.name}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-500 sm:hidden">{discipline} · {project.year || '2026'}</p>
                    </div>

                    <span className="hidden text-xs font-medium tracking-wider text-zinc-600 uppercase sm:col-span-2 sm:block">
                      {discipline}
                    </span>

                    <span className="hidden font-mono text-xs text-zinc-500 sm:col-span-1 sm:block">
                      {project.year || '2026'}
                    </span>

                    <span className="hidden truncate text-xs text-zinc-500 md:col-span-2 md:block">
                      {stackLabels}
                    </span>

                    <span className="hidden text-right text-xs font-semibold text-[#0B0D12] transition-transform group-hover:translate-x-1 sm:col-span-1 sm:block">
                      →
                    </span>
                  </Link>
                )
              })}
            </div>

            {/* Synchronized Preview Panel */}
            <div className="py-8 lg:col-span-4 lg:py-6 lg:pl-8">
              {previewProject && (
                <div className="sticky top-24 space-y-4 border border-zinc-200 bg-[#FAFAFA] p-4">
                  <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
                    <span className="text-[#245bdb]">ACTIVE PREVIEW</span>
                    <span>{previewProject.year || '2026'}</span>
                  </div>
                  <div className="overflow-hidden border border-zinc-200 bg-white">
                    <img
                      src={resolveMediaUrl(previewProject.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
                      alt={previewProject.name}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-display text-lg font-bold tracking-tight text-[#0B0D12]">
                      {previewProject.name}
                    </p>
                    <p className="text-xs leading-relaxed text-zinc-600">{previewProject.overview}</p>
                  </div>
                  <Link
                    to={`/work/${previewProject.slug}`}
                    className="inline-flex min-h-10 w-full items-center justify-between border border-[#0B0D12] bg-[#0B0D12] px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#245bdb] hover:border-[#245bdb]"
                  >
                    <span>View Case Study</span>
                    <span>→</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Photography Contact Sheet Bar */}
      <section id="photography" className="scroll-mt-24 py-14 sm:py-20">
        <div className="shell">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">CONTACT SHEET</p>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0B0D12]">
                Selected Photography Frames
              </h2>
            </div>
            <p className="font-mono text-xs text-zinc-500">CLICK FRAME TO INSPECT</p>
          </div>

          <div className="grid grid-cols-2 border-t border-l border-zinc-200 bg-white lg:grid-cols-4">
            {CONTACT_SHEET_FRAMES.map((frame, idx) => (
              <button
                key={frame.frameNo}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group border-r border-b border-zinc-200 p-3 text-left transition-colors hover:bg-[#FAFAFA]"
              >
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span>{frame.frameNo}</span>
                  <span className="text-[#245bdb] opacity-0 transition-opacity group-hover:opacity-100">OPEN ↗</span>
                </div>
                <div className="overflow-hidden bg-zinc-100">
                  <img
                    src={resolveMediaUrl(frame.src)}
                    alt={frame.title}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-2.5 text-xs font-bold text-[#0B0D12]">{frame.title}</p>
                <p className="mt-0.5 font-mono text-[10px] text-zinc-500">{frame.exif}</p>
              </button>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-zinc-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#245bdb] uppercase">DIRECT LINE</p>
              <p className="mt-1 font-display text-xl font-bold text-[#0B0D12]">
                Available for UI/UX design, web engineering, and commissioned photography.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={emailHref}
                className="inline-flex min-h-10 items-center border border-[#0B0D12] bg-[#0B0D12] px-5 py-2 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#245bdb] hover:border-[#245bdb]"
              >
                Email →
              </a>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center border border-zinc-300 px-5 py-2 text-xs font-semibold tracking-wider text-[#0B0D12] uppercase hover:border-[#0B0D12]"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {activeLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B0D12]/90 p-4 backdrop-blur-sm"
        >
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-4xl border border-zinc-700 bg-[#0B0D12] p-4 text-white">
            <div className="mb-3 flex items-center justify-between gap-4 font-mono text-xs">
              <span>{activeLightbox.frameNo} · {activeLightbox.exif}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((p) => (p === null ? 0 : (p - 1 + CONTACT_SHEET_FRAMES.length) % CONTACT_SHEET_FRAMES.length))
                  }
                  className="border border-zinc-700 px-3 py-1.5 hover:bg-zinc-800"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((p) => (p === null ? 0 : (p + 1) % CONTACT_SHEET_FRAMES.length))}
                  className="border border-zinc-700 px-3 py-1.5 hover:bg-zinc-800"
                >
                  Next
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  className="bg-[#245bdb] px-3 py-1.5 font-semibold text-white"
                >
                  Close
                </button>
              </div>
            </div>
            <img
              src={resolveMediaUrl(activeLightbox.src)}
              alt={activeLightbox.title}
              className="max-h-[72vh] w-full bg-black object-contain"
            />
            <p className="mt-3 text-sm font-semibold">{activeLightbox.title}</p>
          </div>
        </div>
      )}
    </div>
  )
}
