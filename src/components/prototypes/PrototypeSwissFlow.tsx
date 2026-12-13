import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { DISCIPLINE_FILTERS, resolveProjectDiscipline } from '@/data/projects'
import type { Project, ProjectDiscipline, SiteSettings } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { getStackItem } from '@/components/work/StackLogoRegistry'

interface PrototypeSwissFlowProps {
  projects: Project[]
  settings: SiteSettings
}

interface DisciplineSlide {
  id: string
  discipline: ProjectDiscipline
  label: string
  specTitle: string
  headline: string
  description: string
  image: string
  exifBadge: string
  specDetail: string
}

const DISCIPLINE_SLIDES: DisciplineSlide[] = [
  {
    id: '01',
    discipline: 'Design',
    label: '01 / VISUAL & PRODUCT DESIGN',
    specTitle: 'UI/UX DESIGN',
    headline: 'DESIGNER. CLARITY FIRST.',
    description:
      'Constructing clean editorial interfaces, semantic design systems, and Swiss-grid layouts built for immediate visual hierarchy.',
    image: '/work/dexs-digital/design-1-home.webp',
    exifBadge: 'FIGMA · GRID 12-COL · TOKENS',
    specDetail: 'Design Systems & Brand Direction',
  },
  {
    id: '02',
    discipline: 'Web Development',
    label: '02 / FRONTEND & ARCHITECTURE',
    specTitle: 'WEB DEVELOPMENT',
    headline: 'DEVELOPER. PRECISION CODE.',
    description:
      'Engineering fast React, TypeScript, and Tailwind CSS applications with accessible navigation and lean production bundles.',
    image: '/work/dexs-digital/cover-overview.webp',
    exifBadge: 'REACT 19 · TS STRICT · < 1S LCP',
    specDetail: 'Full-Stack Web Apps & CMS',
  },
  {
    id: '03',
    discipline: 'Photography',
    label: '03 / EDITORIAL & STUDIO',
    specTitle: 'PHOTOGRAPHY',
    headline: 'PHOTOGRAPHER. LIGHT & FORM.',
    description:
      'Capturing restrained portraits and architectural workspace studies shaped by natural directional light and calm framing.',
    image: '/media/studio/partner-portrait.webp',
    exifBadge: '50MM · F/1.4 · NATURAL LIGHT',
    specDetail: 'Portraits & Architectural Studies',
  },
]

const PHOTOGRAPHY_FRAMES = [
  {
    id: '01',
    src: '/media/studio/studio-workspace.webp',
    title: 'Morning Workspace Geometry',
    meta: '35mm · f/2.0 · Bogor Studio',
  },
  {
    id: '02',
    src: '/media/studio/team-1.webp',
    title: 'Editorial Portrait Study I',
    meta: '50mm · f/1.4 · Natural Light',
  },
  {
    id: '03',
    src: '/media/studio/team-2.webp',
    title: 'Editorial Portrait Study II',
    meta: '85mm · f/1.8 · Studio Session',
  },
  {
    id: '04',
    src: '/media/studio/team-3.webp',
    title: 'Architectural Frame & Tone',
    meta: '24mm · f/2.8 · Bogor, ID',
  },
]

export function PrototypeSwissFlow({ projects, settings }: PrototypeSwissFlowProps) {
  const [slideIndex, setSlideIndex] = useState(0)
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectDiscipline>('All')

  const activeSlide = DISCIPLINE_SLIDES[slideIndex] ?? DISCIPLINE_SLIDES[0]
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const emailHref = `mailto:${settings.contactEmail}`

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((project) => resolveProjectDiscipline(project) === activeFilter)
  }, [activeFilter, projects])

  function scrollToSection(id: string) {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="bg-gradient-to-b from-[#EEF4FA] via-[#F7FAFD] to-white text-[#0B0D12]">
      {/* 1. Hero Section — Overlapping Z-Axis Depth */}
      <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden border-b border-zinc-200/70 pt-24 pb-10 sm:pt-28 sm:pb-12">
        {/* Atmospheric soft cobalt glow & liquid-glass SVG ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#245bdb]/12 blur-3xl"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 text-[#245bdb]/15 sm:h-[560px] sm:w-[560px]"
          fill="none"
        >
          <circle cx="300" cy="300" r="240" stroke="currentColor" strokeWidth="1" />
          <circle cx="300" cy="300" r="175" stroke="currentColor" strokeWidth="0.75" strokeDasharray="6 8" />
          <path d="M60 300H540M300 60V540" stroke="currentColor" strokeWidth="0.5" opacity="0.55" />
        </svg>

        {/* Background Giant Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 overflow-hidden text-center select-none"
        >
          <p className="font-display text-[clamp(110px,22vw,290px)] font-extrabold tracking-[-0.06em] leading-[0.82] text-[#0B0D12]/[0.07]">
            CRAFT
          </p>
        </div>

        <div className="shell relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy Block */}
            <div className="order-2 space-y-6 lg:order-1 lg:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#245bdb] uppercase">
                DESIGNER · DEVELOPER · PHOTOGRAPHER
              </p>

              <h1 className="font-display text-[clamp(38px,4.5vw,58px)] font-extrabold tracking-[-0.045em] leading-[0.98] text-[#0B0D12] uppercase">
                FORM MEETS
                <br />
                FUNCTION.
              </h1>

              <p className="max-w-sm text-sm leading-relaxed text-zinc-600 sm:text-base">
                Portfolio of Mahesa Alghifari — uniting Swiss editorial UI systems, production React engineering, and calm studio photography.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('work')}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-[#0B0D12] px-6 py-3 text-xs font-semibold tracking-wide text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#245bdb]"
                >
                  <span>Explore Work</span>
                  <span aria-hidden="true">→</span>
                </button>

                <div className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200/90 bg-white/80 px-3.5 py-2 backdrop-blur-sm">
                  <img
                    src={resolveMediaUrl('/media/team/mahesa-alghifari.webp')}
                    alt="Mahesa Alghifari mini avatar"
                    className="h-6 w-6 rounded-full object-cover object-top"
                  />
                  <span className="text-[11px] font-semibold tracking-wider text-zinc-700 uppercase">
                    4+ YRS · BOGOR, ID
                  </span>
                </div>
              </div>
            </div>

            {/* Center Cutout Portrait Overlapping Watermark */}
            <div className="order-1 flex justify-center lg:order-2 lg:col-span-4">
              <div className="relative w-full max-w-[330px] sm:max-w-[370px]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[36px] border border-white/80 bg-white/45 shadow-[0_24px_70px_rgba(36,91,219,0.12)] backdrop-blur-md"
                />
                <div className="relative overflow-hidden rounded-[28px] bg-zinc-100">
                  <img
                    src={resolveMediaUrl('/media/team/mahesa-alghifari.webp')}
                    alt="Mahesa Alghifari"
                    className="aspect-[4/5] w-full object-cover object-top contrast-105"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full border border-white/40 bg-white/85 px-4 py-2 backdrop-blur-md">
                    <span className="text-[11px] font-semibold tracking-wider text-[#0B0D12] uppercase">
                      Mahesa Alghifari
                    </span>
                    <span className="text-[10px] font-medium tracking-widest text-[#245bdb] uppercase">
                      PROTOTYPE 01
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Micro Editorial Column */}
            <div className="order-3 flex flex-col justify-between gap-8 lg:col-span-4 lg:items-end lg:text-right">
              <div className="space-y-4">
                <div className="flex items-center gap-3 lg:justify-end">
                  <span className="text-xs font-medium tracking-[0.2em] text-zinc-500">「視点」</span>
                  <span className="h-px w-8 bg-zinc-300" />
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#0B0D12] uppercase">
                    01 / PORTFOLIO
                  </span>
                </div>

                <p className="text-xs font-semibold tracking-[0.2em] text-zinc-700 uppercase">
                  LIGHT FORM. PRECISION CODE.
                </p>

                <div className="ml-0 w-44 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-1.5 shadow-sm lg:ml-auto">
                  <img
                    src={resolveMediaUrl('/media/studio/studio-workspace.webp')}
                    alt="Studio contact preview"
                    className="aspect-[16/10] w-full rounded-xl object-cover grayscale contrast-125"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('disciplines')}
                className="inline-flex items-center gap-2.5 self-start text-[11px] font-semibold tracking-[0.2em] text-zinc-600 uppercase transition-colors hover:text-[#245bdb] lg:self-end"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 text-[#245bdb]" fill="none">
                  <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M12 2V22M2 12H22" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                <span>SCROLL ↓</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Section 2 — Discipline Showcase Carousel 01 / 03 */}
      <section id="disciplines" className="border-b border-zinc-200/80 bg-white py-16 sm:py-24">
        <div className="shell">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="space-y-6 lg:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">
                {activeSlide.label}
              </p>

              <h2 className="font-display text-[clamp(30px,3.6vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.02] text-[#0B0D12] uppercase">
                {activeSlide.headline}
              </h2>

              <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">{activeSlide.description}</p>

              <button
                type="button"
                onClick={() => {
                  setActiveFilter(activeSlide.discipline)
                  scrollToSection('work')
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0B0D12] px-6 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#245bdb]"
              >
                <span>View Selected Work</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>

            {/* Center Floating Visual Panel */}
            <div className="lg:col-span-4">
              <div className="relative rounded-3xl bg-[#245bdb]/12 p-5 sm:p-6">
                <div className="overflow-hidden rounded-2xl bg-white shadow-[0_18px_45px_rgba(11,13,18,0.12)]">
                  <img
                    src={resolveMediaUrl(activeSlide.image)}
                    alt={activeSlide.specTitle}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 px-1">
                  <span className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#0B0D12] uppercase shadow-xs">
                    {activeSlide.exifBadge}
                  </span>
                  <span className="text-[11px] font-medium text-zinc-600">{activeSlide.specDetail}</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Spec List + Carousel Controls */}
            <div className="space-y-8 lg:col-span-4">
              <div className="divide-y divide-zinc-200 border-y border-zinc-200">
                {DISCIPLINE_SLIDES.map((item, idx) => {
                  const isActive = idx === slideIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      className={`group flex w-full items-center justify-between py-4 text-left transition-colors ${
                        isActive ? 'text-[#0B0D12]' : 'text-zinc-400 hover:text-zinc-700'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className={`text-xs font-semibold ${isActive ? 'text-[#245bdb]' : 'text-zinc-400'}`}>
                          {item.id}
                        </span>
                        <span className="font-display text-base font-bold tracking-tight uppercase">
                          {item.specTitle} —
                        </span>
                      </div>
                      <span
                        className={`text-xs font-semibold transition-transform ${
                          isActive ? 'translate-x-0 text-[#245bdb]' : '-translate-x-1 opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        ACTIVE
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((prev) => (prev - 1 + DISCIPLINE_SLIDES.length) % DISCIPLINE_SLIDES.length)
                    }
                    aria-label="Previous discipline"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 text-sm text-[#0B0D12] transition-colors hover:border-[#0B0D12] hover:bg-[#0B0D12] hover:text-white"
                  >
                    &lt;
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIndex((prev) => (prev + 1) % DISCIPLINE_SLIDES.length)}
                    aria-label="Next discipline"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 text-sm text-[#0B0D12] transition-colors hover:border-[#0B0D12] hover:bg-[#0B0D12] hover:text-white"
                  >
                    &gt;
                  </button>
                </div>

                <p className="font-display text-sm font-bold tracking-[0.18em] text-[#0B0D12]">
                  {activeSlide.id} <span className="text-zinc-400">/ 03</span>
                </p>
              </div>
            </div>
          </div>

          {/* 3 Metric Strip Separated by 1px Vertical Hairlines */}
          <div className="mt-14 grid grid-cols-1 divide-y divide-zinc-200 border-t border-zinc-200 pt-8 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-3 sm:px-6 sm:first:pl-0">
              <p className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D12]">4+ YRS</p>
              <p className="mt-1 text-xs font-medium tracking-wider text-zinc-500 uppercase">
                Multidisciplinary Product Practice
              </p>
            </div>
            <div className="py-3 sm:px-6">
              <p className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D12]">24+ PROJECTS</p>
              <p className="mt-1 text-xs font-medium tracking-wider text-zinc-500 uppercase">
                Web Apps, Systems &amp; Series Shipped
              </p>
            </div>
            <div className="py-3 sm:px-6">
              <p className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D12]">3 DISCIPLINES</p>
              <p className="mt-1 text-xs font-medium tracking-wider text-zinc-500 uppercase">
                Design · Engineering · Photography
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Selected Work — Open Editorial Grid */}
      <section id="work" className="scroll-mt-24 bg-white py-16 sm:py-24">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">SELECTED ARCHIVE</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B0D12] sm:text-4xl">
                Selected Work
              </h2>
            </div>

            <div className="flex flex-wrap gap-5" role="tablist" aria-label="Filter projects by discipline">
              {DISCIPLINE_FILTERS.map((filter) => {
                const active = activeFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter)}
                    className={`border-b-2 pb-1.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                      active
                        ? 'border-[#245bdb] text-[#0B0D12]'
                        : 'border-transparent text-zinc-400 hover:text-zinc-700'
                    }`}
                  >
                    {filter}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const discipline = resolveProjectDiscipline(project)
              const stacks = project.stackKeys.slice(0, 3)
              return (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  className="group flex flex-col border-b border-zinc-200 pb-6 transition-colors hover:border-[#0B0D12]"
                >
                  <div className="mb-3 flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
                    <span>
                      {String(index + 1).padStart(2, '0')} — {discipline}
                    </span>
                    <span>{project.year || '2026'}</span>
                  </div>

                  <div className="overflow-hidden rounded-2xl bg-zinc-100">
                    <img
                      src={resolveMediaUrl(project.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
                      alt={project.name}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#0B0D12] transition-colors group-hover:text-[#245bdb]">
                    {project.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600">{project.overview}</p>

                  <div className="mt-4 flex items-center justify-between gap-3 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {stacks.map((key) => {
                        const info = getStackItem(key)
                        return (
                          <span
                            key={key}
                            className="text-[11px] font-medium text-zinc-500 after:ml-1.5 after:content-['·'] last:after:content-none"
                          >
                            {info?.label ?? key}
                          </span>
                        )
                      })}
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-[#0B0D12] transition-transform group-hover:translate-x-1">
                      Case Study →
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Photography Strip Anchor for Header Nav */}
      <section id="photography" className="scroll-mt-24 border-t border-zinc-200/80 bg-[#F7FAFD] py-14 sm:py-20">
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">PHOTOGRAPHY NOTES</p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#0B0D12] sm:text-3xl">
                Quiet Frames &amp; Studies
              </h2>
            </div>
            <Link
              to="/work/bogor-editorial-portraits"
              className="text-xs font-semibold tracking-[0.12em] text-[#0B0D12] uppercase underline decoration-zinc-300 underline-offset-4 hover:text-[#245bdb]"
            >
              Open Full Portrait Series →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {PHOTOGRAPHY_FRAMES.map((frame) => (
              <figure key={frame.id} className="space-y-2.5">
                <div className="overflow-hidden rounded-2xl bg-zinc-200">
                  <img
                    src={resolveMediaUrl(frame.src)}
                    alt={frame.title}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="flex items-baseline justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-[#0B0D12]">{frame.title}</span>
                  <span className="shrink-0 text-zinc-500">{frame.id}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Closing CTA Strip */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-zinc-200 bg-white p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#245bdb] uppercase">COLLABORATION</p>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D12]">
                Have a product, system, or shoot in mind?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={emailHref}
                className="inline-flex min-h-11 items-center rounded-full bg-[#0B0D12] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#245bdb]"
              >
                Email Mahesa →
              </a>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-zinc-300 px-6 py-2.5 text-xs font-semibold text-[#0B0D12] transition-colors hover:border-[#0B0D12]"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
