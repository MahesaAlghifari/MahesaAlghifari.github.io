import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import {
  CLIENT_NOTES,
  CREATIVE_PROCESS,
  DISCIPLINE_PILLARS,
  EXPERIENCE_TIMELINE,
  PHOTOGRAPHY_EXHIBITION_FRAMES,
  TOOLS_INVENTORY,
} from '@/data/portfolioExtended'
import { DISCIPLINE_FILTERS, resolveProjectDiscipline } from '@/data/projects'
import type { Project, ProjectDiscipline, SiteSettings } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { getStackItem } from '@/components/work/StackLogoRegistry'

interface PrototypeSwissFlowExtendedProps {
  projects: Project[]
  settings: SiteSettings
}

export function PrototypeSwissFlowExtended({ projects, settings }: PrototypeSwissFlowExtendedProps) {
  const [activePillarIndex, setActivePillarIndex] = useState(0)
  const [workFilter, setWorkFilter] = useState<'All' | ProjectDiscipline>('All')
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

  function jumpToPillar(index: number, code: string) {
    setActivePillarIndex(index)
    const target = document.getElementById(`pillar-${code}`)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <div className="bg-white text-[#0B0D12]">
      {/* 1. 3-Column Overlapping Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 bg-gradient-to-b from-[#EEF4FA] via-[#F7FAFD] to-white pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-[#245bdb]/12 blur-3xl"
        />

        {/* Giant Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 overflow-hidden text-center select-none"
        >
          <p className="font-display text-[clamp(96px,20vw,260px)] font-extrabold tracking-[-0.06em] leading-[0.82] text-[#0B0D12]/[0.06]">
            MOTION
          </p>
        </div>

        <div className="shell relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Chapter Rail + Intro Copy */}
            <div className="order-2 flex gap-5 lg:order-1 lg:col-span-4">
              <div className="hidden shrink-0 flex-col items-center justify-between border-r border-zinc-200/90 pr-4 sm:flex">
                <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-[#245bdb] [writing-mode:vertical-rl] rotate-180">
                  00 / PORTFOLIO · 2026
                </span>
                <span className="h-12 w-px bg-zinc-300" />
              </div>

              <div className="space-y-5">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
                  DESIGNER · DEVELOPER · PHOTOGRAPHER
                </p>
                <h1 className="font-display text-[clamp(36px,4.2vw,56px)] font-extrabold tracking-[-0.045em] leading-[0.98] text-[#0B0D12] uppercase">
                  SWISS FORM.
                  <br />
                  LIVING CODE.
                </h1>
                <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                  Mahesa Alghifari — independent creative bridging brand design systems, React engineering, and editorial photography from Bogor, Indonesia.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' })}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-300 bg-white/80 px-5 py-2.5 text-xs font-semibold text-[#0B0D12] transition-colors hover:border-[#0B0D12]"
                  >
                    <span>How I Work</span>
                    <span aria-hidden="true">↓</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Center Portrait Overlapping Watermark */}
            <div className="order-1 flex justify-center lg:order-2 lg:col-span-4">
              <div className="relative w-full max-w-[340px]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[36px] border border-white/80 bg-white/45 shadow-[0_24px_70px_rgba(36,91,219,0.12)] backdrop-blur-md"
                />
                <div className="relative overflow-hidden rounded-[28px] bg-zinc-100">
                  <img
                    src={resolveMediaUrl('/media/team/mahesa-alghifari.webp')}
                    alt="Mahesa Alghifari"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-full border border-white/50 bg-white/85 px-4 py-2 backdrop-blur-md">
                    <span className="text-[11px] font-bold tracking-wider text-[#0B0D12] uppercase">
                      Mahesa Alghifari
                    </span>
                    <span className="rounded-full bg-[#245bdb] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                      WIB · GMT+7
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Stacked Metrics + B&W Thumbnail + CTA */}
            <div className="order-3 flex flex-col justify-between gap-6 lg:col-span-4 lg:items-end lg:text-right">
              <div className="grid w-full grid-cols-3 gap-2 rounded-2xl border border-zinc-200/90 bg-white/80 p-4 backdrop-blur-sm lg:max-w-xs">
                <div>
                  <p className="font-display text-lg font-extrabold text-[#0B0D12]">4+ YRS</p>
                  <p className="text-[10px] tracking-wider text-zinc-500 uppercase">Practice</p>
                </div>
                <div>
                  <p className="font-display text-lg font-extrabold text-[#0B0D12]">24+</p>
                  <p className="text-[10px] tracking-wider text-zinc-500 uppercase">Launches</p>
                </div>
                <div>
                  <p className="font-display text-lg font-extrabold text-[#0B0D12]">3</p>
                  <p className="text-[10px] tracking-wider text-zinc-500 uppercase">Roles</p>
                </div>
              </div>

              <div className="w-48 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-sm">
                <img
                  src={resolveMediaUrl('/media/studio/studio-workspace.webp')}
                  alt="Studio preview grayscale"
                  className="aspect-[16/10] w-full rounded-xl object-cover grayscale contrast-125"
                />
              </div>

              <button
                type="button"
                onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex min-h-11 items-center gap-2.5 self-start rounded-full bg-[#0B0D12] px-6 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#245bdb] lg:self-end"
              >
                <span>Explore Selected Work</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Split Capabilities (How I Work) */}
      <section id="capabilities" className="scroll-mt-24 border-b border-zinc-200 bg-white py-16 sm:py-24">
        <div className="shell">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-24">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
                    01 / CAPABILITIES
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B0D12] sm:text-4xl">
                    How I Work
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    Three interconnected disciplines designed to eliminate translation loss between visual direction, code, and photography.
                  </p>
                </div>

                <div className="divide-y divide-zinc-200 border-y border-zinc-200">
                  {DISCIPLINE_PILLARS.map((pillar, idx) => {
                    const active = idx === activePillarIndex
                    return (
                      <button
                        key={pillar.code}
                        type="button"
                        onClick={() => jumpToPillar(idx, pillar.code)}
                        className={`flex w-full items-center justify-between py-3.5 text-left transition-colors ${
                          active ? 'text-[#0B0D12]' : 'text-zinc-400 hover:text-zinc-700'
                        }`}
                      >
                        <span className="font-display text-sm font-bold tracking-wider uppercase">
                          {pillar.code} · {pillar.discipline}
                        </span>
                        <span className={`text-xs font-semibold ${active ? 'text-[#245bdb]' : 'text-zinc-300'}`}>
                          →
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-10 lg:col-span-8">
              {DISCIPLINE_PILLARS.map((pillar, idx) => (
                <article
                  key={pillar.code}
                  id={`pillar-${pillar.code}`}
                  onMouseEnter={() => setActivePillarIndex(idx)}
                  className="grid grid-cols-1 gap-6 border-b border-zinc-200 pb-10 last:border-b-0 last:pb-0 md:grid-cols-12"
                >
                  <div className="space-y-4 md:col-span-7">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-[#245bdb]">{pillar.code}</span>
                      <span className="text-[11px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
                        {pillar.tagline}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B0D12]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600">{pillar.description}</p>

                    <ul className="grid grid-cols-1 gap-1.5 pt-1 text-xs text-zinc-700 sm:grid-cols-2">
                      {pillar.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#245bdb]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {pillar.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-zinc-200 bg-[#F7FAFD] px-3 py-1 text-[11px] font-medium text-zinc-700"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <div className="overflow-hidden rounded-2xl bg-zinc-100">
                      <img
                        src={resolveMediaUrl(pillar.previewImage)}
                        alt={pillar.title}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Zig-Zag Asymmetric Selected Work */}
      <section id="work" className="scroll-mt-24 border-b border-zinc-200 bg-[#F7FAFD] py-16 sm:py-24">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
                02 / SELECTED SPREADS
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B0D12] sm:text-4xl">
                Selected Work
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
                    className={`min-h-9 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#0B0D12] text-white'
                        : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-[#0B0D12]'
                    }`}
                  >
                    {filter}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-12 space-y-14">
            {filteredProjects.map((project, idx) => {
              const discipline = resolveProjectDiscipline(project)
              const flip = idx % 2 === 1
              const stacks = project.stackKeys.slice(0, 4)

              return (
                <article
                  key={project.slug}
                  className="grid grid-cols-1 items-center gap-8 border-b border-zinc-200/90 pb-14 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
                >
                  <Link
                    to={`/work/${project.slug}`}
                    className={`group block overflow-hidden rounded-3xl bg-white p-2 shadow-xs lg:col-span-7 ${
                      flip ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl bg-zinc-100">
                      <img
                        src={resolveMediaUrl(project.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
                        alt={project.name}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </Link>

                  <div className={`space-y-5 lg:col-span-5 ${flip ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-4xl font-extrabold tracking-tight text-zinc-200">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[11px] font-semibold tracking-[0.14em] text-[#245bdb] uppercase">
                        {discipline} · {project.year || '2026'}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B0D12] sm:text-3xl">
                      <Link to={`/work/${project.slug}`} className="transition-colors hover:text-[#245bdb]">
                        {project.name}
                      </Link>
                    </h3>

                    <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">{project.overview}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {stacks.map((key) => {
                        const info = getStackItem(key)
                        return (
                          <span
                            key={key}
                            className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600"
                          >
                            {info?.label ?? key}
                          </span>
                        )
                      })}
                    </div>

                    <div className="pt-1">
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0B0D12] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#245bdb]"
                      >
                        <span>View Case Study</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Process & 2-Column Ledger (Stack vs Camera Gear) */}
      <section className="border-b border-zinc-200 bg-white py-16 sm:py-24">
        <div className="shell space-y-16">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
              03 / PROCESS &amp; INVENTORY
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B0D12]">
              From Discovery to Capture
            </h2>

            <div className="mt-8 grid grid-cols-1 divide-y divide-zinc-200 border-y border-zinc-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {CREATIVE_PROCESS.map((item) => (
                <div key={item.step} className="space-y-3 py-6 sm:px-6 sm:first:pl-0">
                  <span className="font-mono text-xs font-bold text-[#245bdb]">{item.step}</span>
                  <h3 className="font-display text-xl font-bold text-[#0B0D12]">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-zinc-600">{item.summary}</p>
                  <p className="pt-1 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                    {item.output}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-zinc-200 border-t border-zinc-200 pt-10 md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="pb-8 md:pr-10 md:pb-0">
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-zinc-500 uppercase">
                LEDGER A — DESIGN &amp; ENGINEERING STACK
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {TOOLS_INVENTORY.designAndEngineering.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-zinc-200 bg-[#F7FAFD] px-4 py-2 text-xs font-semibold text-[#0B0D12]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-8 md:pt-0 md:pl-10">
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-zinc-500 uppercase">
                LEDGER B — PHOTOGRAPHY &amp; OPTICS KIT
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {TOOLS_INVENTORY.photographyAndOptics.map((gear) => (
                  <span
                    key={gear}
                    className="rounded-full border border-zinc-200 bg-[#F7FAFD] px-4 py-2 text-xs font-semibold text-[#0B0D12]"
                  >
                    {gear}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Panoramic Photography Contact Sheet + Lightbox */}
      <section id="photography" className="scroll-mt-24 border-b border-zinc-200 bg-[#EEF4FA]/65 py-16 sm:py-24">
        <div className="shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
                04 / PHOTOGRAPHY CONTACT SHEET
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B0D12]">
                Selected Frames &amp; Studies
              </h2>
            </div>
            <p className="text-xs font-medium text-zinc-600">Click any frame to open exhibition lightbox</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {PHOTOGRAPHY_EXHIBITION_FRAMES.map((frame, idx) => {
              const spanClass =
                idx === 0 || idx === 5 ? 'lg:col-span-6' : 'lg:col-span-3'
              const aspectClass = idx === 0 || idx === 5 ? 'aspect-[16/10]' : 'aspect-[4/5]'

              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`group flex flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white p-3 text-left transition-all hover:border-[#245bdb]/50 hover:shadow-sm ${spanClass}`}
                >
                  <div className="overflow-hidden rounded-2xl bg-zinc-100">
                    <img
                      src={resolveMediaUrl(frame.src)}
                      alt={frame.title}
                      loading="lazy"
                      className={`${aspectClass} w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]`}
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2 px-1">
                    <div>
                      <p className="text-sm font-bold text-[#0B0D12]">{frame.title}</p>
                      <p className="text-[11px] text-zinc-500">{frame.exif}</p>
                    </div>
                    <span className="font-mono text-[10px] font-semibold text-[#245bdb]">{frame.frameCode}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. Experience Timeline & Client Notes */}
      <section className="border-b border-zinc-200 bg-white py-16 sm:py-24">
        <div className="shell space-y-16">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
              05 / EXPERIENCE TIMELINE
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B0D12]">
              Highlights (2022–2026)
            </h2>

            <div className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200">
              {EXPERIENCE_TIMELINE.map((item) => (
                <div
                  key={item.period + item.role}
                  className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline"
                >
                  <span className="font-mono text-xs font-semibold text-[#245bdb] md:col-span-2">
                    {item.period}
                  </span>
                  <div className="md:col-span-5">
                    <p className="font-display text-lg font-bold text-[#0B0D12]">{item.role}</p>
                    <p className="text-xs text-zinc-500">{item.context}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-600 md:col-span-5">{item.highlight}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {CLIENT_NOTES.map((note) => (
              <blockquote
                key={note.id}
                className="flex flex-col justify-between gap-6 rounded-3xl border border-zinc-200 bg-[#F7FAFD] p-7 sm:p-9"
              >
                <p className="font-display text-xl leading-snug font-bold tracking-tight text-[#0B0D12] sm:text-2xl">
                  &ldquo;{note.quote}&rdquo;
                </p>
                <footer>
                  <p className="text-sm font-bold text-[#0B0D12]">{note.author}</p>
                  <p className="text-xs text-zinc-500">{note.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Open-Canvas Closing CTA */}
      <section className="bg-gradient-to-b from-white to-[#EEF4FA] py-20 sm:py-28">
        <div className="shell text-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#245bdb] uppercase">
            06 / OPEN CANVAS · NEXT PROJECT
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-[clamp(36px,5.4vw,68px)] font-extrabold tracking-[-0.045em] leading-[0.98] text-[#0B0D12]">
            Let&apos;s shape your next interface, web app, or visual story.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm text-zinc-600 sm:text-base">
            Currently accepting freelance projects and creative collaborations from Bogor, Indonesia &amp; worldwide remote.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0B0D12] px-7 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#245bdb]"
              >
                <span>Chat via WhatsApp →</span>
              </a>
            )}
            <a
              href={emailHref}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-zinc-300 bg-white px-7 py-3 text-xs font-semibold tracking-wide text-[#0B0D12] transition-colors hover:border-[#0B0D12]"
            >
              <span>{settings.contactEmail}</span>
            </a>
          </div>
        </div>
      </section>

      {activeFrame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFrame.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl border border-zinc-800 bg-zinc-900 p-4 text-white sm:p-5"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-zinc-400">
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
                  className="rounded-full border border-zinc-700 px-3.5 py-1.5 text-xs hover:bg-zinc-800"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((p) => (p === null ? 0 : (p + 1) % PHOTOGRAPHY_EXHIBITION_FRAMES.length))
                  }
                  className="rounded-full border border-zinc-700 px-3.5 py-1.5 text-xs hover:bg-zinc-800"
                >
                  Next
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  className="rounded-full bg-[#245bdb] px-4 py-1.5 text-xs font-semibold text-white"
                >
                  Close
                </button>
              </div>
            </div>
            <img
              src={resolveMediaUrl(activeFrame.src)}
              alt={activeFrame.title}
              className="max-h-[68vh] w-full rounded-2xl bg-black object-contain"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
              <p className="text-sm font-semibold text-white">{activeFrame.title}</p>
              <p>{activeFrame.camera}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
