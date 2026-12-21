import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import { Reveal } from '@/components/ui/Reveal'
import { resolveProjectDiscipline } from '@/data/projects'
import { getDisciplineLabel, SHARED_COPY } from '@/data/translations'
import type { Project } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { pickLang, useSiteLanguage } from '@/utils/siteLanguage'

interface UnifiedProjectGridProps {
  projects: Project[]
  isDark: boolean
  align?: 'left' | 'center'
  layout?: 'grid' | 'featured'
  emptyLabel?: string
}

function getSafeExternalUrl(raw?: string | null): string | null {
  if (!raw) return null
  const trimmed = raw.trim()
  if (!/^https?:\/\//i.test(trimmed)) return null
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.toString() : null
  } catch {
    return null
  }
}

export function UnifiedProjectGrid({
  projects,
  isDark,
  align = 'left',
  layout = 'grid',
  emptyLabel,
}: UnifiedProjectGridProps) {
  const [activeVideoProject, setActiveVideoProject] = useState<Project | null>(null)
  const [lang] = useSiteLanguage()
  const isCenter = align === 'center'
  const isFeatured = layout === 'featured'

  useEffect(() => {
    if (!activeVideoProject) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveVideoProject(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeVideoProject])

  if (projects.length === 0) {
    return (
      <div
        className={`rounded-2xl border border-dashed px-6 py-14 text-center sm:px-10 sm:py-16 ${
          isDark
            ? 'border-white/15 bg-white/[0.02]'
            : 'border-zinc-300/90 bg-white/40'
        }`}
      >
        <div className="mx-auto max-w-xl space-y-5">
          <div className="flex justify-center">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${
                isDark
                  ? 'bg-[#3B82F6]/15 text-[#93C5FD]'
                  : 'bg-[#245bdb]/10 text-[#245bdb]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 animate-pulse rounded-full ${
                  isDark ? 'bg-[#93C5FD]' : 'bg-[#245bdb]'
                }`}
              />
              {pickLang(lang, SHARED_COPY.projectGrid.curatingEyebrow)}
            </span>
          </div>

          <h3
            className={`font-display text-2xl tracking-tight sm:text-3xl ${
              isDark ? 'text-white' : 'text-[#0B0D12]'
            }`}
          >
            {emptyLabel ? (
              <>
                <span className="font-light">{pickLang(lang, SHARED_COPY.projectGrid.emptyDisciplineTitleLead)}</span>
                <span className="font-extrabold">
                  {emptyLabel}
                  {pickLang(lang, SHARED_COPY.projectGrid.emptyDisciplineTitleMid)}
                </span>
                <span className="font-light">{pickLang(lang, SHARED_COPY.projectGrid.emptyDisciplineTitleTail)}</span>
              </>
            ) : (
              <>
                <span className="font-light">{pickLang(lang, SHARED_COPY.projectGrid.emptyAllTitleLead)}</span>
                <span className="font-extrabold">{pickLang(lang, SHARED_COPY.projectGrid.emptyAllTitleBold)}</span>
              </>
            )}
          </h3>

          <p
            className={`mx-auto max-w-lg font-sans text-sm leading-relaxed font-light sm:text-base ${
              isDark ? 'text-zinc-300' : 'text-zinc-600'
            }`}
          >
            {pickLang(lang, SHARED_COPY.projectGrid.emptyBody)}
          </p>

          {emptyLabel && (
            <p className={`font-sans text-xs font-medium ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              {pickLang(lang, SHARED_COPY.projectGrid.emptySwitchHint)}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/contact"
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 font-sans text-xs font-semibold text-white transition-colors ${
                isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
              }`}
            >
              <span>{pickLang(lang, SHARED_COPY.projectGrid.emptyCtaContact)}</span>
            </Link>
            <Link
              to="/service"
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-6 py-2.5 font-sans text-xs font-semibold transition-colors ${
                isDark
                  ? 'border-white/15 bg-white/[0.04] text-white hover:border-[#3B82F6] hover:text-[#93C5FD]'
                  : 'border-zinc-300 bg-white/85 text-[#0B0D12] hover:border-[#245bdb] hover:text-[#245bdb]'
              }`}
            >
              <span>{pickLang(lang, SHARED_COPY.projectGrid.emptyCtaService)}</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const isSingleFeatured = isFeatured && projects.length === 1
  const isSingleGrid = !isFeatured && projects.length === 1
  const isPairFeatured = isFeatured && projects.length === 2
  const isBentoFeatured = isFeatured && projects.length >= 3

  const containerClass = isSingleFeatured
    ? 'grid grid-cols-1 gap-3'
    : isSingleGrid
      ? 'mx-auto grid w-full max-w-4xl grid-cols-1 gap-3'
      : 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4'

  const safeLiveUrl = activeVideoProject ? getSafeExternalUrl(activeVideoProject.liveUrl) : null

  const videoModal =
    activeVideoProject && activeVideoProject.videoUrl && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-showcase-modal-title"
            onClick={() => setActiveVideoProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className={`relative w-full max-w-5xl overflow-hidden rounded-2xl border shadow-2xl ${
                isDark
                  ? 'border-white/15 bg-[#0D111A] text-white'
                  : 'border-zinc-200/90 bg-white text-[#0B0D12]'
              }`}
            >
              {/* Modal Header */}
              <div
                className={`flex items-start justify-between gap-4 border-b px-4 py-3.5 sm:px-6 sm:py-4 ${
                  isDark ? 'border-white/10' : 'border-zinc-200/80'
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-sans text-[11px] font-medium tracking-[0.14em] uppercase ${
                      isDark
                        ? 'bg-[#3B82F6]/15 text-[#93C5FD]'
                        : 'bg-[#245bdb]/10 text-[#245bdb]'
                    }`}
                  >
                    {getDisciplineLabel(lang, resolveProjectDiscipline(activeVideoProject))} ·{' '}
                    {pickLang(lang, SHARED_COPY.projectGrid.videoDemoModalSuffix)}
                  </span>
                  <h3
                    id="video-showcase-modal-title"
                    className="truncate font-display text-lg font-bold tracking-tight sm:text-xl"
                  >
                    {activeVideoProject.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveVideoProject(null)}
                  aria-label={pickLang(lang, SHARED_COPY.projectGrid.closeVideoModal)}
                  className={`inline-flex h-10 w-10 min-h-10 min-w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                    isDark
                      ? 'border-white/15 bg-white/[0.04] text-zinc-200 hover:border-white/30 hover:bg-white/10 hover:text-white'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100 hover:text-[#0B0D12]'
                  }`}
                >
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 5l10 10M15 5L5 15" />
                  </svg>
                </button>
              </div>

              {/* Video Player */}
              <div className="p-3 sm:p-5">
                <video
                  key={activeVideoProject.slug}
                  src={resolveMediaUrl(activeVideoProject.videoUrl)}
                  poster={
                    activeVideoProject.coverImageUrl
                      ? resolveMediaUrl(activeVideoProject.coverImageUrl)
                      : undefined
                  }
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="aspect-video max-h-[72vh] w-full rounded-xl bg-black object-contain"
                />
              </div>

              {/* Modal Footer */}
              <div
                className={`flex flex-col gap-3 border-t px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 ${
                  isDark ? 'border-white/10 text-zinc-300' : 'border-zinc-200/80 text-zinc-600'
                }`}
              >
                <div className="min-w-0 flex-1 space-y-2">
                  <p className="font-sans text-xs leading-relaxed font-light sm:text-sm">
                    {activeVideoProject.overview}
                  </p>
                  <span
                    className={`inline-block rounded-full border px-3 py-1 font-sans text-[11px] font-medium ${
                      isDark
                        ? 'border-white/12 bg-white/[0.04] text-zinc-200'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700'
                    }`}
                  >
                    {activeVideoProject.scopeLabel || activeVideoProject.category}
                  </span>
                </div>

                {safeLiveUrl && (
                  <a
                    href={safeLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-2 font-sans text-xs font-semibold text-white transition-colors sm:w-auto ${
                      isDark
                        ? 'bg-[#3B82F6] hover:bg-[#2563EB]'
                        : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                    }`}
                  >
                    <span>{pickLang(lang, SHARED_COPY.projectGrid.liveView)}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )
      : null

  return (
    <>
      <div className={containerClass}>
        {projects.map((project, index) => {
          const discipline = resolveProjectDiscipline(project)
          const imageSrc = resolveMediaUrl(
            project.coverImageUrl || '/work/placeholders/design-placeholder.svg',
          )
          const isFeaturedHero = isBentoFeatured && index === 0

          const spanClass = isSingleFeatured
            ? 'aspect-[16/9] max-h-[540px]'
            : isFeaturedHero
              ? 'sm:col-span-2 aspect-[16/9]'
              : 'aspect-[16/9]'

          const overlayPadding = isSingleFeatured || isFeaturedHero
            ? 'p-4 sm:p-6'
            : isPairFeatured
              ? 'p-4 sm:p-5'
              : 'p-4 sm:p-5'
          const titleSize = isSingleFeatured || isFeaturedHero
            ? 'text-xl sm:text-2xl lg:text-3xl'
            : isPairFeatured
              ? 'text-lg sm:text-xl lg:text-2xl'
              : 'text-lg sm:text-xl'
          const shouldOpenVideoModal = Boolean(project.videoUrl && project.preferVideoModal !== false)
          const cardClassName = `group card-sheen-sweep relative block w-full overflow-hidden rounded-2xl border-0 p-0 text-left transition-all duration-300 ease-out hover:-translate-y-1.5 ${
            isDark
              ? 'bg-[#0E131D] hover:shadow-[0_24px_48px_-18px_rgba(0,0,0,0.7)]'
              : 'bg-zinc-200/70 hover:shadow-[0_24px_48px_-18px_rgba(11,13,18,0.3)]'
          } ${spanClass} ${shouldOpenVideoModal ? 'cursor-pointer' : ''}`

          const innerCard = (
            <>
              <img
                src={imageSrc}
                alt={project.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />

              {shouldOpenVideoModal && (
                <span className="pointer-events-none absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/60 px-3 py-1 font-sans text-[11px] font-medium tracking-[0.06em] text-white backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#3B82F6]/60 group-hover:bg-[#245bdb]">
                  <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
                    <span className="animate-beacon-ping absolute inline-flex h-full w-full rounded-full bg-[#93C5FD]" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                  <svg viewBox="0 0 16 16" fill="currentColor" className="h-3 w-3 shrink-0" aria-hidden="true">
                    <path d="M4.5 3.25a.75.75 0 0 1 1.14-.64l7 4.25a.75.75 0 0 1 0 1.28l-7 4.25A.75.75 0 0 1 4.5 11.75v-8.5Z" />
                  </svg>
                  <span>{pickLang(lang, SHARED_COPY.projectGrid.videoDemoBadge)}</span>
                </span>
              )}

              <div
                className={`absolute inset-0 flex flex-col justify-end space-y-1 bg-gradient-to-t from-black/85 via-black/30 via-40% to-transparent transition-colors duration-300 group-hover:from-black/90 ${overlayPadding} ${
                  isCenter ? 'items-center text-center' : 'items-start text-left'
                }`}
              >
                <span className="font-sans text-[11px] font-medium tracking-[0.18em] text-white/75 uppercase transition-transform duration-300 group-hover:-translate-y-0.5">
                  {getDisciplineLabel(lang, discipline)} · {project.year || '2026'}
                </span>

                <h3 className={`font-display font-bold tracking-tight text-white transition-transform duration-300 group-hover:-translate-y-0.5 ${titleSize}`}>
                  {project.name}
                </h3>

                <p className="font-sans text-xs font-light text-white/80 transition-transform duration-300 group-hover:-translate-y-0.5">
                  {project.scopeLabel || project.category}
                </p>
              </div>
            </>
          )

          const cardElement = shouldOpenVideoModal ? (
            <button
              type="button"
              onClick={() => setActiveVideoProject(project)}
              aria-label={`Play ${project.name} video demo`}
              className={cardClassName}
            >
              {innerCard}
            </button>
          ) : (
            <Link to={`/work/${project.slug}`} className={cardClassName}>
              {innerCard}
            </Link>
          )

          return (
            <Reveal
              key={project.slug}
              delay={index * 90}
              variant="scale"
              className={isFeaturedHero ? 'sm:col-span-2' : undefined}
            >
              {cardElement}
            </Reveal>
          )
        })}
      </div>

      {videoModal}
    </>
  )
}
