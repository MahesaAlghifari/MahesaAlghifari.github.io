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

interface PrototypeHybridFlowDarkroomProps {
  projects: Project[]
  settings: SiteSettings
}

export function PrototypeHybridFlowDarkroom({ projects, settings }: PrototypeHybridFlowDarkroomProps) {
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

  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const emailHref = `mailto:${settings.contactEmail}`
  const activeFrame = lightboxIndex !== null ? PHOTOGRAPHY_EXHIBITION_FRAMES[lightboxIndex] ?? null : null
  const photoPillar = DISCIPLINE_PILLARS[2]

  return (
    <div>
      {/* BAB 1: Light Neo-Swiss Flow Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-[#EEF4FA] via-[#F7FAFD] to-white pt-10 pb-14 text-[#0B0D12] sm:pt-14 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#245bdb]/12 blur-3xl"
        />

        {/* Giant Overlapping Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 overflow-hidden text-center select-none"
        >
          <p className="font-display text-[clamp(72px,15vw,210px)] font-extrabold tracking-[-0.06em] leading-[0.84] text-[#0B0D12]/[0.06]">
            FLOW × FRAME
          </p>
        </div>

        <div className="shell relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="order-2 space-y-5 lg:order-1 lg:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
                DESIGNER · DEVELOPER · PHOTOGRAPHER
              </p>
              <h1 className="font-display text-[clamp(36px,4.3vw,56px)] font-extrabold tracking-[-0.045em] leading-[0.98] text-[#0B0D12] uppercase">
                DAYLIGHT LOGIC.
                <br />
                DARKROOM DEPTH.
              </h1>
              <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                Portfolio of Mahesa Alghifari — uniting bright Swiss structural interfaces with moody studio photography exhibitions.
              </p>
              <button
                type="button"
                onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-[#0B0D12] px-6 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#245bdb]"
              >
                <span>Enter Darkroom Work</span>
                <span aria-hidden="true">↓</span>
              </button>
            </div>

            <div className="order-1 flex justify-center lg:order-2 lg:col-span-4">
              <div className="relative w-full max-w-[330px]">
                <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white p-2 shadow-[0_24px_70px_rgba(36,91,219,0.12)]">
                  <img
                    src={resolveMediaUrl('/media/team/mahesa-alghifari.webp')}
                    alt="Mahesa Alghifari"
                    className="aspect-[4/5] w-full rounded-[20px] object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="order-3 flex flex-col justify-between gap-6 lg:col-span-4 lg:items-end lg:text-right">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
                <span>HYBRID EDITION</span>
                <span className="h-px w-6 bg-zinc-300" />
                <span className="text-[#245bdb]">06 / 06</span>
              </div>

              <div className="w-44 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-sm">
                <img
                  src={resolveMediaUrl('/media/studio/studio-workspace.webp')}
                  alt="Studio B&W inset"
                  className="aspect-[16/10] w-full rounded-xl object-cover grayscale contrast-125"
                />
              </div>

              <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-zinc-600 uppercase">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 text-[#245bdb]" fill="none">
                  <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M12 2V22M2 12H22" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                <span>BOGOR · GMT+7</span>
              </div>
            </div>
          </div>

          {/* 3-Metric Strip */}
          <div className="mt-14 grid grid-cols-1 divide-y divide-zinc-200 border-t border-zinc-200 pt-7 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-2 sm:px-6 sm:first:pl-0">
              <p className="font-display text-2xl font-extrabold text-[#0B0D12]">4+ YRS</p>
              <p className="text-xs tracking-wider text-zinc-500 uppercase">Product Design &amp; Code</p>
            </div>
            <div className="py-2 sm:px-6">
              <p className="font-display text-2xl font-extrabold text-[#0B0D12]">24+ PROJECTS</p>
              <p className="text-xs tracking-wider text-zinc-500 uppercase">Shipped Across Stacks</p>
            </div>
            <div className="py-2 sm:px-6">
              <p className="font-display text-2xl font-extrabold text-[#0B0D12]">3 DISCIPLINES</p>
              <p className="text-xs tracking-wider text-zinc-500 uppercase">Design · Dev · Photography</p>
            </div>
          </div>
        </div>
      </section>

      {/* BAB 2: Light Capabilities & 4-Step Process */}
      <section className="bg-white py-16 text-[#0B0D12] sm:py-24">
        <div className="shell space-y-16">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
              01 / DISCIPLINES &amp; PROCESS
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Structured Craft Across Three Mediums
            </h2>

            <div className="mt-8 grid grid-cols-1 divide-y divide-zinc-200 border-y border-zinc-200 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {DISCIPLINE_PILLARS.map((pillar) => (
                <div key={pillar.code} className="space-y-4 py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0">
                  <div className="flex items-center justify-between font-mono text-xs text-[#245bdb]">
                    <span>{pillar.code}</span>
                    <span className="uppercase">{pillar.discipline}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-600">{pillar.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pillar.tools.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-zinc-200 bg-[#F7FAFD] px-2.5 py-1 text-[11px] font-medium text-zinc-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-zinc-200 border border-zinc-200 bg-[#F7FAFD] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {CREATIVE_PROCESS.map((step, i) => (
              <div key={step.step} className="space-y-2 p-6">
                <div className="flex items-center justify-between font-mono text-xs text-[#245bdb]">
                  <span>{step.step}</span>
                  {i < CREATIVE_PROCESS.length - 1 && <span className="text-zinc-400">→</span>}
                </div>
                <h3 className="font-display text-lg font-bold text-[#0B0D12]">{step.title}</h3>
                <p className="text-xs leading-relaxed text-zinc-600">{step.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAB 3: Transisi Masuk ke Darkroom — Selected Work Exhibition */}
      <section id="work" className="scroll-mt-24 border-y border-white/10 bg-[#0A0B0E] py-16 text-white sm:py-24">
        <div className="shell">
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#93C5FD] uppercase">
                02 / ENTERING DARKROOM · SELECTED WORK
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Exhibition Works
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

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredProjects.map((project, idx) => {
              const discipline = resolveProjectDiscipline(project)
              return (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-[#111318] p-5 transition-colors hover:border-[#3B82F6]/60 sm:p-6"
                >
                  <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-zinc-400">
                    <span>
                      NO. {String(idx + 1).padStart(2, '0')} ·{' '}
                      <span className="text-[#93C5FD] uppercase">{discipline}</span>
                    </span>
                    <span>{project.year || '2026'}</span>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                    <img
                      src={resolveMediaUrl(project.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
                      alt={project.name}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white group-hover:text-[#93C5FD]">
                    {project.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">{project.overview}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                    {project.stackKeys.slice(0, 4).map((key) => (
                      <span
                        key={key}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-zinc-300"
                      >
                        {getStackItem(key)?.label ?? key}
                      </span>
                    ))}
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* BAB 4: Darkroom Photography Wall + Lightbox */}
      <section id="photography" className="scroll-mt-24 border-b border-white/10 bg-[#07080B] py-16 text-white sm:py-24">
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#93C5FD] uppercase">
                03 / DARKROOM PHOTOGRAPHY WALL
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                Photographic Plates
              </h2>
            </div>
            <p className="font-mono text-xs text-zinc-500">Click plate for darkroom lightbox</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PHOTOGRAPHY_EXHIBITION_FRAMES.map((frame, idx) => (
              <button
                key={frame.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group rounded-2xl border border-white/10 bg-[#111318] p-3 text-left transition-colors hover:border-[#3B82F6]/60"
              >
                <div className="overflow-hidden rounded-xl bg-black">
                  <img
                    src={resolveMediaUrl(frame.src)}
                    alt={frame.title}
                    loading="lazy"
                    className="aspect-[16/11] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2 px-1">
                  <div>
                    <p className="text-sm font-semibold text-white">{frame.title}</p>
                    <p className="font-mono text-[11px] text-zinc-400">{frame.exif}</p>
                  </div>
                  <span className="font-mono text-[10px] text-[#93C5FD]">{frame.frameCode}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* BAB 5: Dual-Contrast Split — Experience (Light) vs Gear & Photo (Dark) */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Light Side: Experience & Engineering Stack */}
        <div className="bg-white px-6 py-16 text-[#0B0D12] sm:px-10 lg:py-24 lg:pr-12 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+1.5rem))]">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
            04A / EXPERIENCE &amp; ENGINEERING
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">
            Timeline &amp; Web Stack
          </h2>

          <div className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200">
            {EXPERIENCE_TIMELINE.map((item) => (
              <div key={item.period + item.role} className="space-y-1 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-base font-bold text-[#0B0D12]">{item.role}</p>
                  <span className="font-mono text-xs text-[#245bdb]">{item.period}</span>
                </div>
                <p className="text-xs leading-relaxed text-zinc-600">{item.highlight}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {TOOLS_INVENTORY.designAndEngineering.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-zinc-200 bg-[#F7FAFD] px-3.5 py-1.5 text-xs font-semibold text-[#0B0D12]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Right Dark Side: Camera Kit & Photography Services */}
        <div className="bg-[#111319] px-6 py-16 text-white sm:px-10 lg:py-24 lg:pl-12 lg:pr-[max(2.5rem,calc((100vw-80rem)/2+1.5rem))]">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#93C5FD] uppercase">
            04B / OPTICS &amp; STUDIO SERVICES
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
            Camera Kit &amp; Direction
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            {photoPillar?.description}
          </p>

          <ul className="mt-6 space-y-2.5 border-y border-white/10 py-6 text-sm text-zinc-200">
            {photoPillar?.deliverables.map((d) => (
              <li key={d} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                <span>{d}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <p className="mb-3 font-mono text-[11px] text-zinc-400 uppercase">OPTICS &amp; GRADING KIT</p>
            <div className="flex flex-wrap gap-2">
              {TOOLS_INVENTORY.photographyAndOptics.map((gear) => (
                <span
                  key={gear}
                  className="rounded-full border border-[#3B82F6]/35 bg-[#3B82F6]/10 px-3.5 py-1.5 font-mono text-xs text-[#93C5FD]"
                >
                  {gear}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAB 6: Light Editorial Testimonials & FAQ */}
      <section className="border-t border-zinc-200 bg-white py-16 text-[#0B0D12] sm:py-24">
        <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
              05 / CLIENT PERSPECTIVES
            </p>
            <div className="space-y-5">
              {CLIENT_NOTES.map((note) => (
                <blockquote
                  key={note.id}
                  className="rounded-3xl border border-zinc-200 bg-[#F7FAFD] p-6 sm:p-7"
                >
                  <p className="font-display text-lg leading-snug font-bold text-[#0B0D12]">
                    &ldquo;{note.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-xs text-zinc-500">
                    <span className="font-semibold text-[#0B0D12]">{note.author}</span> · {note.role}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
              COMMON QUESTIONS
            </p>
            <div className="divide-y divide-zinc-200 border-y border-zinc-200">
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
                      <span className="font-display text-base font-bold text-[#0B0D12]">{faq.question}</span>
                      <span className="font-mono text-sm text-[#245bdb]">{isOpen ? '–' : '+'}</span>
                    </button>
                    {isOpen && <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">{faq.answer}</p>}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* BAB 7: Dark Hybrid Closing CTA (merges seamlessly into dark Footer) */}
      <section className="bg-[#0A0B0E] pt-16 pb-8 text-white sm:pt-24 sm:pb-12">
        <div className="shell">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/12 bg-gradient-to-br from-[#141824] to-[#0E1016] p-8 sm:flex-row sm:items-center sm:p-12">
            <div className="space-y-2">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#93C5FD] uppercase">
                06 / START A CONVERSATION
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Clarity by day, craft in every frame.
              </h2>
              <p className="text-sm text-zinc-400">Available for UI/UX, Web Engineering &amp; Editorial Photography.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center rounded-full bg-[#3B82F6] px-7 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
                >
                  WhatsApp →
                </a>
              )}
              <a
                href={emailHref}
                className="inline-flex min-h-12 items-center rounded-full bg-white px-7 py-3 text-xs font-semibold text-[#0A0B0E] transition-colors hover:bg-[#93C5FD]"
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
            className="w-full max-w-4xl rounded-2xl border border-white/15 bg-[#111318] p-4 text-white sm:p-5"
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
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs hover:bg-white/10"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((p) => (p === null ? 0 : (p + 1) % PHOTOGRAPHY_EXHIBITION_FRAMES.length))
                  }
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs hover:bg-white/10"
                >
                  Next
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  className="rounded-full bg-[#3B82F6] px-4 py-1.5 text-xs font-semibold text-white"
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
