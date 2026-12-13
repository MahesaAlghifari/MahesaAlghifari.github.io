import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { DISCIPLINE_FILTERS, resolveProjectDiscipline } from '@/data/projects'
import type { Project, ProjectDiscipline, SiteSettings } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { getStackItem } from '@/components/work/StackLogoRegistry'

interface PrototypeDarkroomGalleryProps {
  projects: Project[]
  settings: SiteSettings
}

const DARKROOM_FRAMES = [
  {
    id: 'EXP 01',
    src: '/media/studio/studio-workspace.webp',
    title: 'Morning Workspace Geometry',
    exif: '35mm f/1.8 · 1/250s · ISO 200',
    location: 'Bogor Studio',
  },
  {
    id: 'EXP 02',
    src: '/media/studio/team-1.webp',
    title: 'Editorial Portrait Study I',
    exif: '50mm f/1.4 · 1/500s · ISO 160',
    location: 'Natural Light',
  },
  {
    id: 'EXP 03',
    src: '/media/studio/team-2.webp',
    title: 'Editorial Portrait Study II',
    exif: '85mm f/1.8 · 1/320s · ISO 250',
    location: 'Studio Session',
  },
  {
    id: 'EXP 04',
    src: '/media/studio/team-3.webp',
    title: 'Architectural Frame & Tone',
    exif: '24mm f/2.8 · 1/160s · ISO 100',
    location: 'Bogor, ID',
  },
]

export function PrototypeDarkroomGallery({ projects, settings }: PrototypeDarkroomGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectDiscipline>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  useEffect(() => {
    if (lightboxIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.requestAnimationFrame(() => closeBtnRef.current?.focus())
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      else if (e.key === 'ArrowLeft')
        setLightboxIndex((p) => (p === null ? 0 : (p - 1 + DARKROOM_FRAMES.length) % DARKROOM_FRAMES.length))
      else if (e.key === 'ArrowRight')
        setLightboxIndex((p) => (p === null ? 0 : (p + 1) % DARKROOM_FRAMES.length))
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxIndex, closeLightbox])

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((p) => resolveProjectDiscipline(p) === activeFilter)
  }, [activeFilter, projects])

  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const contactHref = whatsappUrl ?? `mailto:${settings.contactEmail}`
  const isExternalContact = Boolean(whatsappUrl)
  const activeFrame = lightboxIndex !== null ? DARKROOM_FRAMES[lightboxIndex] ?? null : null

  function scrollToArchive() {
    const el = document.getElementById('work')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="bg-[#0A0B0E] text-[#F4F4F5]">
      {/* 1. Cinematic Darkroom Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden border-b border-white/10 pt-24 pb-10 sm:pt-28 sm:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-[380px] w-[380px] rounded-full bg-[#3B82F6]/12 blur-[120px]"
        />

        <div className="shell relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="space-y-7 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                {(['Design', 'Web Development', 'Photography'] as const).map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1 text-[11px] font-medium tracking-[0.12em] text-[#93C5FD] uppercase"
                  >
                    {role}
                  </span>
                ))}
              </div>

              <h1 className="font-display text-[clamp(36px,5.2vw,66px)] font-extrabold tracking-[-0.04em] leading-[1.01] text-white">
                Mahesa Alghifari —
                <span className="block text-zinc-400">Visuals, Interfaces &amp; Code.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                Independent designer, full-stack web developer, and photographer based in Bogor. Crafting calm interfaces, fast React systems, and natural-light visual narratives.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToArchive}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#3B82F6] px-6 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#2563EB]"
                >
                  <span>View Archive</span>
                  <span aria-hidden="true">↓</span>
                </button>
                <a
                  href={contactHref}
                  target={isExternalContact ? '_blank' : undefined}
                  rel={isExternalContact ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-xs font-semibold tracking-wide text-zinc-100 transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <span>Start a Conversation</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 font-mono text-xs text-zinc-500">
                <span className="text-zinc-300">TOOLKIT</span>
                <span>Figma</span>
                <span>·</span>
                <span>TypeScript</span>
                <span>·</span>
                <span>React</span>
                <span>·</span>
                <span>35mm / 50mm</span>
              </div>
            </div>

            {/* Right Framed Darkroom Portrait */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md rounded-2xl border border-white/12 bg-[#111318] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                  <span>PLATE 00 · PORTRAIT</span>
                  <span className="text-[#93C5FD]">BOGOR, ID</span>
                </div>
                <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                  <img
                    src={resolveMediaUrl('/media/team/mahesa-alghifari.webp')}
                    alt="Mahesa Alghifari in darkroom lighting"
                    className="aspect-[4/5] w-full object-cover object-top brightness-95 contrast-105"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-zinc-400">
                  <span>Available for select commissions</span>
                  <span className="font-mono text-[11px] text-zinc-500">2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Curated Gallery & Work Showcase */}
      <section id="work" className="scroll-mt-24 border-b border-white/10 py-16 sm:py-24">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#93C5FD] uppercase">EXHIBITION ARCHIVE</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Curated Works
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by discipline">
              {DISCIPLINE_FILTERS.map((filter) => {
                const active = activeFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#3B82F6] text-white'
                        : 'border border-white/12 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredProjects.map((project, index) => {
              const discipline = resolveProjectDiscipline(project)
              const stacks = project.stackKeys.slice(0, 4)

              return (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-[#111318] p-5 transition-all duration-300 hover:border-[#3B82F6]/50 hover:bg-[#14171F] sm:p-6"
                >
                  <div className="mb-4 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                    <span>
                      NO. {String(index + 1).padStart(2, '0')} · <span className="text-[#93C5FD]">{discipline}</span> ·{' '}
                      {project.year || '2026'}
                    </span>
                    <span className="text-zinc-500 transition-colors group-hover:text-white">VIEW →</span>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                    <img
                      src={resolveMediaUrl(project.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
                      alt={project.name}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-5 flex-1 space-y-2">
                    <h3 className="font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#93C5FD]">
                      {project.name}
                    </h3>
                    <p className="line-clamp-2 text-sm leading-relaxed text-zinc-400">{project.overview}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
                    {stacks.map((key) => {
                      const info = getStackItem(key)
                      return (
                        <span
                          key={key}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-300"
                        >
                          {info?.label ?? key}
                        </span>
                      )
                    })}
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Darkroom Photo Wall (Lightbox Ready) */}
      <section id="photography" className="scroll-mt-24 py-16 sm:py-24">
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#93C5FD] uppercase">DARKROOM WALL</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                Photographic Plates
              </h2>
            </div>
            <p className="font-mono text-xs text-zinc-500">Select frame to inspect in darkroom viewer</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DARKROOM_FRAMES.map((frame, idx) => (
              <button
                key={frame.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group rounded-2xl border border-white/10 bg-[#111318] p-3 text-left transition-colors hover:border-[#3B82F6]/50"
              >
                <div className="overflow-hidden rounded-xl border border-white/8 bg-black">
                  <img
                    src={resolveMediaUrl(frame.src)}
                    alt={frame.title}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 space-y-1 px-1">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#93C5FD]">
                    <span>{frame.id}</span>
                    <span className="text-zinc-500">{frame.location}</span>
                  </div>
                  <p className="text-sm font-semibold text-white">{frame.title}</p>
                  <p className="font-mono text-[11px] text-zinc-500">{frame.exif}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Closing Darkroom CTA */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/12 bg-gradient-to-br from-[#131722] to-[#0E1015] p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="space-y-2">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#93C5FD] uppercase">COMMISSION &amp; COLLAB</p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Let&apos;s build or photograph your next story.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${settings.contactEmail}`}
                className="inline-flex min-h-11 items-center rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#0A0B0E] transition-colors hover:bg-[#93C5FD]"
              >
                Email Mahesa
              </a>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {activeFrame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFrame.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl border border-white/15 bg-[#111318] p-4 sm:p-5"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-[#93C5FD]">
                {activeFrame.id} · {activeFrame.exif}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((p) => (p === null ? 0 : (p - 1 + DARKROOM_FRAMES.length) % DARKROOM_FRAMES.length))
                  }
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-zinc-200 hover:bg-white/10"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((p) => (p === null ? 0 : (p + 1) % DARKROOM_FRAMES.length))}
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-zinc-200 hover:bg-white/10"
                >
                  Next
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  className="rounded-full bg-[#3B82F6] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#2563EB]"
                >
                  Close
                </button>
              </div>
            </div>
            <img
              src={resolveMediaUrl(activeFrame.src)}
              alt={activeFrame.title}
              className="max-h-[70vh] w-full rounded-xl bg-black object-contain"
            />
            <div className="mt-3 flex items-center justify-between text-sm">
              <p className="font-semibold text-white">{activeFrame.title}</p>
              <p className="text-xs text-zinc-400">{activeFrame.location}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
