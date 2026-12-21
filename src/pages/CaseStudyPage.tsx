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

function StageImageGrid({
  images,
  sectionTitle,
  sectionLabel,
  projectName,
  dark = false,
  enlargeLabel = 'Click to Enlarge',
  onSelect,
}: {
  images: ProjectGalleryImage[]
  sectionTitle: string
  sectionLabel: string
  projectName: string
  dark?: boolean
  enlargeLabel?: string
  onSelect: (imageId: string) => void
}) {
  const count = Math.min(4, images.length)
  if (count === 0) return null

  const visible = images.slice(0, 4)

  const gridClass =
    count === 1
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
          ? `${count > 1 ? 'md:col-span-2' : ''} aspect-auto`
          : isMobile
            ? `${count > 1 ? 'md:col-span-2' : ''} aspect-auto`
            : isNatural
              ? `${isWide && count === 3 ? 'md:col-span-2' : ''} aspect-auto`
              : isWide
                ? `min-h-[230px] sm:aspect-[16/9] sm:min-h-0 ${count === 3 ? 'md:col-span-2' : ''}`
                : 'min-h-[220px] sm:aspect-[4/3] sm:min-h-0'

        const captionClass = dark
          ? 'border-t border-white/10 bg-[#0D111A] px-4 py-3 font-sans text-xs leading-relaxed font-light text-zinc-300'
          : 'border-t border-zinc-100 bg-white px-4 py-3 font-sans text-xs leading-relaxed font-light text-zinc-600'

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
                  className={`mx-auto w-full max-w-[340px] rounded-[2.2rem] border p-2.5 shadow-2xl sm:max-w-[380px] ${
                    dark
                      ? 'border-white/20 bg-[#151821]'
                      : 'border-zinc-800/20 bg-[#18181B]'
                  }`}
                >
                  <img
                    src={resolveMediaUrl(img.url)}
                    alt={img.caption || `${sectionTitle} visual ${idx + 1}`}
                    className="block h-auto w-full rounded-[1.6rem]"
                    loading="lazy"
                  />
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
      const stageImgs = (sec.images ?? []).slice(0, 4)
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
    const stageImages = (section.images ?? []).slice(0, 4)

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

          {project.brandPalette && project.brandPalette.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {project.brandPalette.map((swatch) => (
                <div
                  key={`${swatch.name}-${swatch.hex}`}
                  className={`overflow-hidden rounded-2xl border transition hover:-translate-y-0.5 ${
                    isDark ? 'border-white/12 bg-[#0E131D]' : 'border-zinc-200/80 bg-white'
                  }`}
                >
                  <div
                    className={`flex h-24 items-end justify-between border-b p-4 ${
                      isDark ? 'border-white/10' : 'border-zinc-200/60'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-sans text-[11px] font-semibold tracking-wider uppercase ${
                        swatch.darkText
                          ? 'bg-black/10 text-[#0B0D12]'
                          : 'bg-white/15 text-white'
                      }`}
                    >
                      {swatch.hex}
                    </span>
                  </div>
                  <div className="space-y-1 p-4">
                    <p
                      className={`font-display text-sm font-bold ${
                        isDark ? 'text-white' : 'text-[#0B0D12]'
                      }`}
                    >
                      {swatch.name}
                    </p>
                    <p
                      className={`font-sans text-xs font-light ${
                        isDark ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      {swatch.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {project.typographyNotes && project.typographyNotes.length > 0 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.typographyNotes.map((item) => {
                const isMono = item.family.toLowerCase().includes('mono')
                const isSerif = item.family.toLowerCase().includes('garamond')
                return (
                  <div
                    key={item.family}
                    className={`space-y-3 rounded-2xl border p-5 sm:p-6 ${
                      isDark ? 'border-white/10 bg-[#0E131D]' : 'border-zinc-200/80 bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-display text-sm font-bold ${
                          isDark ? 'text-white' : 'text-[#0B0D12]'
                        }`}
                      >
                        {item.family}
                      </span>
                      <span
                        className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
                          isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
                        }`}
                      >
                        {item.role}
                      </span>
                    </div>
                    <p
                      className={`text-lg leading-snug sm:text-xl ${
                        isMono
                          ? 'font-mono text-sm sm:text-base'
                          : isSerif
                            ? 'font-serif italic'
                            : 'font-display font-medium'
                      } ${isDark ? 'text-zinc-200' : 'text-zinc-800'}`}
                    >
                      {item.sample}
                    </p>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      )}

      {/* 4. 02 / PROCESS */}
      {displaySections.length > 0 && (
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {displaySections.map((section, idx) => {
              const stepNum =
                section.sectionLabel.match(/^\d{2}/)?.[0] ?? String(idx + 3).padStart(2, '0')
              return (
                <a
                  key={section.sectionKey}
                  href={`#step-${section.sectionKey}`}
                  className={`group flex flex-col justify-between rounded-2xl border p-6 transition hover:-translate-y-0.5 hover:shadow-sm ${
                    isDark
                      ? 'border-white/10 bg-[#0E131D] hover:border-[#3B82F6]/45'
                      : 'border-zinc-200/80 bg-white hover:border-[#245bdb]/35'
                  }`}
                >
                  <div>
                    <span
                      className={`font-sans text-xs font-semibold tracking-[0.16em] tabular-nums ${
                        isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
                      }`}
                    >
                      {stepNum}
                    </span>
                    <h3
                      className={`mt-3 font-display text-lg leading-[1.25] font-bold tracking-[-0.015em] transition-colors ${
                        isDark
                          ? 'text-white group-hover:text-[#93C5FD]'
                          : 'text-[#0B0D12] group-hover:text-[#245bdb]'
                      }`}
                    >
                      {section.heading}
                    </h3>
                    <p
                      className={`mt-1.5 line-clamp-2 font-sans text-sm leading-[1.6] font-light ${
                        isDark ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      {section.shortSummary?.trim() || section.text}
                    </p>
                  </div>
                </a>
              )
            })}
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
