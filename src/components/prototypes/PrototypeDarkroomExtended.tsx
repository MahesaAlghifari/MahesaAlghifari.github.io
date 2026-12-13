import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import {
  CLIENT_NOTES,
  CREATIVE_PROCESS,
  DISCIPLINE_PILLARS,
  EXPERIENCE_TIMELINE,
  PHOTOGRAPHY_EXHIBITION_FRAMES,
  PORTFOLIO_FAQS,
  TOOLS_INVENTORY,
} from '@/data/portfolioExtended'
import { DISCIPLINE_FILTERS, resolveProjectDiscipline } from '@/data/projects'
import type { Project, ProjectDiscipline, SiteSettings } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { getStackItem } from '@/components/work/StackLogoRegistry'

interface PrototypeDarkroomExtendedProps {
  projects: Project[]
  settings: SiteSettings
}

export function PrototypeDarkroomExtended({ projects, settings }: PrototypeDarkroomExtendedProps) {
  const [workFilter, setWorkFilter] = useState<'All' | ProjectDiscipline>('All')
  const [openFaqId, setOpenFaqId] = useState<string | null>(PORTFOLIO_FAQS[0]?.id ?? null)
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
        setLightboxIndex((p) =>
          p === null ? 0 : (p - 1 + PHOTOGRAPHY_EXHIBITION_FRAMES.length) % PHOTOGRAPHY_EXHIBITION_FRAMES.length,
        )
      else if (e.key === 'ArrowRight')
        setLightboxIndex((p) => (p === null ? 0 : (p + 1) % PHOTOGRAPHY_EXHIBITION_FRAMES.length))
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxIndex, closeLightbox])

  const filteredProjects = useMemo(() => {
    if (workFilter === 'All') return projects
    return projects.filter((p) => resolveProjectDiscipline(p) === workFilter)
  }, [projects, workFilter])

  const spotlightProject = filteredProjects[0] ?? projects[0]
  const archiveProjects = filteredProjects.slice(1)
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const emailHref = `mailto:${settings.contactEmail}`
  const activeFrame = lightboxIndex !== null ? PHOTOGRAPHY_EXHIBITION_FRAMES[lightboxIndex] ?? null : null

  return (
    <div className="bg-[#08090C] text-[#F4F4F5]">
      {/* 1. Cinematic Viewfinder Hero */}
      <section className="relative overflow-hidden border-b border-white/10 py-14 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/3 h-[420px] w-[420px] rounded-full bg-[#3B82F6]/10 blur-[130px]"
        />

        <div className="shell relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left High-Contrast Typography & Telemetry Bar */}
            <div className="space-y-8 lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-white/12 bg-[#101218] px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-zinc-300 uppercase">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>VIEWFINDER MODE · BOGOR, ID</span>
              </div>

              <h1 className="font-display text-[clamp(38px,5.4vw,72px)] font-extrabold tracking-[-0.045em] leading-[0.97] text-white">
                DARKROOM CRAFT.
                <span className="mt-1 block text-zinc-400">SYSTEMS &amp; FRAMES.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                Mahesa Alghifari — pairing Swiss product design systems and strict TypeScript web engineering with calm, documentary photography.
              </p>

              {/* Shutter Telemetry Bar */}
              <div className="grid grid-cols-2 divide-x divide-y divide-white/10 border border-white/10 bg-[#101218] font-mono text-xs sm:grid-cols-4 sm:divide-y-0">
                <div className="p-3.5">
                  <p className="text-[10px] text-zinc-500">APERTURE</p>
                  <p className="mt-1 font-semibold text-[#93C5FD]">f/1.4</p>
                </div>
                <div className="p-3.5">
                  <p className="text-[10px] text-zinc-500">SHUTTER</p>
                  <p className="mt-1 font-semibold text-white">1/250s</p>
                </div>
                <div className="p-3.5">
                  <p className="text-[10px] text-zinc-500">LANGUAGE</p>
                  <p className="mt-1 font-semibold text-[#93C5FD]">TS STRICT</p>
                </div>
                <div className="p-3.5">
                  <p className="text-[10px] text-zinc-500">RUNTIME</p>
                  <p className="mt-1 font-semibold text-white">REACT 19</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#3B82F6] px-6 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#2563EB]"
                >
                  <span>Enter Exhibition</span>
                  <span aria-hidden="true">↓</span>
                </button>
                <a
                  href={whatsappUrl ?? emailHref}
                  target={whatsappUrl ? '_blank' : undefined}
                  rel={whatsappUrl ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:border-white/35"
                >
                  <span>Book a Session</span>
                </a>
              </div>
            </div>

            {/* Right Portrait with Camera Viewfinder Corner Reticle Marks */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md bg-[#101218] p-6">
                {/* 4 Viewfinder Corner Reticles */}
                <span aria-hidden="true" className="absolute top-0 left-0 h-6 w-6 border-t-2 border-l-2 border-[#93C5FD]" />
                <span aria-hidden="true" className="absolute top-0 right-0 h-6 w-6 border-t-2 border-r-2 border-[#93C5FD]" />
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-[#93C5FD]" />
                <span aria-hidden="true" className="absolute right-0 bottom-0 h-6 w-6 border-r-2 border-b-2 border-[#93C5FD]" />

                <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    AVAILABLE
                  </span>
                  <span>AF-C · EYE DETECT</span>
                </div>

                <div className="relative overflow-hidden border border-white/10 bg-black">
                  <img
                    src={resolveMediaUrl('/media/team/mahesa-alghifari.webp')}
                    alt="Mahesa Alghifari viewfinder portrait"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                  {/* Center subtle focus crosshair */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 border border-[#93C5FD]/40"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-zinc-400">
                  <span>MAHESA ALGHIFARI</span>
                  <span className="text-[#93C5FD]">[ RAW + CODE ]</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Discipline Manifesto Triptych */}
      <section className="border-b border-white/10 bg-[#0A0C10]">
        <div className="shell">
          <div className="grid grid-cols-1 divide-y divide-white/10 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {DISCIPLINE_PILLARS.map((pillar) => (
              <div key={pillar.code} className="flex flex-col justify-between gap-6 py-12 lg:px-8 lg:first:pl-0 lg:last:pr-0">
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-xs text-[#93C5FD]">
                    <span>{pillar.code} / PILLAR</span>
                    <span className="uppercase">{pillar.discipline}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-white">{pillar.title}</h2>
                  <p className="text-sm leading-relaxed text-zinc-400">{pillar.description}</p>

                  <ul className="space-y-2 border-t border-white/10 pt-4 text-xs text-zinc-300">
                    {pillar.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="font-mono text-[#3B82F6]">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {pillar.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Spotlight + Archive Grid */}
      <section id="work" className="scroll-mt-24 border-b border-white/10 py-16 sm:py-24">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#93C5FD] uppercase">EXHIBITION ARCHIVE</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Spotlight &amp; Works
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

          {/* Full-Width Spotlight */}
          {spotlightProject && (
            <Link
              to={`/work/${spotlightProject.slug}`}
              className="group mt-10 grid grid-cols-1 overflow-hidden rounded-3xl border border-white/12 bg-[#101218] transition-colors hover:border-[#3B82F6]/60 lg:grid-cols-12"
            >
              <div className="overflow-hidden bg-black lg:col-span-7">
                <img
                  src={resolveMediaUrl(spotlightProject.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
                  alt={spotlightProject.name}
                  className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] lg:aspect-[21/12]"
                />
              </div>
              <div className="flex flex-col justify-between gap-6 p-7 sm:p-9 lg:col-span-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#93C5FD]">
                    <span>FEATURED SPOTLIGHT</span>
                    <span>{spotlightProject.year || '2026'}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white group-hover:text-[#93C5FD] sm:text-3xl">
                    {spotlightProject.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">{spotlightProject.overview}</p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="font-mono text-xs text-zinc-400 uppercase">
                    {resolveProjectDiscipline(spotlightProject)}
                  </span>
                  <span className="text-xs font-semibold text-white group-hover:text-[#93C5FD]">
                    Open Case Study →
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Remaining Archive Cards */}
          {archiveProjects.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {archiveProjects.map((project, idx) => {
                const discipline = resolveProjectDiscipline(project)
                return (
                  <Link
                    key={project.slug}
                    to={`/work/${project.slug}`}
                    className="group flex flex-col rounded-2xl border border-white/10 bg-[#101218] p-5 transition-colors hover:border-[#3B82F6]/50"
                  >
                    <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-zinc-400">
                      <span className="text-[#93C5FD]">
                        NO. {String(idx + 2).padStart(2, '0')} · {discipline}
                      </span>
                      <span>{project.year || '2026'}</span>
                    </div>
                    <div className="overflow-hidden rounded-xl border border-white/8 bg-black">
                      <img
                        src={resolveMediaUrl(project.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
                        alt={project.name}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white group-hover:text-[#93C5FD]">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">{project.overview}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/8 pt-3">
                      {project.stackKeys.slice(0, 3).map((key) => (
                        <span
                          key={key}
                          className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] text-zinc-300"
                        >
                          {getStackItem(key)?.label ?? key}
                        </span>
                      ))}
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. 35mm Filmstrip Contact Sheet + Dark Lightbox */}
      <section id="photography" className="scroll-mt-24 border-b border-white/10 bg-[#050608] py-16 sm:py-24">
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#93C5FD] uppercase">35MM FILMSTRIP ARCHIVE</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                Contact Sheet (EXP 01–06)
              </h2>
            </div>
            <p className="font-mono text-xs text-zinc-500">Click frame to inspect negative</p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-[#101218] p-4 sm:p-6">
            {/* Sprocket edge decoration */}
            <div className="mb-4 flex items-center justify-between border-b border-dashed border-white/15 pb-3 font-mono text-[10px] tracking-[0.25em] text-zinc-500">
              <span>SAFETY FILM 400</span>
              <span>KODAK PORTRA / DIGITAL RAW</span>
              <span>36MM × 24MM</span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PHOTOGRAPHY_EXHIBITION_FRAMES.map((frame, idx) => (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group rounded-xl border border-white/10 bg-[#08090C] p-3 text-left transition-colors hover:border-[#3B82F6]/60"
                >
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-amber-300/80">
                    <span>{frame.frameCode}</span>
                    <span className="text-zinc-500">{frame.location}</span>
                  </div>
                  <div className="overflow-hidden rounded-lg bg-black">
                    <img
                      src={resolveMediaUrl(frame.src)}
                      alt={frame.title}
                      loading="lazy"
                      className="aspect-[16/11] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2.5 text-sm font-semibold text-white">{frame.title}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-zinc-400">{frame.exif}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Darkroom Spec Sheet (Gear Bag + Dev Stack + Process + Experience) */}
      <section className="border-b border-white/10 py-16 sm:py-24">
        <div className="shell">
          <div className="rounded-3xl border border-white/12 bg-[#101218] p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-5">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#93C5FD] uppercase">SPEC SHEET</p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    Gear Bag &amp; Stack
                  </h2>
                </div>

                <div className="space-y-3">
                  <p className="font-mono text-[11px] text-zinc-500 uppercase">ENGINEERING &amp; UI</p>
                  <div className="flex flex-wrap gap-2">
                    {TOOLS_INVENTORY.designAndEngineering.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-zinc-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="font-mono text-[11px] text-zinc-500 uppercase">OPTICS &amp; POST</p>
                  <div className="flex flex-wrap gap-2">
                    {TOOLS_INVENTORY.photographyAndOptics.map((gear) => (
                      <span
                        key={gear}
                        className="rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3.5 py-1.5 font-mono text-xs text-[#93C5FD]"
                      >
                        {gear}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
                  {CREATIVE_PROCESS.map((p) => (
                    <div key={p.step} className="rounded-xl border border-white/8 bg-[#08090C] p-3">
                      <p className="font-mono text-[10px] text-[#93C5FD]">
                        {p.step} · {p.title}
                      </p>
                      <p className="mt-1 text-xs text-zinc-400">{p.output}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-10">
                <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
                  EXPERIENCE LOG (2022–2026)
                </p>
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {EXPERIENCE_TIMELINE.map((item) => (
                    <div key={item.period + item.role} className="space-y-1.5 py-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-white">{item.role}</h3>
                        <span className="font-mono text-xs text-[#93C5FD]">{item.period}</span>
                      </div>
                      <p className="font-mono text-[11px] text-zinc-500">{item.context}</p>
                      <p className="text-xs leading-relaxed text-zinc-400">{item.highlight}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Client Praise & Minimalist FAQ Accordion */}
      <section className="border-b border-white/10 py-16 sm:py-20">
        <div className="shell">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#93C5FD] uppercase">CLIENT NOTES</p>
              {CLIENT_NOTES.map((note) => (
                <blockquote
                  key={note.id}
                  className="rounded-2xl border border-white/10 bg-[#101218] p-6"
                >
                  <p className="text-base leading-relaxed text-zinc-200">&ldquo;{note.quote}&rdquo;</p>
                  <footer className="mt-4 flex items-center justify-between text-xs text-zinc-400">
                    <span className="font-semibold text-white">{note.author}</span>
                    <span>{note.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>

            <div className="space-y-4 lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#93C5FD] uppercase">FAQ</p>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {PORTFOLIO_FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id
                  return (
                    <div key={faq.id} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="flex w-full items-center justify-between gap-4 text-left"
                      >
                        <span className="font-display text-base font-semibold text-white">{faq.question}</span>
                        <span className="font-mono text-sm text-[#93C5FD]">{isOpen ? '–' : '+'}</span>
                      </button>
                      {isOpen && <p className="mt-3 text-sm leading-relaxed text-zinc-400">{faq.answer}</p>}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Full-Width Darkroom Booking Bar */}
      <section className="py-16 sm:py-24">
        <div className="shell">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/12 bg-gradient-to-r from-[#131722] via-[#101218] to-[#0D1119] p-8 sm:flex-row sm:items-center sm:p-12">
            <div className="space-y-2">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#93C5FD] uppercase">
                DARKROOM BOOKING DESK
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready to build or commission a shoot?
              </h2>
              <p className="text-sm text-zinc-400">Direct replies within 24 hours · Bogor &amp; Remote Worldwide.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center rounded-full bg-[#3B82F6] px-7 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
                >
                  WhatsApp Direct →
                </a>
              )}
              <a
                href={emailHref}
                className="inline-flex min-h-12 items-center rounded-full border border-white/20 bg-white px-7 py-3 text-xs font-semibold text-[#08090C] transition-colors hover:bg-[#93C5FD]"
              >
                {settings.contactEmail}
              </a>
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
            className="w-full max-w-4xl rounded-2xl border border-white/15 bg-[#101218] p-4 sm:p-5"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-[#93C5FD]">
                {activeFrame.frameCode} · {activeFrame.exif}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((p) =>
                      p === null ? 0 : (p - 1 + PHOTOGRAPHY_EXHIBITION_FRAMES.length) % PHOTOGRAPHY_EXHIBITION_FRAMES.length,
                    )
                  }
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-zinc-200 hover:bg-white/10"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((p) => (p === null ? 0 : (p + 1) % PHOTOGRAPHY_EXHIBITION_FRAMES.length))
                  }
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
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <p className="text-sm font-semibold text-white">{activeFrame.title}</p>
              <p className="text-zinc-400">{activeFrame.camera}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
