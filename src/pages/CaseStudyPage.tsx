import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLoaderData } from 'react-router'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { CaseStudySection, ProjectDetail, ProjectGalleryImage } from '@/types'
import { ArrowIcon } from '@/components/ui/ArrowIcon'
import { CtaSection } from '@/components/ui/CtaSection'
import { ReadingProgressBar } from '@/components/ui/ReadingProgressBar'
import { CaseStudySectionHeader } from '@/components/work/CaseStudySectionHeader'
import { ProjectCard } from '@/components/work/ProjectCard'
import { ProjectGallery } from '@/components/work/ProjectGallery'
import { ProjectMockupFrame } from '@/components/work/ProjectMockupFrame'
import { ProjectVisual } from '@/components/work/ProjectVisual'
import { StackLogoBadge } from '@/components/work/StackLogoRegistry'
import { CASE_STUDY_COPY, NOT_FOUND_COPY } from '@/data/translations'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'
import { pickLang, useSiteLanguage } from '@/utils/siteLanguage'
import NotFoundPage from './NotFoundPage'

const LEGACY_SECTION_KEYS = new Set(['overview', 'challenge', 'strategy', 'execution', 'results', 'learnings'])
const NEW_PROCESS_KEYS = new Set([
  'design',
  'development',
  'testing-deploy',
  'documentation',
  'research-strategy',
  'creatives-landing',
  'launch-optimization',
  'reports-playbook',
])

interface LightboxPhoto {
  id: string
  tag: string
  title: string
  url: string
  caption?: string
}

function safeExternalHttpUrl(raw?: string | null): string | null {
  if (!raw) return null
  const trimmed = raw.trim()
  return /^https?:\/\//i.test(trimmed) ? trimmed : null
}

const TYPE_SCALE_TOKENS = ['34 px', '28 px', '22 px', '18 px', '14 px', '12 px'] as const
const TYPE_WEIGHT_SPECIMENS = [
  { label: 'Regular', className: 'font-normal' },
  { label: 'Medium', className: 'font-medium' },
  { label: 'SemiBold', className: 'font-semibold' },
  { label: 'Bold', className: 'font-bold' },
] as const

function parseHexChannels(rawHex: string): [number, number, number] | null {
  const cleaned = rawHex.trim().replace(/^#/, '')
  if (/^[0-9a-f]{3}$/i.test(cleaned)) {
    return [
      Number.parseInt(cleaned[0] + cleaned[0], 16),
      Number.parseInt(cleaned[1] + cleaned[1], 16),
      Number.parseInt(cleaned[2] + cleaned[2], 16),
    ]
  }
  if (/^[0-9a-f]{6}$/i.test(cleaned)) {
    return [
      Number.parseInt(cleaned.slice(0, 2), 16),
      Number.parseInt(cleaned.slice(2, 4), 16),
      Number.parseInt(cleaned.slice(4, 6), 16),
    ]
  }
  return null
}

function getHexLuminance(hex: string): number | null {
  const channels = parseHexChannels(hex)
  if (!channels) return null
  const [r, g, b] = channels
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

function hexToRgbLabel(hex: string): string {
  const channels = parseHexChannels(hex)
  if (!channels) return hex.toUpperCase()
  return `R: ${channels[0]} G: ${channels[1]} B: ${channels[2]}`
}

function getFontFamilyStack(family: string): string {
  const lower = family.toLowerCase()
  if (lower.includes('cormorant') || lower.includes('garamond')) {
    return "'Cormorant Garamond', Georgia, serif"
  }
  if (lower.includes('manrope')) {
    return "'Manrope', ui-sans-serif, system-ui, sans-serif"
  }
  return "'Inter', ui-sans-serif, system-ui, sans-serif"
}

function StageImageGrid({
  images,
  sectionTitle,
  sectionLabel,
  projectName,
  dark = false,
  enlargeLabel = 'Click to Enlarge',
  galleryColumns,
  onSelect,
}: {
  images: ProjectGalleryImage[]
  sectionTitle: string
  sectionLabel: string
  projectName: string
  dark?: boolean
  enlargeLabel?: string
  galleryColumns?: 2 | 3 | 4
  onSelect: (imageId: string) => void
}) {
  const visible = galleryColumns ? images : images.slice(0, 4)
  const count = visible.length
  if (count === 0) return null

  const gridClass =
    galleryColumns === 4
      ? 'grid grid-cols-2 items-stretch gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4'
      : galleryColumns === 3
        ? 'grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3'
        : galleryColumns === 2
          ? 'grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2'
          : count === 1
            ? 'grid grid-cols-1 gap-4'
            : count === 4
              ? 'grid grid-cols-1 items-start gap-4 sm:grid-cols-2'
              : 'grid grid-cols-1 items-start gap-4 md:grid-cols-2'

  return (
    <div className={gridClass}>
      {visible.map((img, idx) => {
        const mode = img.displayMode ?? 'default'
        const isWide = count === 1 || (count === 3 && idx === 0)
        const frameId = `${sectionLabel}-${idx}`
        const isFullPage = mode === 'full-page'
        const isMobile = mode === 'mobile'
        const isNatural = mode === 'natural'

        const cardSizeClass = isFullPage
          ? `${count > 1 && !galleryColumns ? 'md:col-span-2' : ''} aspect-auto`
          : isMobile
            ? `${count > 1 && !galleryColumns ? 'md:col-span-2' : ''} aspect-auto`
            : isNatural
              ? `${isWide && count === 3 && !galleryColumns ? 'md:col-span-2' : ''} aspect-auto`
              : isWide
                ? `min-h-[230px] sm:aspect-[16/9] sm:min-h-0 ${count === 3 && !galleryColumns ? 'md:col-span-2' : ''}`
                : 'min-h-[220px] sm:aspect-[4/3] sm:min-h-0'

        const captionClass = `${galleryColumns ? 'flex-1 ' : ''}${
          dark
            ? 'border-t border-white/10 bg-[#0D111A] px-4 py-3 font-sans text-xs leading-relaxed font-light text-zinc-300'
            : 'border-t border-zinc-100 bg-white px-4 py-3 font-sans text-xs leading-relaxed font-light text-zinc-600'
        }`

        return (
          <button
            key={`${img.url}-${idx}`}
            type="button"
            onClick={() => onSelect(frameId)}
            aria-label={`Enlarge ${sectionTitle} image ${idx + 1}${img.caption ? `: ${img.caption}` : ''}`}
            className={`group flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border text-left shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md ${
              dark
                ? 'border-white/10 bg-[#0E131D] hover:border-[#3B82F6]/40'
                : 'border-zinc-200/80 bg-white hover:border-zinc-300'
            } ${cardSizeClass}`}
          >
            {isFullPage && (
              <div
                aria-hidden="true"
                className={`flex items-center justify-between border-b px-4 py-2.5 ${
                  dark ? 'border-white/10 bg-[#121622] text-zinc-400' : 'border-zinc-200/80 bg-zinc-50 text-zinc-500'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/50" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/35" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/20" />
                </span>
                <span className="font-sans text-[10px] font-medium tracking-[0.16em] uppercase">
                  Full-Page Scroll Capture
                </span>
              </div>
            )}

            <div
              className={`relative w-full overflow-hidden ${
                isMobile
                  ? `flex justify-center px-4 py-8 sm:px-8 sm:py-12 ${
                      dark
                        ? 'bg-gradient-to-b from-[#0A0D14] via-[#111725] to-[#0A0D14]'
                        : 'bg-gradient-to-b from-[#EEF3FA] via-[#E4ECF8] to-[#F3F7FC]'
                    }`
                  : isFullPage || isNatural
                    ? ''
                    : 'flex-1'
              }`}
            >
              {img.mockupStyle && img.mockupStyle !== 'none' ? (
                <ProjectMockupFrame
                  imageUrl={img.url}
                  alt={img.caption || `${sectionTitle} visual ${idx + 1}`}
                  style={img.mockupStyle}
                  projectName={projectName}
                  mockupFit={img.mockupFit}
                  backdropText={img.backdropText}
                  backdropMetaLeft={img.backdropMetaLeft}
                  backdropMetaRight={img.backdropMetaRight}
                  variant="hero"
                />
              ) : isMobile ? (
                <div
                  className={`mx-auto w-full max-w-[300px] rounded-[2.2rem] border p-2.5 shadow-2xl sm:max-w-[340px] ${
                    dark
                      ? 'border-white/20 bg-[#151821]'
                      : 'border-zinc-800/20 bg-[#18181B]'
                  }`}
                >
                  <div className="aspect-[390/844] overflow-hidden rounded-[1.6rem]">
                    <img
                      src={resolveMediaUrl(img.url)}
                      alt={img.caption || `${sectionTitle} visual ${idx + 1}`}
                      className="block h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </div>
              ) : isFullPage ? (
                <img
                  src={resolveMediaUrl(img.url)}
                  alt={img.caption || `${sectionTitle} visual ${idx + 1}`}
                  className="block h-auto w-full"
                  loading="lazy"
                />
              ) : isNatural ? (
                <img
                  src={resolveMediaUrl(img.url)}
                  alt={img.caption || `${sectionTitle} visual ${idx + 1}`}
                  className="cover-zoom-img block h-auto w-full object-contain"
                  loading="lazy"
                />
              ) : (
                <img
                  src={resolveMediaUrl(img.url)}
                  alt={img.caption || `${sectionTitle} visual ${idx + 1}`}
                  className="cover-zoom-img h-full w-full object-cover"
                  loading="lazy"
                />
              )}
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 z-20 inline-flex rounded-full bg-white/95 px-3 py-1 font-sans text-[11px] font-medium text-[#0B0D12] shadow-xs backdrop-blur-sm"
              >
                {enlargeLabel}
              </span>
            </div>
            {img.caption && <p className={captionClass}>{img.caption}</p>}
          </button>
        )
      })}
    </div>
  )
}

export default function CaseStudyPage() {
  const project = useLoaderData() as ProjectDetail | null
  const [theme] = useUnifiedThemeMode()
  const [lang] = useSiteLanguage()
  const isDark = theme === 'dark'

  usePageMeta(
    project ? `${project.name} | Mahesa Alghifari` : pickLang(lang, NOT_FOUND_COPY.metaTitle),
    project?.overview,
    { ogImage: project?.coverImageUrl || project?.overviewImageUrl },
  )

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const lastTriggerRef = useRef<HTMLElement | null>(null)

  const isMarketing = project?.category === 'Performance Marketing'

  const displaySections = useMemo<CaseStudySection[]>(() => {
    if (!project) return []
    const hasNewStage = project.sections.some(
      (s) => (s.deliverables && s.deliverables.length > 0) || NEW_PROCESS_KEYS.has(s.sectionKey),
    )
    return hasNewStage
      ? project.sections.filter((s) => !LEGACY_SECTION_KEYS.has(s.sectionKey))
      : project.sections
  }, [project])

  const lightboxPhotos = useMemo<LightboxPhoto[]>(() => {
    if (!project) return []
    const list: LightboxPhoto[] = []

    const overviewVisualUrl = project.overviewImageUrl?.trim() || project.coverImageUrl?.trim() || ''
    if (overviewVisualUrl && !project.videoUrl) {
      list.push({
        id: 'overview-hero',
        tag: '01 / OVERVIEW',
        title: project.overviewTitle?.trim() || project.name,
        url: overviewVisualUrl,
        caption: project.overview,
      })
    }

    for (const sec of displaySections) {
      const stageImgs = sec.galleryColumns ? (sec.images ?? []) : (sec.images ?? []).slice(0, 4)
      stageImgs.forEach((img, idx) => {
        list.push({
          id: `${sec.sectionLabel}-${idx}`,
          tag: sec.sectionLabel,
          title: sec.heading,
          url: img.url,
          caption: img.caption,
        })
      })
    }
    return list
  }, [project, displaySections])

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus()
    })
  }, [])

  useEffect(() => {
    if (lightboxIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus()
    })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeLightbox()
      } else if (event.key === 'ArrowLeft' && lightboxPhotos.length > 1) {
        event.preventDefault()
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length,
        )
      } else if (event.key === 'ArrowRight' && lightboxPhotos.length > 1) {
        event.preventDefault()
        setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % lightboxPhotos.length))
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxIndex, lightboxPhotos.length, closeLightbox])

  if (!project) {
    return <NotFoundPage />
  }

  const liveUrl = safeExternalHttpUrl(project.liveUrl)
  const repoUrl = safeExternalHttpUrl(project.repoUrl)
  const hasTimeline = Boolean(project.timeline && project.timeline.trim())
  const scopePill = project.scopeLabel?.trim() || project.services.split(',')[0]?.trim() || project.category
  const overviewHeading = project.overviewTitle?.trim() || project.name
  const overviewRightText =
    overviewHeading.toLowerCase() === project.overview.trim().toLowerCase()
      ? `Built for ${project.industry.toLowerCase()}: ${project.services}.`
      : project.overview

  const overviewVisualUrl = project.overviewImageUrl?.trim() || project.coverImageUrl?.trim() || null
  const hasAnyStageImages = displaySections.some((sec) => (sec.images?.length ?? 0) > 0)

  const splitMetricsBeforeLastStage = displaySections.length >= 4
  const leadingSections = splitMetricsBeforeLastStage ? displaySections.slice(0, -1) : displaySections
  const finalSection = splitMetricsBeforeLastStage ? displaySections[displaySections.length - 1] : null

  const metricsColsClass =
    project.metrics.length >= 4
      ? 'md:grid-cols-2 lg:grid-cols-4'
      : project.metrics.length === 2
        ? 'md:grid-cols-2'
        : 'md:grid-cols-3'

  function openLightboxById(targetId: string) {
    lastTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const idx = lightboxPhotos.findIndex((item) => item.id === targetId)
    if (idx !== -1) {
      setLightboxIndex(idx)
    }
  }

  function renderStageSection(section: CaseStudySection) {
    const deliverables = section.deliverables ?? []
    const stageImages = section.galleryColumns
      ? (section.images ?? [])
      : (section.images ?? []).slice(0, 4)

    return (
      <article key={section.sectionKey} id={`step-${section.sectionKey}`} className="scroll-mt-28 space-y-6">
        <CaseStudySectionHeader
          eyebrow={section.sectionLabel}
          title={section.heading}
          description={section.isNotice ? undefined : section.text}
          noticeText={section.isNotice ? section.text : undefined}
          dark={isDark}
          rightSlot={
            deliverables.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                {deliverables.map((item) => (
                  <span
                    key={item}
                    className={`inline-flex items-center rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium ${
                      isDark
                        ? 'border-white/12 bg-white/[0.06] text-zinc-200'
                        : 'border-zinc-200/80 bg-white text-[#0B0D12]'
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            ) : undefined
          }
        />

        <StageImageGrid
          images={stageImages}
          sectionTitle={section.heading}
          sectionLabel={section.sectionLabel}
          projectName={project?.name ?? ''}
          dark={isDark}
          enlargeLabel={pickLang(lang, CASE_STUDY_COPY.clickToEnlarge)}
          galleryColumns={section.galleryColumns}
          onSelect={openLightboxById}
        />
      </article>
    )
  }

  function renderOutcomesBlock() {
    if (!project || project.metrics.length === 0) return null
    const useDarkCard = isDark || Boolean(isMarketing)
    return (
      <section
        id="outcomes"
        aria-labelledby="outcomes-heading"
        className={`space-y-8 rounded-3xl p-7 sm:p-10 ${
          useDarkCard
            ? 'surface-dark border border-white/10 bg-[#08090C] text-white'
            : 'border border-zinc-200/80 bg-white text-[#0B0D12] shadow-xs'
        }`}
      >
        <CaseStudySectionHeader
          eyebrow={pickLang(lang, CASE_STUDY_COPY.outcomes.eyebrow)}
          title={
            isMarketing
              ? pickLang(lang, CASE_STUDY_COPY.outcomes.marketingTitle)
              : pickLang(lang, CASE_STUDY_COPY.outcomes.defaultTitle)
          }
          titleId="outcomes-heading"
          dark={useDarkCard}
          rightSlot={
            <span
              className={`inline-flex items-center rounded-full px-3.5 py-1.5 font-sans text-xs font-medium ${
                useDarkCard ? 'bg-white/10 text-[#93C5FD]' : 'bg-[#245bdb]/10 text-[#245bdb]'
              }`}
            >
              {project.isFictional
                ? pickLang(lang, CASE_STUDY_COPY.outcomes.sampleBadge)
                : pickLang(lang, CASE_STUDY_COPY.outcomes.verifiedBadge)}
            </span>
          }
        />

        <div className={`grid grid-cols-1 gap-4 ${metricsColsClass}`}>
          {project.metrics.map((metric, idx) => (
            <div
              key={`${metric.label}-${idx}`}
              className={`rounded-2xl p-6 text-center sm:p-8 ${
                useDarkCard ? 'bg-white/[0.06] text-white' : 'bg-[#F4F8FD] text-[#0B0D12]'
              }`}
            >
              <p
                className={`font-display text-3xl font-extrabold tracking-[-0.025em] tabular-nums sm:text-4xl ${
                  useDarkCard ? 'text-white' : 'text-[#245bdb]'
                }`}
              >
                {metric.value}
              </p>
              <p className={`mt-2 font-sans text-sm font-medium ${useDarkCard ? 'text-white/90' : 'text-[#0B0D12]'}`}>
                {metric.label}
              </p>
              {metric.detail && (
                <p
                  className={`mt-2 font-sans text-xs leading-relaxed font-light ${
                    useDarkCard ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  {metric.detail}
                </p>
              )}
            </div>
          ))}
        </div>

        {project.isFictional && (
          <p className={`text-left font-sans text-xs font-light ${useDarkCard ? 'text-zinc-400' : 'text-zinc-500'}`}>
            {pickLang(lang, CASE_STUDY_COPY.outcomes.fictionalNote)}
          </p>
        )}
      </section>
    )
  }

  const activeLightbox =
    lightboxIndex !== null && lightboxPhotos[lightboxIndex] ? lightboxPhotos[lightboxIndex] : null

  return (
    <div className={`transition-colors duration-300 ${isDark ? 'bg-[#07090E] text-white' : 'bg-[#F4F8FD] text-[#0B0D12]'}`}>
      <ReadingProgressBar />

      {/* 1. Split Hero (Adapts to Global Light/Dark Theme) */}
      <section
        className={`relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 ${
          isDark
            ? 'surface-dark bg-[#08090C] text-white'
            : 'bg-gradient-to-b from-[#E5EEF9] via-[#EEF4FA] to-[#F4F8FD] text-[#0B0D12]'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{ background: `radial-gradient(circle, ${isDark ? '#3B82F6' : '#245bdb'} 0%, transparent 70%)` }}
        />

        <div className="shell relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <Link
              to="/"
              className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 font-sans text-xs font-medium transition-colors ${
                isDark
                  ? 'border-white/15 bg-white/[0.05] text-white/85 hover:border-white/30 hover:text-white'
                  : 'border-zinc-300/80 bg-white/80 text-[#0B0D12] hover:border-[#245bdb] hover:text-[#245bdb]'
              }`}
            >
              <span aria-hidden="true">←</span>
              <span>{pickLang(lang, CASE_STUDY_COPY.backToWork)}</span>
            </Link>

            <div>
              <span
                className={`inline-flex rounded-full border px-4 py-1.5 font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
                  isDark
                    ? 'border-white/12 bg-white/[0.06] text-[#93C5FD]'
                    : 'border-[#245bdb]/20 bg-white/80 text-[#245bdb]'
                }`}
              >
                {project.isFictional
                  ? `${project.category} · ${pickLang(lang, CASE_STUDY_COPY.conceptShowcase)}`
                  : project.category}
              </span>
            </div>

            <div className="space-y-3">
              <h1
                className={`font-display text-[clamp(30px,5vw,60px)] leading-[1.04] font-extrabold tracking-[-0.035em] ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                {project.name}
              </h1>
              <div>
                <span
                  className={`inline-flex rounded-full px-3.5 py-1 font-sans text-xs font-medium ${
                    isDark ? 'bg-[#3B82F6]/20 text-[#93C5FD]' : 'bg-[#245bdb]/10 text-[#245bdb]'
                  }`}
                >
                  {scopePill}
                </span>
              </div>
            </div>

            <p
              className={`font-sans text-base leading-[1.7] font-light sm:text-lg ${
                isDark ? 'text-zinc-300' : 'text-zinc-600'
              }`}
            >
              {project.overview}
            </p>

            {!isMarketing && (liveUrl || repoUrl) && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn-lift inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 font-sans text-xs font-semibold text-white transition-colors ${
                      isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                    }`}
                  >
                    <span>{pickLang(lang, CASE_STUDY_COPY.visitLiveSite)}</span>
                    <ArrowIcon />
                  </a>
                )}
                {repoUrl && (
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-3 font-sans text-xs font-medium transition-colors ${
                      isDark
                        ? 'border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]'
                        : 'border-zinc-300 bg-white text-[#0B0D12] hover:border-[#0B0D12]'
                    }`}
                  >
                    <span>{pickLang(lang, CASE_STUDY_COPY.viewRepository)}</span>
                    <ArrowIcon />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div
              className={`w-full overflow-hidden rounded-3xl border text-[#0B0D12] shadow-2xl [&_.project-visual]:!h-full [&_.project-visual]:!w-full ${
                isDark ? 'border-white/12' : 'border-zinc-200/80'
              } ${
                project.coverImageUrl ? 'aspect-[16/9]' : 'min-h-[250px] sm:aspect-[16/9] sm:min-h-0'
              }`}
            >
              <ProjectVisual project={project} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Project Info Bar */}
      <section className="shell pt-10 sm:pt-14">
        <dl
          className={`grid w-full grid-cols-1 divide-y rounded-2xl border shadow-2xs xs:grid-cols-2 xs:divide-y-0 md:divide-x ${
            isDark
              ? 'divide-white/10 border-white/10 bg-[#0E131D]'
              : 'divide-zinc-200/70 border-zinc-200/80 bg-white'
          } ${hasTimeline ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}
        >
          <div className="flex flex-col items-center justify-center px-5 py-6 text-center md:px-6 md:py-8">
            <dt className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              {pickLang(lang, CASE_STUDY_COPY.info.client)}
            </dt>
            <dd className={`mt-1.5 font-display text-sm font-bold sm:text-base ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
              {project.clientName || project.industry}
            </dd>
          </div>
          <div className="flex flex-col items-center justify-center px-5 py-6 text-center md:px-6 md:py-8">
            <dt className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              {pickLang(lang, CASE_STUDY_COPY.info.industry)}
            </dt>
            <dd className={`mt-1.5 font-display text-sm font-bold sm:text-base ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
              {project.industry}
            </dd>
          </div>
          <div className="flex flex-col items-center justify-center px-5 py-6 text-center md:px-6 md:py-8">
            <dt className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              {pickLang(lang, CASE_STUDY_COPY.info.services)}
            </dt>
            <dd className={`mt-1.5 font-display text-sm font-bold sm:text-base ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
              {project.services}
            </dd>
          </div>
          {hasTimeline && (
            <div className="flex flex-col items-center justify-center px-5 py-6 text-center md:px-6 md:py-8">
              <dt className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                {pickLang(lang, CASE_STUDY_COPY.info.timeline)}
              </dt>
              <dd className={`mt-1.5 font-display text-sm font-bold sm:text-base ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                {project.timeline}
              </dd>
            </div>
          )}
        </dl>
      </section>

      {/* 3. 01 / OVERVIEW + Merged Tech Stack */}
      <section id="overview" className="shell space-y-10 py-14 sm:py-20">
        <CaseStudySectionHeader
          eyebrow={pickLang(lang, CASE_STUDY_COPY.overviewTag)}
          title={overviewHeading}
          dark={isDark}
          rightSlot={
            <p
              className={`max-w-md text-left font-sans text-sm leading-[1.65] font-light sm:text-base ${
                isDark ? 'text-zinc-300' : 'text-zinc-600'
              }`}
            >
              {overviewRightText}
            </p>
          }
        />

        {project.videoUrl ? (
          <div
            className={`aspect-[16/9] w-full overflow-hidden rounded-3xl border bg-black shadow-[0_20px_50px_-24px_rgba(11,13,18,0.16)] ${
              isDark ? 'border-white/10' : 'border-zinc-200/80'
            }`}
          >
            <video
              src={resolveMediaUrl(project.videoUrl)}
              poster={project.coverImageUrl ? resolveMediaUrl(project.coverImageUrl) : undefined}
              controls
              playsInline
              preload="metadata"
              aria-label={`${project.name} video overview`}
              className="block h-full w-full bg-black object-contain"
            />
          </div>
        ) : overviewVisualUrl ? (
          <button
            type="button"
            onClick={() => openLightboxById('overview-hero')}
            aria-label={`Enlarge ${project.name} overview visual`}
            className={`group relative block aspect-[16/9] w-full overflow-hidden rounded-3xl border text-left shadow-[0_20px_50px_-24px_rgba(11,13,18,0.16)] ${
              isDark ? 'border-white/10 bg-[#0E131D]' : 'border-zinc-200/80 bg-white'
            }`}
          >
            <ProjectMockupFrame
              imageUrl={overviewVisualUrl}
              alt={`${project.name} overview`}
              style={project.mockupStyle ?? 'none'}
              projectName={project.name}
              mockupFit={project.mockupFit}
              backdropText={project.backdropText}
              backdropMetaLeft={project.backdropMetaLeft}
              backdropMetaRight={project.backdropMetaRight}
              variant="overview"
            />
            <span
              aria-hidden="true"
              className="absolute top-4 right-4 z-20 inline-flex rounded-full bg-white/95 px-3.5 py-1.5 font-sans text-[11px] font-medium text-[#0B0D12] shadow-xs backdrop-blur-sm"
            >
              {pickLang(lang, CASE_STUDY_COPY.clickToEnlarge)}
            </span>
          </button>
        ) : (
          <div
            className={`min-h-[260px] w-full overflow-hidden rounded-3xl border text-[#0B0D12] shadow-[0_20px_50px_-24px_rgba(11,13,18,0.16)] sm:aspect-[16/9] sm:min-h-0 [&_.project-visual]:!h-full [&_.project-visual]:!w-full ${
              isDark ? 'border-white/10' : 'border-zinc-200/80'
            }`}
          >
            <ProjectVisual project={project} large />
          </div>
        )}

        {project.stackKeys.length > 0 && (
          <div
            id="stack"
            className={`space-y-8 border-t pt-8 sm:pt-10 ${isDark ? 'border-white/10' : 'border-zinc-200/80'}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3
                className={`inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${isDark ? 'bg-[#3B82F6]' : 'bg-[#245bdb]'}`}
                  aria-hidden="true"
                />
                <span>
                  {isMarketing
                    ? pickLang(lang, CASE_STUDY_COPY.toolsPlatforms)
                    : pickLang(lang, CASE_STUDY_COPY.techStack)}
                </span>
              </h3>
              <span className={`font-sans text-xs font-normal ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                {project.stackKeys.length} {pickLang(lang, CASE_STUDY_COPY.coreToolsSuffix)}
              </span>
            </div>
            <div className="mx-auto grid max-w-4xl grid-cols-2 justify-items-center gap-6 xs:grid-cols-3 sm:grid-cols-[repeat(auto-fit,minmax(120px,1fr))]">
              {project.stackKeys.map((key) => (
                <StackLogoBadge key={key} stackKey={key} variant="minimal" dark={isDark} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Optional Design System: Chromatic Palette & Typography Specimen */}
      {((project.brandPalette && project.brandPalette.length > 0) ||
        (project.typographyNotes && project.typographyNotes.length > 0)) && (
        <section
          aria-labelledby="design-system-heading"
          className={`shell space-y-10 border-t py-14 sm:py-20 ${
            isDark ? 'border-white/10' : 'border-zinc-200/80'
          }`}
        >
          <CaseStudySectionHeader
            eyebrow={pickLang(lang, CASE_STUDY_COPY.designSystem.eyebrow)}
            title={pickLang(lang, CASE_STUDY_COPY.designSystem.title)}
            titleId="design-system-heading"
            dark={isDark}
            rightSlot={
              <p
                className={`max-w-md text-left font-sans text-sm leading-[1.65] font-light sm:text-base ${
                  isDark ? 'text-zinc-300' : 'text-zinc-600'
                }`}
              >
                {pickLang(lang, CASE_STUDY_COPY.designSystem.desc)}
              </p>
            }
          />

          {project.brandPalette && project.brandPalette.length > 0 && (() => {
            const primarySwatch = project.brandPalette[0]
            const secondarySwatches = project.brandPalette.slice(1)

            const resolveCardTone = (hex: string, darkText?: boolean) => {
              const lum = getHexLuminance(hex)
              const useDarkText = typeof darkText === 'boolean' ? darkText : lum !== null && lum > 0.65
              const needsLightBorder = !isDark && lum !== null && lum > 0.78
              const needsDarkBorder = isDark && lum !== null && lum < 0.16
              const borderClass = needsLightBorder
                ? 'border border-zinc-200/90'
                : needsDarkBorder
                  ? 'border border-white/15'
                  : 'border border-transparent'
              const textClass = useDarkText ? 'text-[#0B0D12]' : 'text-white'
              return { borderClass, textClass }
            }

            const primaryTone = resolveCardTone(primarySwatch.hex, primarySwatch.darkText)

            return (
              <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
                <div
                  className={`flex min-h-[190px] flex-col justify-between rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-0.5 sm:p-6 lg:col-span-5 lg:min-h-[252px] ${primaryTone.borderClass} ${primaryTone.textClass}`}
                  style={{ backgroundColor: primarySwatch.hex }}
                >
                  <div className="flex items-start justify-end">
                    <span className="text-right font-display text-sm font-bold tracking-tight sm:text-base">
                      {primarySwatch.name}
                    </span>
                  </div>
                  <div className="space-y-1 text-left">
                    <p className="font-sans text-xs font-semibold tracking-[0.06em] uppercase tabular-nums">
                      {primarySwatch.hex.toUpperCase()}
                    </p>
                    <p className="font-sans text-[11px] font-medium opacity-85 tabular-nums">
                      {hexToRgbLabel(primarySwatch.hex)}
                    </p>
                    <p className="pt-0.5 font-sans text-xs font-light opacity-80">
                      {primarySwatch.role}
                    </p>
                  </div>
                </div>

                {secondarySwatches.length > 0 && (
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
                    {secondarySwatches.map((swatch) => {
                      const tone = resolveCardTone(swatch.hex, swatch.darkText)
                      return (
                        <div
                          key={`${swatch.name}-${swatch.hex}`}
                          className={`flex min-h-[118px] flex-col justify-between rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-0.5 sm:p-5 ${tone.borderClass} ${tone.textClass}`}
                          style={{ backgroundColor: swatch.hex }}
                        >
                          <div className="flex items-start justify-end">
                            <span className="text-right font-display text-sm font-bold tracking-tight">
                              {swatch.name}
                            </span>
                          </div>
                          <div className="space-y-0.5 text-left">
                            <p className="font-sans text-xs font-semibold tracking-[0.06em] uppercase tabular-nums">
                              {swatch.hex.toUpperCase()}
                            </p>
                            <p className="font-sans text-[11px] font-medium opacity-80 tabular-nums">
                              {hexToRgbLabel(swatch.hex)}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })()}

          {project.typographyNotes && project.typographyNotes.length > 0 && (() => {
            const primaryFont = project.typographyNotes[0]
            const primaryFontStyle = { fontFamily: getFontFamilyStack(primaryFont.family) }

            return (
              <div
                className={`grid grid-cols-1 gap-6 border-t pt-8 lg:grid-cols-12 lg:items-center ${
                  isDark ? 'border-white/10' : 'border-zinc-200/80'
                }`}
              >
                <div className="space-y-4 lg:col-span-6">
                  <div className="space-y-1.5">
                    <span
                      className={`inline-block font-sans text-[11px] font-semibold tracking-[0.16em] uppercase ${
                        isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
                      }`}
                    >
                      {primaryFont.role}
                    </span>
                    <p
                      style={primaryFontStyle}
                      className={`text-3xl font-bold tracking-tight sm:text-5xl ${
                        isDark ? 'text-white' : 'text-[#0B0D12]'
                      }`}
                    >
                      {primaryFont.family}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span
                      className={`block font-sans text-[10px] font-medium tracking-[0.14em] uppercase ${
                        isDark ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                    >
                      {pickLang(lang, CASE_STUDY_COPY.designSystem.fontSizeScaleLabel)}
                    </span>
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                      {TYPE_SCALE_TOKENS.map((sizeLabel) => (
                        <span
                          key={sizeLabel}
                          className={`font-sans text-xs font-medium tabular-nums sm:text-sm ${
                            isDark ? 'text-zinc-300' : 'text-zinc-700'
                          }`}
                        >
                          {sizeLabel}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-5 lg:col-span-6">
                  <p
                    className={`font-sans text-sm leading-[1.65] font-light sm:text-base ${
                      isDark ? 'text-zinc-300' : 'text-zinc-600'
                    }`}
                  >
                    {primaryFont.sample}
                  </p>

                  <div
                    className={`space-y-1.5 border-t pt-4 ${
                      isDark ? 'border-white/10' : 'border-zinc-200/80'
                    }`}
                  >
                    <span
                      className={`block font-sans text-[10px] font-medium tracking-[0.14em] uppercase ${
                        isDark ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                    >
                      {pickLang(lang, CASE_STUDY_COPY.designSystem.weightSpecimenLabel)}
                    </span>
                    <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                      {TYPE_WEIGHT_SPECIMENS.map((weight) => (
                        <span
                          key={weight.label}
                          style={primaryFontStyle}
                          className={`text-base sm:text-lg ${weight.className} ${
                            isDark ? 'text-white' : 'text-[#0B0D12]'
                          }`}
                        >
                          {weight.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })()}
        </section>
      )}

      {/* 4. 02 / PROCESS */}
      {displaySections.length > 0 && !project.hideProcessSection && project.discipline !== 'Design' && (
        <section
          id="process"
          className={`shell space-y-10 border-t py-14 sm:py-20 ${
            isDark ? 'border-white/10' : 'border-zinc-200/80'
          }`}
        >
          <CaseStudySectionHeader
            eyebrow={pickLang(lang, CASE_STUDY_COPY.process.eyebrow)}
            title={
              isMarketing
                ? pickLang(lang, CASE_STUDY_COPY.process.marketingTitle)
                : pickLang(lang, CASE_STUDY_COPY.process.defaultTitle)
            }
            dark={isDark}
            rightSlot={
              <p
                className={`max-w-md text-left font-sans text-sm leading-[1.65] font-light sm:text-base ${
                  isDark ? 'text-zinc-300' : 'text-zinc-600'
                }`}
              >
                {isMarketing
                  ? pickLang(lang, CASE_STUDY_COPY.process.marketingDesc)
                  : pickLang(lang, CASE_STUDY_COPY.process.defaultDesc)}
              </p>
            }
          />

          <div className="relative mx-auto w-full">
            {displaySections.length > 1 && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 z-0 hidden h-[2px] -translate-y-1/2 overflow-hidden lg:block"
                  style={{
                    left: `${50 / displaySections.length}%`,
                    right: `${50 / displaySections.length}%`,
                  }}
                >
                  <div
                    className={`h-full w-full ${
                      isDark ? 'bg-[#3B82F6]/25' : 'bg-[#245bdb]/20'
                    }`}
                  />
                  <div
                    className={`process-flow-shimmer-x absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent to-transparent ${
                      isDark ? 'via-[#93C5FD]/80' : 'via-[#245bdb]/75'
                    }`}
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[105px] bottom-[105px] left-1/2 z-0 w-[2px] -translate-x-1/2 overflow-hidden lg:hidden"
                >
                  <div
                    className={`h-full w-full ${
                      isDark ? 'bg-[#3B82F6]/25' : 'bg-[#245bdb]/20'
                    }`}
                  />
                  <div
                    className={`process-flow-shimmer-y absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-transparent to-transparent ${
                      isDark ? 'via-[#93C5FD]/80' : 'via-[#245bdb]/75'
                    }`}
                  />
                </div>
              </>
            )}

            <div className="relative z-10 flex flex-col items-center gap-10 lg:grid lg:grid-flow-col lg:auto-cols-fr lg:items-center lg:gap-6">
              {displaySections.map((section, idx) => {
                const stepNum =
                  section.sectionLabel.match(/^\d{2}/)?.[0] ?? String(idx + 3).padStart(2, '0')
                const hasNext = idx < displaySections.length - 1
                return (
                  <div
                    key={section.sectionKey}
                    className="relative flex w-full items-center justify-center"
                  >
                    <a
                      href={`#step-${section.sectionKey}`}
                      className={`group relative z-10 mx-auto flex aspect-square w-[210px] flex-col items-center justify-center rounded-full border p-5 text-center transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-[220px] lg:w-full lg:max-w-[210px] ${
                        isDark
                          ? 'border-white/15 bg-[#0E131D] hover:border-[#3B82F6]/65 hover:shadow-[0_16px_38px_rgba(59,130,246,0.22)] focus-visible:outline-[#3B82F6]'
                          : 'border-zinc-200/90 bg-white hover:border-[#245bdb]/50 hover:shadow-[0_14px_34px_rgba(36,91,219,0.16)] focus-visible:outline-[#245bdb]'
                      }`}
                    >
                      <span
                        className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2.5 font-sans text-[11px] font-bold tracking-[0.14em] tabular-nums ${
                          isDark
                            ? 'bg-[#3B82F6]/15 text-[#93C5FD]'
                            : 'bg-[#245bdb]/10 text-[#245bdb]'
                        }`}
                      >
                        {stepNum}
                      </span>
                      <h3
                        className={`mt-2.5 line-clamp-2 max-w-[152px] font-display text-sm leading-snug font-bold tracking-[-0.015em] transition-colors sm:text-base ${
                          isDark
                            ? 'text-white group-hover:text-[#93C5FD]'
                            : 'text-[#0B0D12] group-hover:text-[#245bdb]'
                        }`}
                      >
                        {section.heading}
                      </h3>
                      <p
                        className={`mt-1.5 line-clamp-2 max-w-[146px] font-sans text-xs leading-[1.45] font-light ${
                          isDark ? 'text-zinc-400' : 'text-zinc-600'
                        }`}
                      >
                        {section.shortSummary?.trim() || section.text}
                      </p>
                      <span
                        aria-hidden="true"
                        className={`mt-2 inline-flex h-5 w-5 items-center justify-center rounded-full font-sans text-[11px] opacity-55 transition-all duration-300 group-hover:translate-y-0.5 group-hover:opacity-100 ${
                          isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
                        }`}
                      >
                        ↓
                      </span>
                    </a>

                    {hasNext && (
                      <>
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute top-1/2 left-[calc(100%+12px)] z-20 hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-sans text-xs font-bold lg:inline-flex ${
                            isDark
                              ? 'border-[#3B82F6]/40 bg-[#08090C] text-[#93C5FD]'
                              : 'border-[#245bdb]/25 bg-[#F4F8FD] text-[#245bdb]'
                          }`}
                        >
                          →
                        </span>
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute top-[calc(100%+8px)] left-1/2 z-20 inline-flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border font-sans text-xs font-bold lg:hidden ${
                            isDark
                              ? 'border-[#3B82F6]/40 bg-[#08090C] text-[#93C5FD]'
                              : 'border-[#245bdb]/25 bg-[#F4F8FD] text-[#245bdb]'
                          }`}
                        >
                          ↓
                        </span>
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5. Process Stages (Option 2 Deliverables) + Measured Impact */}
      {(displaySections.length > 0 || project.metrics.length > 0) && (
        <section
          className={`shell space-y-16 border-t py-14 sm:space-y-20 sm:py-20 ${
            isDark ? 'border-white/10' : 'border-zinc-200/80'
          }`}
        >
          {leadingSections.map(renderStageSection)}

          {renderOutcomesBlock()}

          {finalSection && renderStageSection(finalSection)}
        </section>
      )}

      {/* 6. Legacy Flat Gallery Fallback (if no per-stage images exist) */}
      {!hasAnyStageImages && project.galleryImages.length > 0 && (
        <section
          id="gallery"
          className={`shell space-y-8 border-t py-14 sm:py-20 ${
            isDark ? 'border-white/10' : 'border-zinc-200/80'
          }`}
        >
          <CaseStudySectionHeader
            eyebrow={
              isMarketing
                ? pickLang(lang, CASE_STUDY_COPY.gallery.eyebrowMarketing)
                : pickLang(lang, CASE_STUDY_COPY.gallery.eyebrowDefault)
            }
            title={
              isMarketing
                ? pickLang(lang, CASE_STUDY_COPY.gallery.titleMarketing)
                : pickLang(lang, CASE_STUDY_COPY.gallery.titleDefault)
            }
            dark={isDark}
          />
          <ProjectGallery
            images={project.galleryImages}
            projectName={project.name}
            isMarketing={Boolean(isMarketing)}
          />
        </section>
      )}

      {/* 7. Related Work (Continue Exploring) */}
      {project.related.length > 0 && (
        <section
          aria-labelledby="continue-exploring-heading"
          className={`shell space-y-8 border-t py-14 sm:py-20 ${
            isDark ? 'border-white/10' : 'border-zinc-200/80'
          }`}
        >
          <CaseStudySectionHeader
            eyebrow={pickLang(lang, CASE_STUDY_COPY.related.eyebrow)}
            title={pickLang(lang, CASE_STUDY_COPY.related.title)}
            titleId="continue-exploring-heading"
            dark={isDark}
            rightSlot={
              <Link
                to="/work"
                className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-5 font-sans text-xs font-semibold transition-colors ${
                  isDark
                    ? 'border-white/15 bg-white/[0.06] text-white hover:border-[#3B82F6] hover:text-[#93C5FD]'
                    : 'border-zinc-200 bg-white text-[#0B0D12] hover:border-[#245bdb] hover:text-[#245bdb]'
                }`}
              >
                <span>{pickLang(lang, CASE_STUDY_COPY.related.browseAll)}</span>
                <span aria-hidden="true">→</span>
              </Link>
            }
          />
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2">
            {project.related.map((item) => (
              <ProjectCard key={item.slug} project={item} dark={isDark} />
            ))}
          </div>
        </section>
      )}

      <CtaSection title={pickLang(lang, CASE_STUDY_COPY.ctaTitle)} />

      {/* Lightbox Modal for Stage & Overview Images */}
      {activeLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-lightbox-title"
          className="surface-dark fixed inset-0 z-50 flex items-center justify-center bg-[#08090C]/92 p-4 backdrop-blur-md sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl space-y-5 overflow-y-auto rounded-3xl border border-white/12 bg-[#0F131D] p-5 text-white shadow-2xl sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#3B82F6]/20 px-3 py-1 font-sans text-xs font-medium text-[#93C5FD]">
                  {activeLightbox.tag}
                </span>
                <span className="font-sans text-xs text-zinc-400">
                  {(lightboxIndex ?? 0) + 1} / {lightboxPhotos.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {lightboxPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null ? 0 : (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length,
                        )
                      }
                      aria-label={pickLang(lang, CASE_STUDY_COPY.lightbox.previous)}
                      className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-4 font-sans text-xs font-medium text-white hover:bg-white/[0.14]"
                    >
                      {pickLang(lang, CASE_STUDY_COPY.lightbox.previous)}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % lightboxPhotos.length))
                      }
                      aria-label={pickLang(lang, CASE_STUDY_COPY.lightbox.next)}
                      className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-4 font-sans text-xs font-medium text-white hover:bg-white/[0.14]"
                    >
                      {pickLang(lang, CASE_STUDY_COPY.lightbox.next)}
                    </button>
                  </>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label={pickLang(lang, CASE_STUDY_COPY.lightbox.close)}
                  className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full bg-[#3B82F6] px-4 font-sans text-xs font-semibold text-white hover:bg-[#2563EB]"
                >
                  {pickLang(lang, CASE_STUDY_COPY.lightbox.close)}
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl bg-[#08090C]">
              <img
                src={resolveMediaUrl(activeLightbox.url)}
                alt={activeLightbox.caption || activeLightbox.title}
                className="max-h-[68vh] w-full object-contain"
              />
            </div>

            <div className="space-y-1">
              <h2 id="case-study-lightbox-title" className="font-display text-lg font-bold text-white sm:text-xl">
                {activeLightbox.title}
              </h2>
              {activeLightbox.caption && (
                <p className="font-sans text-sm font-light text-zinc-300">{activeLightbox.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
