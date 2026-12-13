import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  ABOUT_SNAPSHOT,
  DISCIPLINE_PILLARS,
  getVisibleWorkProjects,
  HIGHLIGHT_STATEMENTS,
} from '@/data/portfolioExtended'
import type { Project, ProjectDiscipline, SiteSettings } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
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

type ExposureMode = 'natural' | 'monochrome'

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

export function PrototypeUnifiedPortfolio({ projects, settings, theme }: PrototypeUnifiedPortfolioProps) {
  const isDark = theme === 'dark'
  const [wibTime, setWibTime] = useState(getBogorTime)
  const [exposureMode, setExposureMode] = useState<ExposureMode>('natural')
  const [activeHighlightIdx, setActiveHighlightIdx] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setWibTime(getBogorTime()), 30000)
    return () => window.clearInterval(id)
  }, [])

  const featuredProjects = useMemo(
    () => getVisibleWorkProjects(projects, 'All', 3, HOME_ALLOWED_DISCIPLINES),
    [projects],
  )

  const portraitFilterClass = exposureMode === 'monochrome' ? 'grayscale contrast-125' : ''

  const leftHighlights = ABOUT_SNAPSHOT.highlights.slice(0, 2)
  const rightHighlights = ABOUT_SNAPSHOT.highlights.slice(2, 4)
  const accentText = isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
  const glassFloatClass = isDark
    ? 'border border-white/15 bg-[#101521]/92 text-white shadow-[0_14px_34px_rgba(0,0,0,0.45)] backdrop-blur-md'
    : 'border border-zinc-200/80 bg-white/95 text-[#0B0D12] shadow-[0_12px_30px_rgba(11,13,18,0.09)] backdrop-blur-md'
  const highlightCardClass = isDark
    ? 'rounded-2xl border border-white/10 bg-white/[0.025] backdrop-blur-sm'
    : 'rounded-2xl border border-zinc-200/80 bg-white/70 backdrop-blur-sm'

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
        id="hero"
        className="relative z-10 flex min-h-[100svh] flex-col justify-between bg-transparent pt-24 pb-8 sm:pt-28 sm:pb-10"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className={`pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 sm:h-[540px] sm:w-[540px] ${
            isDark ? 'text-[#3B82F6]/18' : 'text-[#245bdb]/14'
          }`}
          fill="none"
        >
          <circle cx="300" cy="300" r="240" stroke="currentColor" strokeWidth="1" />
          <circle cx="300" cy="300" r="175" stroke="currentColor" strokeWidth="0.75" strokeDasharray="6 8" />
          <path d="M60 300H540M300 60V540" stroke="currentColor" strokeWidth="0.5" opacity="0.55" />
        </svg>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 overflow-hidden text-center select-none"
        >
          <p
            className={`font-display text-[clamp(64px,21vw,290px)] font-extrabold tracking-[-0.06em] leading-[0.84] ${
              isDark ? 'text-white/[0.04]' : 'text-[#0B0D12]/[0.05]'
            }`}
          >
            MAHESA.
          </p>
        </div>

        <div className="shell relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: 'Design', Icon: IconPenTool },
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
            00 / Portfolio · 2026
          </span>
        </div>

        <div className="shell relative z-10 my-auto py-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <p className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                Multidisciplinary Portfolio
              </p>
              <h1
                className={`font-display text-[clamp(34px,7.5vw,96px)] tracking-[-0.04em] leading-[0.94] uppercase ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                <span className="font-light">Design.</span>
                <br />
                <span className="font-extrabold">Engineering.</span>
                <br />
                <span className="font-light">Craft.</span>
              </h1>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 font-sans text-xs font-semibold text-white transition-colors ${
                    isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                  }`}
                >
                  <span>Our Project</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-6 py-3 font-sans text-xs font-medium transition-colors ${
                    isDark
                      ? 'border-white/20 bg-white/[0.04] text-white hover:border-white/40'
                      : 'border-zinc-300 bg-white/85 text-[#0B0D12] hover:border-[#0B0D12]'
                  }`}
                >
                  <span>About Mahesa</span>
                </button>
              </div>
            </div>

            <div className="space-y-2.5 lg:col-span-4 lg:text-right">
              <p
                className={`hidden font-sans text-[11px] font-medium tracking-[0.2em] uppercase sm:block ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                Visual Design · UI/UX · Web Dev
              </p>
              <p className={`font-display text-xl tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-extrabold">2020 – 2026</span>
                <span className="font-light"> · Cross-Functional</span>
              </p>
            </div>
          </div>
        </div>

        <div
          className={`shell relative z-10 flex items-center justify-between font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
            isDark ? 'text-zinc-400' : 'text-zinc-500'
          }`}
        >
          <span className={isDark ? 'text-zinc-300' : 'text-[#0B0D12]'}>Bogor · {wibTime} WIB</span>
          <button
            type="button"
            onClick={() => document.getElementById('disciplines')?.scrollIntoView({ behavior: 'smooth' })}
            className={`transition-colors ${
              isDark ? 'text-[#93C5FD] hover:text-white' : 'text-[#245bdb] hover:text-[#0B0D12]'
            }`}
          >
            Scroll ↓
          </button>
        </div>
      </section>

      {/* 1. Craft & Capabilities (#disciplines: Full-Width Centered 3-Column Editorial Disciplines) */}
      <section
        id="disciplines"
        className="relative z-10 scroll-mt-24 bg-transparent py-10 sm:py-16"
      >
        <div className="shell space-y-10 sm:space-y-12">
          <div className="mx-auto max-w-2xl space-y-2 text-center">
            <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
              01 / Disciplines
            </span>
            <h2 className={`font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
              <span className="font-light">Craft &amp; </span>
              <span className="font-extrabold">Capabilities</span>
            </h2>
          </div>

          <div
            className={`grid w-full grid-cols-1 divide-y border-y md:grid-cols-3 md:divide-x md:divide-y-0 ${
              isDark ? 'divide-white/10 border-white/10' : 'divide-zinc-200/80 border-zinc-200/80'
            }`}
          >
            {HOME_DISCIPLINE_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="group flex flex-col items-center space-y-3 px-5 py-6 text-center sm:px-6 sm:py-8 lg:px-8 lg:py-10"
              >
                <DisciplineIcon discipline={pillar.discipline} className={`h-5 w-5 ${accentText}`} />

                <p
                  className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                    isDark ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  {pillar.code} · {pillar.shortTag}
                </p>

                <h3
                  className={`font-display text-2xl font-extrabold tracking-tight sm:text-3xl ${
                    isDark ? 'text-white' : 'text-[#0B0D12]'
                  }`}
                >
                  {pillar.title}
                </h3>

                <span
                  aria-hidden="true"
                  className={`h-px w-10 transition-all duration-300 group-hover:w-16 ${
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
                  {pillar.focusNote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. About (#about: True Alpha Cutout Portrait Centered + Targeted Head Reticle) */}
      <section
        id="about"
        className="relative z-10 scroll-mt-24 bg-transparent py-12 sm:py-20"
      >
        <div className="shell relative z-10">
          <div className="mx-auto mb-8 max-w-2xl space-y-3 text-center sm:mb-10">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                02 / About Mahesa
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
                  isDark ? 'bg-emerald-500/12 text-emerald-400' : 'bg-emerald-500/10 text-emerald-700'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-emerald-400' : 'bg-emerald-500'}`} />
                Available
              </span>
            </div>
            <h2
              className={`font-display text-[clamp(32px,4.4vw,52px)] tracking-[-0.035em] leading-[1.04] ${
                isDark ? 'text-white' : 'text-[#0B0D12]'
              }`}
            >
              <span className="font-light">Design. Code. </span>
              <span className="font-extrabold">Deliver.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Info Flanking Cutout */}
            <div className="order-2 space-y-5 lg:order-1 lg:col-span-4 lg:text-right">
              <p
                className={`mx-auto max-w-md text-center font-sans text-sm leading-relaxed font-light sm:text-base lg:mx-0 lg:max-w-none lg:text-right ${
                  isDark ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                {ABOUT_SNAPSHOT.studioNote}
              </p>

              <div className="hidden space-y-3 lg:block">
                {leftHighlights.map((item) => (
                  <div key={item.label} className={`space-y-1 p-4 ${highlightCardClass}`}>
                    <div className="flex items-center justify-end gap-3">
                      <span
                        className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                          isDark ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-block h-px w-8 ${
                          isDark ? 'bg-[#3B82F6]' : 'bg-[#245bdb]'
                        }`}
                      />
                    </div>
                    <p className={`font-display text-2xl font-extrabold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                      {item.value}
                    </p>
                    <p className={`font-sans text-xs font-normal ${accentText}`}>{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Cutout Portrait + Targeted Head Reticle + 4 Floating Glass Cards */}
            <div className="order-1 lg:order-2 lg:col-span-4">
              <div className="relative mx-auto max-w-[300px] sm:max-w-[360px]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 380 380"
                  fill="none"
                  className={`pointer-events-none absolute top-[22%] left-1/2 -z-10 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 overflow-visible sm:h-[370px] sm:w-[370px] ${
                    isDark ? 'text-[#93C5FD]/18' : 'text-[#245bdb]/18'
                  }`}
                >
                  <circle cx="190" cy="190" r="48" stroke="currentColor" strokeWidth="1" />
                  <circle
                    cx="190"
                    cy="190"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    strokeDasharray="6 8"
                  />
                  <circle cx="190" cy="190" r="130" stroke="currentColor" strokeWidth="0.85" />
                  <circle
                    cx="190"
                    cy="190"
                    r="172"
                    stroke="currentColor"
                    strokeWidth="0.7"
                    strokeDasharray="4 10"
                  />
                  <path
                    d="M190 8v34M190 338v34M8 190h34M338 190h34"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </svg>

                <img
                  src={resolveMediaUrl(ABOUT_SNAPSHOT.portraitUrl)}
                  alt={ABOUT_SNAPSHOT.portraitCaption}
                  className={`aspect-[4/5] w-full bg-transparent object-cover object-top [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] transition-all duration-500 ${portraitFilterClass}`}
                />

                {/* Top-Left Floating Pill */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-[12%] -left-1 z-10 -rotate-2 rounded-full px-3 py-1.5 sm:-left-6 sm:px-3.5 sm:py-2 ${glassFloatClass}`}
                >
                  <p className={`font-sans text-[9px] font-medium tracking-wide sm:text-[10px] ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    Turning Ideas Into
                  </p>
                  <p className="font-display text-[11px] font-extrabold leading-tight sm:text-xs">
                    Digital Craft
                  </p>
                </div>

                {/* Top-Right Floating Card */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-[28%] -right-1 z-10 rotate-3 rounded-2xl px-3 py-1.5 sm:-right-6 sm:px-3.5 sm:py-2 ${glassFloatClass}`}
                >
                  <p className={`font-display text-xs font-extrabold leading-none sm:text-sm ${accentText}`}>
                    4+ Yrs
                  </p>
                  <p className={`mt-0.5 font-sans text-[10px] font-medium sm:text-[11px] ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    Design &amp; Web Dev
                  </p>
                </div>

                {/* Mid/Bottom-Left Floating Pill */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-[28%] -left-1 z-10 flex -rotate-2 items-center gap-2 rounded-full px-3 py-1.5 sm:-left-6 sm:px-3.5 sm:py-2 ${glassFloatClass}`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white ${
                      isDark ? 'bg-[#3B82F6]' : 'bg-[#0B0D12]'
                    }`}
                  >
                    <IconCode className="h-3 w-3" />
                  </span>
                  <div>
                    <p className="font-display text-[10px] font-bold leading-tight sm:text-xs">
                      UI/UX &amp; Frontend
                    </p>
                    <p className={`font-sans text-[9px] font-medium sm:text-[10px] ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      Problem Solver
                    </p>
                  </div>
                </div>

                {/* Bottom-Right Floating Card */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-[10%] -right-1 z-10 rotate-2 rounded-2xl px-3 py-1.5 sm:-right-5 sm:px-3.5 sm:py-2 ${glassFloatClass}`}
                >
                  <p className={`font-sans text-[9px] font-medium tracking-wide sm:text-[10px] ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    Design With
                  </p>
                  <p className="font-display text-[10px] font-extrabold leading-tight sm:text-xs">
                    Intent · 15+ Shipped
                  </p>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-center gap-3">
                <span
                  className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
                    isDark ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  Tone
                </span>
                <div className="flex gap-1.5 font-sans text-[11px] font-medium tracking-wider uppercase">
                  {(['natural', 'monochrome'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setExposureMode(mode)}
                      className={`rounded-full px-2.5 py-0.5 transition-colors ${
                        exposureMode === mode
                          ? isDark
                            ? 'bg-[#3B82F6] font-semibold text-white'
                            : 'bg-[#245bdb] font-semibold text-white'
                          : isDark
                            ? 'text-zinc-400 hover:text-white'
                            : 'text-zinc-500 hover:text-[#0B0D12]'
                      }`}
                    >
                      {mode === 'monochrome' ? 'B&W' : 'Natural'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex justify-center">
                <Link
                  to="/about"
                  className={`inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-wide underline-offset-4 transition-all hover:gap-2.5 hover:underline ${
                    isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
                  }`}
                >
                  <span>Full Profile &amp; Journey →</span>
                </Link>
              </div>
            </div>

            {/* Mobile 2x2 Compact Bento Grid (< lg) */}
            <div className="order-3 grid grid-cols-2 gap-2.5 lg:hidden">
              {ABOUT_SNAPSHOT.highlights.map((item) => (
                <div
                  key={item.label}
                  className={`p-3.5 text-center ${highlightCardClass}`}
                >
                  <p className={`font-display text-xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                    {item.value}
                  </p>
                  <p className={`mt-1 font-sans text-[10px] font-medium tracking-[0.14em] uppercase ${accentText}`}>
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Right Info Flanking Cutout (Desktop lg+) */}
            <div className="hidden space-y-5 lg:order-3 lg:col-span-4 lg:block">
              <div className="flex flex-wrap items-center justify-between gap-2 font-sans text-[11px] font-medium tracking-[0.2em] uppercase">
                <span className={accentText}>Core Strengths</span>
                <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>Open for Full-Time &amp; Contract</span>
              </div>

              <div className="space-y-3">
                {rightHighlights.map((item) => (
                  <div key={item.label} className={`space-y-1 p-4 ${highlightCardClass}`}>
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`inline-block h-px w-8 ${
                          isDark ? 'bg-[#3B82F6]' : 'bg-[#245bdb]'
                        }`}
                      />
                      <span
                        className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                          isDark ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <p className={`font-display text-2xl font-extrabold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                      {item.value}
                    </p>
                    <p className={`font-sans text-xs font-normal ${accentText}`}>{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Selected Showcase (#work: Featured 1+2 Layout without Filter Tabs) */}
      <section
        id="work"
        className="relative z-10 scroll-mt-24 bg-transparent py-12 sm:py-20"
      >
        <div className="shell relative z-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
            <div>
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                03 / Selected Showcase
              </span>
              <h2
                className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                <span className="font-light">Our </span>
                <span className="font-extrabold">Project</span>
              </h2>
            </div>

            <span
              className={`hidden font-sans text-[11px] font-medium tracking-[0.2em] uppercase sm:inline-block ${
                isDark ? 'text-zinc-400' : 'text-zinc-500'
              }`}
            >
              Featured Case Studies
            </span>
          </div>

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
                <span>View All Projects →</span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Partner & Institution Logos Strip */}
      <PartnerLogosStrip theme={theme} />

      {/* 5. Experience (#experience: Center-Line Timeline) */}
      <PrototypeExperienceTimeline theme={theme} />

      {/* 6. Highlights (#highlights: 05 / Craft Manifesto Editorial Split + Principle Index) */}
      <section
        id="highlights"
        className="relative z-10 scroll-mt-24 bg-transparent py-10 sm:py-16"
      >
        <SectionOrnaments variant="highlights" theme={theme} />

        <div className="shell relative z-10 space-y-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-9">
              <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                05 / Craft Manifesto
              </span>
              <p
                aria-label={HIGHLIGHT_STATEMENTS.manifesto}
                className={`font-display text-[clamp(26px,4.5vw,56px)] font-light tracking-[-0.03em] leading-[1.08] ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                &ldquo;Design <strong className="font-extrabold">sharpens</strong> the message. Code{' '}
                <strong className="font-extrabold">delivers</strong> the speed. Systems{' '}
                <strong className="font-extrabold">make</strong> it scale.&rdquo;
              </p>
            </div>

            <div className="hidden lg:col-span-3 lg:block lg:text-right">
              <span
                className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                Core Philosophy
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-10 lg:col-start-3">
              {HIGHLIGHT_STATEMENTS.lines.map((line, idx) => {
                const active = activeHighlightIdx === idx
                return (
                  <div
                    key={line.tag}
                    onMouseEnter={() => setActiveHighlightIdx(idx)}
                    onClick={() => setActiveHighlightIdx(idx)}
                    className={`group flex cursor-pointer items-center gap-3.5 py-3 transition-all duration-300 sm:gap-10 ${
                      active ? 'sm:translate-x-2' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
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
                        {line.text}
                      </p>

                      <span
                        className={`inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                          active ? accentText : isDark ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        <DisciplineIcon discipline={line.discipline} className="h-4 w-4" />
                        <span>{line.discipline}</span>
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Contact (#contact) */}
      <PrototypeContactSection settings={settings} variantStyle={isDark ? 'darkroom' : 'swiss'} />
    </div>
  )
}
