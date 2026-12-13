import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  CAMERA_GEAR_ITEMS,
  DISCIPLINE_PILLARS,
  PHOTOGRAPHY_EXHIBITION_FRAMES,
  STACK_VISUAL_KEYS,
  VISUAL_COLLAGE_ASSETS,
} from '@/data/portfolioExtended'
import { DISCIPLINE_FILTERS, resolveProjectDiscipline } from '@/data/projects'
import type { Project, ProjectDiscipline, SiteSettings } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { getStackItem, StackLogoIcon } from '@/components/work/StackLogoRegistry'
import {
  DisciplineIcon,
  GearKindIcon,
  IconArrowUpRight,
  IconCamera,
  IconCode,
  IconGithub,
  IconInstagram,
  IconLinkedin,
  IconMail,
  IconMessage,
  IconPenTool,
} from './PortfolioIcons'
import { PrototypePhotoLightbox } from './PrototypePhotoLightbox'

interface PrototypeSwissFlowExtendedProps {
  projects: Project[]
  settings: SiteSettings
}

export function PrototypeSwissFlowExtended({ projects, settings }: PrototypeSwissFlowExtendedProps) {
  const [workFilter, setWorkFilter] = useState<'All' | ProjectDiscipline>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filteredProjects = useMemo(() => {
    if (workFilter === 'All') return projects
    return projects.filter((p) => resolveProjectDiscipline(p) === workFilter)
  }, [projects, workFilter])

  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const emailHref = `mailto:${settings.contactEmail}`

  return (
    <div className="bg-white text-[#0B0D12]">
      {/* 1. Hero Kolase Berlapis */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 bg-gradient-to-b from-[#EEF4FA] via-[#F7FAFD] to-white pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#245bdb]/12 blur-3xl"
        />

        {/* Giant Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 overflow-hidden text-center select-none"
        >
          <p className="font-display text-[clamp(92px,21vw,260px)] font-extrabold tracking-[-0.06em] leading-[0.84] text-[#0B0D12]/[0.06]">
            CREATE.
          </p>
        </div>

        <div className="shell relative z-10">
          {/* Top Role Icon Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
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
              BOGOR · 2026
            </span>
          </div>

          {/* 3-Layer Visual Collage Stage */}
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Floating UI Card Left */}
            <div className="order-2 lg:order-1 lg:col-span-4">
              <div className="group rounded-3xl border border-zinc-200/90 bg-white/90 p-2.5 shadow-[0_18px_45px_rgba(11,13,18,0.08)] backdrop-blur-md lg:-rotate-2">
                <div className="overflow-hidden rounded-2xl bg-zinc-100">
                  <img
                    src={resolveMediaUrl(VISUAL_COLLAGE_ASSETS.uiShowcase)}
                    alt="UI Design Preview"
                    className="aspect-[16/11] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0B0D12]">
                    <StackLogoIcon stackKey="figma" className="h-4 w-4" />
                    <span>UI Systems</span>
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">48+ Kits</span>
                </div>
              </div>
            </div>

            {/* Center Portrait Cutout */}
            <div className="order-1 flex justify-center lg:order-2 lg:col-span-4">
              <div className="relative w-full max-w-[340px]">
                <div className="overflow-hidden rounded-[32px] border-4 border-white bg-zinc-100 shadow-[0_28px_70px_rgba(36,91,219,0.16)]">
                  <img
                    src={resolveMediaUrl(VISUAL_COLLAGE_ASSETS.portrait)}
                    alt="Mahesa Alghifari"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 rounded-full border border-zinc-200/90 bg-white/95 px-4 py-2 shadow-sm backdrop-blur-md">
                  <span className="font-display text-sm font-extrabold tracking-tight text-[#0B0D12]">
                    Mahesa Alghifari
                  </span>
                  <button
                    type="button"
                    onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                    className="inline-flex items-center gap-1 rounded-full bg-[#0B0D12] px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#245bdb]"
                  >
                    <span>Work</span>
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Floating B&W Studio Photo Right */}
            <div className="order-3 lg:col-span-4">
              <div className="group rounded-3xl border border-zinc-200/90 bg-white/90 p-2.5 shadow-[0_18px_45px_rgba(11,13,18,0.08)] backdrop-blur-md lg:rotate-2">
                <div className="overflow-hidden rounded-2xl bg-zinc-100">
                  <img
                    src={resolveMediaUrl(VISUAL_COLLAGE_ASSETS.studioBw)}
                    alt="Studio Workspace Monochrome"
                    className="aspect-[16/11] w-full object-cover grayscale contrast-125 transition-transform duration-500 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0B0D12]">
                    <IconCamera className="h-4 w-4 text-[#245bdb]" />
                    <span>35mm · f/1.8</span>
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">24+ Launches</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3-Discipline Visual Triptych */}
      <section className="border-b border-zinc-200 bg-white py-14 sm:py-20">
        <div className="shell">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D12] sm:text-3xl">
              Three Disciplines
            </h2>
            <span className="font-mono text-xs text-[#245bdb]">01 — 03</span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DISCIPLINE_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="group overflow-hidden rounded-3xl border border-zinc-200/90 bg-[#F7FAFD] p-3 transition-all hover:border-[#245bdb]/45 hover:shadow-sm"
              >
                <div className="relative overflow-hidden rounded-2xl bg-zinc-200">
                  <img
                    src={resolveMediaUrl(pillar.previewImage)}
                    alt={pillar.title}
                    loading="lazy"
                    className="aspect-[16/11] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/92 text-[#245bdb] shadow-sm backdrop-blur-sm">
                    <DisciplineIcon discipline={pillar.discipline} className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 px-1">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0B0D12]">{pillar.title}</h3>
                    <p className="text-xs text-zinc-500">{pillar.shortTag}</p>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#245bdb] shadow-2xs">
                    {pillar.metric}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-zinc-200/80 px-1 pt-3">
                  {pillar.stackKeys.map((key) => (
                    <span
                      key={key}
                      title={getStackItem(key)?.label ?? key}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white"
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

      {/* 3. Selected Work (Image-First Cards) */}
      <section id="work" className="scroll-mt-24 border-b border-zinc-200 bg-[#F7FAFD] py-16 sm:py-22">
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0B0D12]">
              Selected Work
            </h2>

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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                      src={resolveMediaUrl(project.coverImageUrl || VISUAL_COLLAGE_ASSETS.uiShowcase)}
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
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-zinc-100 bg-[#F7FAFD]"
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

      {/* 4. Visual Icon Wall (Tools & Camera Kit) */}
      <section className="border-b border-zinc-200 bg-white py-14 sm:py-20">
        <div className="shell space-y-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D12] sm:text-3xl">
              Tools &amp; Camera Kit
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

      {/* 5. Panoramic Photography Mosaic + Lightbox */}
      <section id="photography" className="scroll-mt-24 border-b border-zinc-200 bg-[#EEF4FA]/65 py-16 sm:py-20">
        <div className="shell">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <IconCamera className="h-6 w-6 text-[#245bdb]" />
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D12] sm:text-3xl">
                Photo Mosaic
              </h2>
            </div>
            <span className="font-mono text-xs text-zinc-500">08 FRAMES</span>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-12">
            {PHOTOGRAPHY_EXHIBITION_FRAMES.map((frame, idx) => {
              const wide = idx === 0 || idx === 5
              const span = wide ? 'col-span-2 lg:col-span-6' : 'col-span-1 lg:col-span-3'
              const aspect = wide ? 'aspect-[16/10]' : 'aspect-[4/5]'

              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-2 text-left transition-all hover:border-[#245bdb]/50 hover:shadow-md ${span}`}
                >
                  <div className="relative overflow-hidden rounded-2xl bg-zinc-200">
                    <img
                      src={resolveMediaUrl(frame.src)}
                      alt={frame.title}
                      loading="lazy"
                      className={`${aspect} w-full object-cover transition-transform duration-500 group-hover:scale-105`}
                    />
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-sm">
                      <IconCamera className="h-3 w-3 text-[#93C5FD]" />
                      <span>{frame.exif}</span>
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. Compact Footer CTA Bar */}
      <section className="bg-white py-14 sm:py-16">
        <div className="shell">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-zinc-200 bg-[#F7FAFD] p-7 sm:flex-row sm:p-9">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D12] sm:text-3xl">
              Let&apos;s Build &amp; Capture.
            </h2>

            <div className="flex flex-wrap items-center gap-2.5">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0B0D12] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#245bdb]"
                >
                  <IconMessage className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              )}
              <a
                href={emailHref}
                aria-label="Email Mahesa"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 text-xs font-semibold text-[#0B0D12] transition-colors hover:border-[#0B0D12]"
              >
                <IconMail className="h-4 w-4" />
                <span>Email</span>
              </a>
              <a
                href="https://github.com/MahesaAlghifari"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 bg-white text-[#0B0D12] transition-colors hover:border-[#0B0D12]"
              >
                <IconGithub className="h-4 w-4" />
              </a>
              <a
                href="#photography"
                aria-label="Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 bg-white text-[#0B0D12] transition-colors hover:border-[#0B0D12]"
              >
                <IconInstagram className="h-4 w-4" />
              </a>
              <a
                href="#work"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 bg-white text-[#0B0D12] transition-colors hover:border-[#0B0D12]"
              >
                <IconLinkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <PrototypePhotoLightbox
        frames={PHOTOGRAPHY_EXHIBITION_FRAMES}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        accent="cobalt"
      />
    </div>
  )
}
