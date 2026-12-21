import { type MouseEvent, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Reveal } from '@/components/ui/Reveal'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import {
  ABOUT_SNAPSHOT,
  DISCIPLINE_PILLARS,
  getVisibleWorkProjects,
  HIGHLIGHT_STATEMENTS,
} from '@/data/portfolioExtended'
import { getDisciplineLabel, HOME_COPY, SHARED_COPY } from '@/data/translations'
import type { Project, ProjectDiscipline, SiteSettings } from '@/types'
import { pickLang, useSiteLanguage } from '@/utils/siteLanguage'
import { AboutPortraitStage, type ExposureMode } from './AboutPortraitStage'
import { PageBackdrop } from './PageBackdrop'
import { PartnerLogosStrip } from './PartnerLogosStrip'
import {
  DisciplineIcon,
  IconArrowUpRight,
  IconCode,
  IconPenTool,
} from './PortfolioIcons'
import { PrototypeContactSection } from './PrototypeContactSection'
import { PrototypeExperienceTimeline } from './PrototypeExperienceTimeline'
import { SectionOrnaments } from './SectionOrnaments'
import { UnifiedProjectGrid } from './UnifiedProjectGrid'

const HOME_ALLOWED_DISCIPLINES: ProjectDiscipline[] = ['Design', 'Web Development']
const HOME_DISCIPLINE_PILLARS = DISCIPLINE_PILLARS.filter((pillar) =>
  HOME_ALLOWED_DISCIPLINES.includes(pillar.discipline),
)

interface PrototypeUnifiedPortfolioProps {
  projects: Project[]
  settings: SiteSettings
  theme: 'light' | 'dark'
}

function getBogorTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '--:--'
  }
}

function AnimatedMetricValue({ value }: { value: string }) {
  const prefersReduced = usePrefersReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const match = /^(\d+)(.*)$/.exec(value.trim())
  const target = match ? Number(match[1]) : null
  const suffix = match ? match[2] : ''
  const [displayValue, setDisplayValue] = useState<string>(value)

  useEffect(() => {
    if (prefersReduced || target === null || !ref.current) {
      setDisplayValue(value)
      return
    }

    const node = ref.current
    let rafId = 0
    let started = false

    const startCount = () => {
      if (started) return
      started = true
      const startTime = performance.now()
      const duration = 750

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = Math.round(eased * target)
        setDisplayValue(`${current}${suffix}`)
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step)
        } else {
          setDisplayValue(value)
        }
      }

      rafId = window.requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startCount()
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(node)
    return () => {
      observer.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [prefersReduced, suffix, target, value])

  return <span ref={ref}>{displayValue}</span>
}

export function PrototypeUnifiedPortfolio({ projects, settings, theme }: PrototypeUnifiedPortfolioProps) {
  const isDark = theme === 'dark'
  const [lang] = useSiteLanguage()
  const prefersReduced = usePrefersReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const parallaxRafRef = useRef<number>(0)
  const [wibTime, setWibTime] = useState(getBogorTime)
  const [exposureMode, setExposureMode] = useState<ExposureMode>('natural')
  const [openDisciplineCode, setOpenDisciplineCode] = useState<string>('01')
  const [activeHighlightIdx, setActiveHighlightIdx] = useState(0)
  const [highlightLocked, setHighlightLocked] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => setWibTime(getBogorTime()), 30000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (prefersReduced || highlightLocked) return
    const total = HIGHLIGHT_STATEMENTS.lines.length
    if (total <= 1) return
    const id = window.setInterval(() => {
      setActiveHighlightIdx((prev) => (prev + 1) % total)
    }, 3200)
    return () => window.clearInterval(id)
  }, [prefersReduced, highlightLocked])

  useEffect(() => {
    return () => {
      if (parallaxRafRef.current) {
        window.cancelAnimationFrame(parallaxRafRef.current)
      }
    }
  }, [])

  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReduced || !heroRef.current) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const rect = heroRef.current.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    const px = Number((nx * 14).toFixed(2))
    const py = Number((ny * 10).toFixed(2))

    if (parallaxRafRef.current) window.cancelAnimationFrame(parallaxRafRef.current)
    parallaxRafRef.current = window.requestAnimationFrame(() => {
      heroRef.current?.style.setProperty('--hero-px', `${px}px`)
      heroRef.current?.style.setProperty('--hero-py', `${py}px`)
    })
  }

  const handleHeroMouseLeave = () => {
    if (parallaxRafRef.current) window.cancelAnimationFrame(parallaxRafRef.current)
    parallaxRafRef.current = window.requestAnimationFrame(() => {
      heroRef.current?.style.setProperty('--hero-px', '0px')
      heroRef.current?.style.setProperty('--hero-py', '0px')
    })
  }

  const featuredProjects = useMemo(
    () => getVisibleWorkProjects(projects, 'All', 3, HOME_ALLOWED_DISCIPLINES),
    [projects],
  )

  const leftHighlights = ABOUT_SNAPSHOT.highlights.slice(0, 2)
  const rightHighlights = ABOUT_SNAPSHOT.highlights.slice(2, 4)
  const accentText = isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'

  const renderHighlightColumn = (items: typeof leftHighlights, side: 'left' | 'right') => {
    const isLeft = side === 'left'
    return (
      <div
        className={`divide-y lg:col-span-4 ${
          isLeft ? 'lg:order-1 lg:text-right' : 'lg:order-3 lg:text-left'
        } ${isDark ? 'divide-white/10' : 'divide-zinc-200/80'}`}
      >
        {items.map((item) => {
          const localizedHighlight = lang === 'id' ? HOME_COPY.about.highlights[item.label] : undefined
          const displayLabel = localizedHighlight?.label ?? item.label
          const displayValue = localizedHighlight?.value ?? item.value
          const displayNote = localizedHighlight?.note ?? item.note
          return (
            <div key={item.label} className="space-y-1.5 py-6 first:pt-0 last:pb-0">
              <div className={`flex items-center gap-3 ${isLeft ? 'justify-end' : 'justify-start'}`}>
                {!isLeft && (
                  <span
                    aria-hidden="true"
                    className={`inline-block h-px w-8 ${isDark ? 'bg-[#3B82F6]' : 'bg-[#245bdb]'}`}
                  />
                )}
                <span
                  className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                    isDark ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  {displayLabel}
                </span>
                {isLeft && (
                  <span
                    aria-hidden="true"
                    className={`inline-block h-px w-8 ${isDark ? 'bg-[#3B82F6]' : 'bg-[#245bdb]'}`}
                  />
                )}
              </div>
              <p
                className={`font-display text-2xl font-extrabold tracking-tight sm:text-3xl ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                <AnimatedMetricValue value={displayValue} />
              </p>
              <p className={`font-sans text-xs font-normal ${accentText}`}>{displayNote}</p>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div
      className={`relative overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#08090C] text-[#F4F4F5]' : 'bg-[#F4F8FD] text-[#0B0D12]'
      }`}
    >
      {/* Single Continuous Full-Page Backdrop */}
      <PageBackdrop theme={theme} />

      {/* 1. Hero Section */}
      <section
        ref={heroRef}
        id="hero"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative z-10 flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-transparent pt-20 pb-6 lg:pt-28 lg:pb-10"
      >
        <div
          aria-hidden="true"
          style={{
            transform: 'translate3d(calc(var(--hero-px, 0px) * 1.4), calc(var(--hero-py, 0px) * 1.4), 0)',
          }}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ease-out"
        >
          <svg
            viewBox="0 0 600 600"
            className={`h-[420px] w-[420px] sm:h-[540px] sm:w-[540px] ${
              isDark ? 'text-[#3B82F6]/22' : 'text-[#245bdb]/18'
            }`}
            fill="none"
          >
            <circle cx="300" cy="300" r="240" stroke="currentColor" strokeWidth="1" />
            <circle
              cx="300"
              cy="300"
              r="145"
              stroke="currentColor"
              strokeWidth="1"
              className="animate-radar-ping"
            />
            <g className="animate-reticle-spin">
              <circle
                cx="300"
                cy="300"
                r="175"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeDasharray="6 8"
              />
              <circle cx="300" cy="125" r="4.5" fill="currentColor" />
              <circle cx="300" cy="475" r="3.5" fill="currentColor" opacity="0.75" />
            </g>
            <path d="M60 300H540M300 60V540" stroke="currentColor" strokeWidth="0.5" opacity="0.55" />
          </svg>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 overflow-hidden text-center select-none"
        >
          <p
            style={{
              transform: 'translate3d(calc(var(--hero-px, 0px) * -1), calc(var(--hero-py, 0px) * -1), 0)',
            }}
            className={`font-display text-[clamp(64px,21vw,290px)] font-extrabold tracking-[-0.06em] leading-[0.84] transition-transform duration-300 ease-out ${
              isDark ? 'text-white/[0.04]' : 'text-[#0B0D12]/[0.05]'
            }`}
          >
            MAHESA.
          </p>
        </div>

        <div
          style={{ animationDelay: '40ms' }}
          className="animate-hero-in shell relative z-10 hidden flex-wrap items-center justify-between gap-3 lg:flex"
        >
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: getDisciplineLabel(lang, 'Design'), Icon: IconPenTool },
              { label: 'Web Developer', Icon: IconCode },
            ].map(({ label, Icon }) => (
              <span
                key={label}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium backdrop-blur-sm ${
                  isDark
                    ? 'border-white/12 bg-[#101218]/90 text-white'
                    : 'border-zinc-200/90 bg-white/85 text-[#0B0D12]'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${accentText}`} />
                <span>{label}</span>
              </span>
            ))}
          </div>

          <span
            className={`rounded-full border px-3.5 py-1.5 font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
              isDark
                ? 'border-[#3B82F6]/30 bg-[#101218]/90 text-[#93C5FD]'
                : 'border-[#245bdb]/25 bg-white/80 text-[#245bdb]'
            }`}
          >
            {lang === 'id' ? '00 / Portofolio · 2026' : '00 / Portfolio · 2026'}
          </span>
        </div>

        <div className="shell relative z-10 flex flex-1 flex-col pt-5 pb-4 lg:my-auto lg:block lg:flex-initial lg:py-8">
          <div className="flex flex-1 flex-col lg:grid lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="flex flex-1 flex-col gap-3 text-center lg:col-span-8 lg:block lg:space-y-6 lg:text-left">
              <p
                style={{ animationDelay: '110ms' }}
                className={`animate-hero-in font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}
              >
                {pickLang(lang, HOME_COPY.hero.eyebrow)}
              </p>
              <h1
                className={`font-display text-[clamp(34px,8.6vw,54px)] tracking-[-0.01em] leading-[1.06] uppercase lg:text-[clamp(44px,7.5vw,96px)] lg:tracking-[-0.025em] lg:leading-[0.98] ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                <span className="block overflow-hidden">
                  <span style={{ animationDelay: '150ms' }} className="animate-word-rise font-light">
                    {pickLang(lang, HOME_COPY.hero.headlineLight)}
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span
                    style={{ animationDelay: '250ms' }}
                    className={`animate-word-rise animate-text-shimmer bg-clip-text font-extrabold text-transparent ${
                      isDark
                        ? 'bg-gradient-to-r from-white via-[#93C5FD] to-white'
                        : 'bg-gradient-to-r from-[#0B0D12] via-[#245bdb] to-[#0B0D12]'
                    }`}
                  >
                    {pickLang(lang, HOME_COPY.hero.headlineBold)}
                  </span>
                </span>
              </h1>

              {/* Mobile-only compact bio + portrait merged into Hero */}
              <p
                style={{ animationDelay: '220ms' }}
                className={`animate-hero-in mx-auto max-w-md font-sans text-sm leading-relaxed font-light lg:mx-0 lg:hidden ${
                  isDark ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                {pickLang(lang, HOME_COPY.hero.mobileBio)}
              </p>

              <div style={{ animationDelay: '260ms' }} className="animate-hero-in my-auto py-2 lg:hidden">
                <AboutPortraitStage
                  compact
                  isDark={isDark}
                  exposureMode={exposureMode}
                  onChangeExposure={setExposureMode}
                />
              </div>

              <div
                style={{ animationDelay: '300ms' }}
                className="animate-hero-in mt-auto flex flex-col items-center justify-center gap-2.5 pt-2 lg:mt-0 lg:flex-row lg:flex-wrap lg:justify-start lg:gap-3 lg:pt-2"
              >
                <button
                  type="button"
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`cta-sheen inline-flex min-h-11 w-full max-w-[230px] cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 lg:w-auto lg:max-w-none ${
                    isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB] hover:shadow-[0_10px_24px_-8px_rgba(59,130,246,0.55)]' : 'bg-[#0B0D12] hover:bg-[#245bdb] hover:shadow-[0_10px_24px_-8px_rgba(36,91,219,0.4)]'
                  }`}
                >
                  <span>{pickLang(lang, HOME_COPY.hero.viewProjects)}</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <Link
                  to="/about"
                  className={`inline-flex min-h-11 w-full max-w-[230px] items-center justify-center gap-1.5 rounded-full border px-5 py-3 font-sans text-xs font-semibold transition-colors lg:hidden lg:w-auto lg:max-w-none ${
                    isDark
                      ? 'border-white/20 bg-white/[0.04] text-[#93C5FD] hover:border-[#3B82F6]'
                      : 'border-zinc-300 bg-white/85 text-[#245bdb] hover:border-[#245bdb]'
                  }`}
                >
                  <span>{pickLang(lang, HOME_COPY.hero.fullProfileCta)}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`hidden min-h-11 items-center gap-2 rounded-full border px-6 py-3 font-sans text-xs font-medium transition-colors lg:inline-flex ${
                    isDark
                      ? 'border-white/20 bg-white/[0.04] text-white hover:border-white/40'
                      : 'border-zinc-300 bg-white/85 text-[#0B0D12] hover:border-[#0B0D12]'
                  }`}
                >
                  <span>{pickLang(lang, HOME_COPY.hero.aboutMahesa)}</span>
                </button>
              </div>
            </div>

            <div
              style={{ animationDelay: '260ms' }}
              className="animate-hero-in hidden space-y-2.5 lg:col-span-4 lg:block lg:text-right"
            >
              <p
                className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                {pickLang(lang, HOME_COPY.hero.metaSub)}
              </p>
              <p className={`font-display text-xl tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-extrabold">2020 – 2026</span>
                <span className="font-light"> · {pickLang(lang, HOME_COPY.hero.metaSpan)}</span>
              </p>
            </div>
          </div>
        </div>

        <div
          style={{ animationDelay: '340ms' }}
          className={`animate-hero-in shell relative z-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center font-sans text-[11px] font-medium tracking-[0.2em] uppercase lg:justify-between lg:text-left ${
            isDark ? 'text-zinc-400' : 'text-zinc-500'
          }`}
        >
          <span className={isDark ? 'text-zinc-300' : 'text-[#0B0D12]'}>Bogor · {wibTime} WIB</span>
          <button
            type="button"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className={`animate-scroll-bob hidden cursor-pointer transition-colors lg:inline-flex ${
              isDark ? 'text-[#93C5FD] hover:text-white' : 'text-[#245bdb] hover:text-[#0B0D12]'
            }`}
          >
            {pickLang(lang, HOME_COPY.hero.scrollDown)}
          </button>
        </div>
      </section>

      {/* 1. About (#about: Desktop-Only Classic Symmetric Layout; Mobile Snapshot is merged into Hero) */}
      <section
        id="about"
        className="relative z-10 hidden scroll-mt-24 bg-transparent py-12 sm:py-20 lg:block"
      >
        <div className="shell relative z-10">
          <Reveal delay={0}>
            <div className="mx-auto mb-10 max-w-2xl space-y-3 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                {pickLang(lang, HOME_COPY.about.eyebrow)}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
                  isDark ? 'bg-emerald-500/12 text-emerald-400' : 'bg-emerald-500/10 text-emerald-700'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-emerald-400' : 'bg-emerald-500'}`} />
                {pickLang(lang, SHARED_COPY.status.available)}
              </span>
              <span
                className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                {pickLang(lang, SHARED_COPY.status.openForRoles)}
              </span>
            </div>
            <h2
              className={`font-display text-[clamp(32px,4.4vw,52px)] tracking-[-0.035em] leading-[1.04] ${
                isDark ? 'text-white' : 'text-[#0B0D12]'
              }`}
            >
              <span className="font-light">{pickLang(lang, HOME_COPY.about.headlineLight)}</span>
              <span className="font-extrabold">{pickLang(lang, HOME_COPY.about.headlineBold)}</span>
            </h2>
            <p
              className={`mx-auto max-w-2xl pt-1 font-sans text-sm leading-relaxed font-light sm:text-base ${
                isDark ? 'text-zinc-300' : 'text-zinc-700'
              }`}
            >
              {lang === 'id' ? HOME_COPY.about.studioNote.id : ABOUT_SNAPSHOT.studioNote}
            </p>
          </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Info Flanking Cutout */}
              {renderHighlightColumn(leftHighlights, 'left')}

              {/* Center Cutout Portrait + Targeted Head Reticle */}
              <div className="lg:order-2 lg:col-span-4">
                <AboutPortraitStage
                  isDark={isDark}
                  exposureMode={exposureMode}
                  onChangeExposure={setExposureMode}
                />

                <div className="mt-4 flex justify-center">
                  <Link
                    to="/about"
                    className={`inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-wide underline-offset-4 transition-all hover:gap-2.5 hover:underline ${
                      isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
                    }`}
                  >
                    <span>{pickLang(lang, HOME_COPY.hero.fullProfileCta)}</span>
                  </Link>
                </div>
              </div>

              {/* Right Info Flanking Cutout (Symmetric Mirror) */}
              {renderHighlightColumn(rightHighlights, 'right')}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Craft & Capabilities (#disciplines: Full-Width Centered 3-Column Editorial Disciplines) */}
      <section
        id="disciplines"
        className="relative z-10 scroll-mt-24 bg-transparent py-8 lg:py-12"
      >
        <div className="shell space-y-8 lg:space-y-0">
          <Reveal delay={0}>
            <div className="mx-auto max-w-2xl space-y-2 text-center lg:hidden">
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                {pickLang(lang, HOME_COPY.disciplines.eyebrow)}
              </span>
              <h2 className={`font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-light">{pickLang(lang, HOME_COPY.disciplines.titleLight)}</span>
                <span className="font-extrabold">{pickLang(lang, HOME_COPY.disciplines.titleBold)}</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div
              className={`grid w-full grid-cols-1 divide-y border-y md:grid-cols-3 md:divide-x md:divide-y-0 ${
              isDark ? 'divide-white/10 border-white/10' : 'divide-zinc-200/80 border-zinc-200/80'
            }`}
          >
            {HOME_DISCIPLINE_PILLARS.map((pillar) => {
              const isOpen = openDisciplineCode === pillar.code
              const localizedPillar = lang === 'id' ? HOME_COPY.disciplines.items[pillar.code] : undefined
              const displayTitle = localizedPillar?.title ?? pillar.title
              const displayShortTag = localizedPillar?.shortTag ?? pillar.shortTag
              const displayFocusNote = localizedPillar?.focusNote ?? pillar.focusNote
              return (
                <div
                  key={pillar.code}
                  className="group relative flex flex-col items-center px-5 py-5 text-center transition-transform duration-300 ease-out sm:px-6 md:py-8 md:hover:-translate-y-1 lg:px-8 lg:py-10"
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 left-1/2 hidden h-[2px] w-24 -translate-x-1/2 origin-center scale-x-0 rounded-full transition-transform duration-300 ease-out group-hover:scale-x-100 md:block ${
                      isDark ? 'bg-[#3B82F6] shadow-[0_0_12px_rgba(59,130,246,0.7)]' : 'bg-[#245bdb] shadow-[0_0_10px_rgba(36,91,219,0.45)]'
                    }`}
                  />
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenDisciplineCode((prev) => (prev === pillar.code ? '' : pillar.code))
                    }
                    className="flex w-full flex-col items-center space-y-2.5 text-center md:cursor-default"
                  >
                    <div className="flex w-full items-center justify-between md:justify-center">
                      <span className="h-5 w-5 md:hidden" aria-hidden="true" />
                      <DisciplineIcon
                        discipline={pillar.discipline}
                        className={`h-5 w-5 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6 ${accentText}`}
                      />
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-full font-sans text-sm font-medium md:hidden ${
                          isOpen
                            ? accentText
                            : isDark
                              ? 'text-zinc-400'
                              : 'text-zinc-500'
                        }`}
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </div>

                    <p
                      className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                        isDark ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                    >
                      {pillar.code} · {displayShortTag}
                    </p>

                    <h3
                      className={`font-display text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl ${
                        isDark ? 'text-white' : 'text-[#0B0D12]'
                      }`}
                    >
                      {displayTitle}
                    </h3>
                  </button>

                  <div
                    className={`grid w-full transition-[grid-template-rows,opacity] duration-300 ease-out md:grid-rows-[1fr] md:opacity-100 ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="flex flex-col items-center overflow-hidden">
                      <span
                        aria-hidden="true"
                        className={`my-3 h-px w-10 transition-all duration-300 group-hover:w-16 ${
                          isDark
                            ? 'bg-[#3B82F6]/65 group-hover:bg-[#3B82F6]'
                            : 'bg-[#245bdb]/50 group-hover:bg-[#245bdb]'
                        }`}
                      />

                      <p
                        className={`mx-auto max-w-xs font-sans text-sm leading-relaxed font-light ${
                          isDark ? 'text-zinc-300' : 'text-zinc-600'
                        }`}
                      >
                        {displayFocusNote}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Selected Showcase (#work: Featured 1+2 Layout without Filter Tabs) */}
      <section
        id="work"
        className="relative z-10 scroll-mt-24 bg-transparent py-12 sm:py-20"
      >
        <div className="shell relative z-10">
          <Reveal delay={0}>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
            <div>
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                {pickLang(lang, HOME_COPY.workShowcase.eyebrow)}
              </span>
              <h2
                className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                <span className="font-light">{pickLang(lang, HOME_COPY.workShowcase.titleLight)}</span>
                <span className="font-extrabold">{pickLang(lang, HOME_COPY.workShowcase.titleBold)}</span>
              </h2>
            </div>

            <span
              className={`hidden font-sans text-[11px] font-medium tracking-[0.2em] uppercase sm:inline-block ${
                isDark ? 'text-zinc-400' : 'text-zinc-500'
              }`}
            >
              {pickLang(lang, HOME_COPY.workShowcase.rightLabel)}
            </span>
          </div>
          </Reveal>

          <Reveal delay={80}>
            <UnifiedProjectGrid projects={featuredProjects} isDark={isDark} layout="featured" />

            {projects.length > 0 && (
              <div className="mt-8 flex justify-center sm:mt-10">
                <Link
                  to="/work"
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-6 py-2.5 font-sans text-xs font-semibold transition-colors ${
                    isDark
                      ? 'border-white/15 bg-white/[0.04] text-white hover:border-[#3B82F6] hover:text-[#93C5FD]'
                      : 'border-zinc-300 bg-white/85 text-[#0B0D12] hover:border-[#245bdb] hover:text-[#245bdb]'
                  }`}
                >
                  <span>{pickLang(lang, HOME_COPY.workShowcase.viewAll)}</span>
                </Link>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Partner & Institution Logos Strip */}
      <PartnerLogosStrip theme={theme} />

      {/* 5. Experience (#experience: Center-Line Timeline) */}
      <PrototypeExperienceTimeline theme={theme} />

      {/* 6. Highlights (#highlights: 04 / Craft Manifesto Editorial Split + Principle Index) */}
      <section
        id="highlights"
        className="relative z-10 scroll-mt-24 bg-transparent py-10 sm:py-16"
      >
        <SectionOrnaments variant="highlights" theme={theme} />

        <div className="shell relative z-10 space-y-10">
          <Reveal delay={0}>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="space-y-4 lg:col-span-9">
                <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                  {pickLang(lang, HOME_COPY.highlights.eyebrow)}
                </span>
                <p
                  aria-label={HIGHLIGHT_STATEMENTS.manifesto}
                  className={`font-display text-[clamp(26px,4.5vw,56px)] font-light tracking-[-0.03em] leading-[1.08] ${
                    isDark ? 'text-white' : 'text-[#0B0D12]'
                  }`}
                >
                  {lang === 'id' ? (
                    <>
                      &ldquo;Desain <strong className="font-extrabold">memperkuat</strong> pesan. Kode{' '}
                      <strong className="font-extrabold">menghadirkan</strong> kecepatan. Sistem{' '}
                      <strong className="font-extrabold">membuatnya</strong> terus bertumbuh.&rdquo;
                    </>
                  ) : (
                    <>
                      &ldquo;Design <strong className="font-extrabold">sharpens</strong> the message. Code{' '}
                      <strong className="font-extrabold">delivers</strong> the speed. Systems{' '}
                      <strong className="font-extrabold">make</strong> it scale.&rdquo;
                    </>
                  )}
                </p>
              </div>

              <div className="hidden lg:col-span-3 lg:block lg:text-right">
                <span
                  className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                    isDark ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  {pickLang(lang, HOME_COPY.highlights.philosophyLabel)}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-10 lg:col-start-3">
              {HIGHLIGHT_STATEMENTS.lines.map((line, idx) => {
                const active = activeHighlightIdx === idx
                const localizedLine = HOME_COPY.highlights.lines[idx]
                const lineText = localizedLine ? pickLang(lang, localizedLine) : line.text
                return (
                  <div
                    key={line.tag}
                    onMouseEnter={() => {
                      setHighlightLocked(true)
                      setActiveHighlightIdx(idx)
                    }}
                    onClick={() => {
                      setHighlightLocked(true)
                      setActiveHighlightIdx(idx)
                    }}
                    className={`group relative flex cursor-pointer items-center gap-3.5 rounded-xl px-2 py-3 transition-all duration-300 sm:gap-10 sm:px-4 ${
                      active
                        ? isDark
                          ? 'bg-white/[0.03] sm:translate-x-2'
                          : 'bg-[#245bdb]/[0.04] sm:translate-x-2'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-8 w-0.5 shrink-0 origin-center rounded-full transition-all duration-300 sm:h-10 ${
                        active
                          ? isDark
                            ? 'scale-y-100 bg-[#3B82F6] shadow-[0_0_12px_rgba(59,130,246,0.75)]'
                            : 'scale-y-100 bg-[#245bdb]'
                          : 'scale-y-0 bg-transparent'
                      }`}
                    />
                    <span
                      className={`w-8 shrink-0 font-display text-2xl font-light tracking-tighter transition-colors sm:w-20 sm:text-5xl ${
                        active
                          ? accentText
                          : isDark
                            ? 'text-white/20 group-hover:text-white/45'
                            : 'text-zinc-300 group-hover:text-zinc-500'
                      }`}
                    >
                      {line.tag}
                    </span>

                    <div className="flex flex-1 flex-wrap items-center justify-between gap-2 sm:gap-4">
                      <p
                        className={`font-display text-base tracking-tight transition-colors sm:text-2xl ${
                          active
                            ? isDark
                              ? 'font-bold text-white'
                              : 'font-bold text-[#0B0D12]'
                            : isDark
                              ? 'font-light text-zinc-300'
                              : 'font-light text-zinc-700'
                        }`}
                      >
                        {lineText}
                      </p>

                      <span
                        className={`inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                          active ? accentText : isDark ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        <DisciplineIcon discipline={line.discipline} className="h-4 w-4" />
                        <span>{getDisciplineLabel(lang, line.discipline)}</span>
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Contact (#contact) */}
      <PrototypeContactSection settings={settings} variantStyle={isDark ? 'darkroom' : 'swiss'} />
    </div>
  )
}
