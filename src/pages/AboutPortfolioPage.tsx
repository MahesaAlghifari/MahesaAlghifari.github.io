import { useState } from 'react'
import { Link } from 'react-router'
import { ABOUT_SNAPSHOT, HIGHLIGHT_STATEMENTS } from '@/data/portfolioExtended'
import { usePageMeta } from '@/hooks/usePageMeta'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'
import { PageBackdrop } from '@/components/prototypes/PageBackdrop'
import { DisciplineIcon, IconArrowUpRight } from '@/components/prototypes/PortfolioIcons'
import { PrototypeExperienceTimeline } from '@/components/prototypes/PrototypeExperienceTimeline'
import { SectionOrnaments } from '@/components/prototypes/SectionOrnaments'

type ExposureMode = 'natural' | 'monochrome'

export default function AboutPortfolioPage() {
  usePageMeta('About | Mahesa Alghifari', ABOUT_SNAPSHOT.studioNote)
  const [theme] = useUnifiedThemeMode()
  const isDark = theme === 'dark'
  const [exposureMode, setExposureMode] = useState<ExposureMode>('natural')
  const [activeHighlightIdx, setActiveHighlightIdx] = useState(0)

  const portraitFilterClass = exposureMode === 'monochrome' ? 'grayscale contrast-125' : ''
  const leftHighlights = ABOUT_SNAPSHOT.highlights.slice(0, 2)
  const rightHighlights = ABOUT_SNAPSHOT.highlights.slice(2, 4)
  const accentText = isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'

  return (
    <div
      className={`relative overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#08090C] text-[#F4F4F5]' : 'bg-[#F4F8FD] text-[#0B0D12]'
      }`}
    >
      <PageBackdrop theme={theme} />

      {/* 1. Profile Hero + Centered Alpha Cutout Portrait */}
      <section className="relative z-10 flex min-h-[100svh] flex-col justify-center bg-transparent pt-28 pb-16 sm:pt-32 sm:pb-24">
        <SectionOrnaments variant="about" theme={theme} />

        <div className="shell relative z-10">
          <div className="mx-auto mb-10 max-w-2xl space-y-3 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                01 / Profile &amp; Journey
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
                  isDark ? 'bg-emerald-500/12 text-emerald-400' : 'bg-emerald-500/10 text-emerald-700'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-emerald-400' : 'bg-emerald-500'}`} />
                Available
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-0.5 font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
                  isDark
                    ? 'border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#93C5FD]'
                    : 'border-[#245bdb]/20 bg-[#245bdb]/[0.06] text-[#245bdb]'
                }`}
              >
                AI Engineering
              </span>
            </div>
            <h1
              className={`font-display text-[clamp(36px,5.5vw,64px)] tracking-[-0.035em] leading-[1.02] ${
                isDark ? 'text-white' : 'text-[#0B0D12]'
              }`}
            >
              <span className="font-light">Design. Code. </span>
              <span className="font-extrabold">Capture.</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Info */}
            <div className="order-2 space-y-6 lg:order-1 lg:col-span-4 lg:text-right">
              <p
                className={`font-sans text-sm leading-relaxed font-light sm:text-base ${
                  isDark ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                {ABOUT_SNAPSHOT.studioNote}
              </p>

              <div className="space-y-4">
                {leftHighlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center gap-3 lg:justify-end">
                      <span
                        className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                          isDark ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`hidden h-px w-8 lg:inline-block ${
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

            {/* Center Cutout Portrait */}
            <div className="order-1 lg:order-2 lg:col-span-4">
              <div className="mx-auto max-w-[340px]">
                <img
                  src={resolveMediaUrl(ABOUT_SNAPSHOT.portraitUrl)}
                  alt={ABOUT_SNAPSHOT.portraitCaption}
                  className={`aspect-[4/5] w-full bg-transparent object-cover object-top [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] transition-all duration-500 ${portraitFilterClass}`}
                />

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
              </div>
            </div>

            {/* Right Info */}
            <div className="order-3 space-y-6 lg:col-span-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-sans text-[11px] font-medium tracking-[0.2em] uppercase">
                <span className={accentText}>Core Strengths</span>
                <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>Open for Full-Time &amp; Contract</span>
              </div>

              <div className="space-y-4">
                {rightHighlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`hidden h-px w-8 lg:inline-block ${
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

              <div className="flex flex-wrap gap-2.5 pt-1">
                <Link
                  to="/work"
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-semibold text-white transition-colors ${
                    isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                  }`}
                >
                  <span>Explore Projects</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/contact"
                  className={`inline-flex min-h-10 items-center rounded-full px-4 py-2 font-sans text-xs font-medium transition-colors ${
                    isDark
                      ? 'bg-white/[0.06] text-white hover:bg-white/[0.12]'
                      : 'bg-white/80 text-[#0B0D12] hover:bg-white'
                  }`}
                >
                  Start Collaboration
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Career Timeline (5 Real Roles) */}
      <PrototypeExperienceTimeline theme={theme} />

      {/* 3. Manifesto / Principles + CTA */}
      <section className="relative z-10 flex min-h-[85svh] flex-col justify-center bg-transparent py-16 sm:py-24">
        <SectionOrnaments variant="highlights" theme={theme} />

        <div className="shell relative z-10 space-y-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-9">
              <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                05 / Darkroom Manifesto
              </span>
              <p
                aria-label={HIGHLIGHT_STATEMENTS.manifesto}
                className={`font-display text-[clamp(30px,4.5vw,56px)] font-light tracking-[-0.03em] leading-[1.08] ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                &ldquo;Design <strong className="font-extrabold">sharpens</strong> the message. Code{' '}
                <strong className="font-extrabold">delivers</strong> the speed. Photography{' '}
                <strong className="font-extrabold">freezes</strong> the truth.&rdquo;
              </p>
            </div>

            <div className="lg:col-span-3 lg:text-right">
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
                    className={`group flex cursor-pointer items-center gap-6 py-3 transition-all duration-300 sm:gap-10 ${
                      active ? 'translate-x-2' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`w-14 shrink-0 font-display text-4xl font-light tracking-tighter transition-colors sm:w-20 sm:text-5xl ${
                        active
                          ? accentText
                          : isDark
                            ? 'text-white/20 group-hover:text-white/45'
                            : 'text-zinc-300 group-hover:text-zinc-500'
                      }`}
                    >
                      {line.tag}
                    </span>

                    <div className="flex flex-1 flex-wrap items-center justify-between gap-4">
                      <p
                        className={`font-display text-xl tracking-tight transition-colors sm:text-2xl ${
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

          <div
            className={`flex flex-wrap items-center justify-between gap-4 border-t pt-8 ${
              isDark ? 'border-white/10' : 'border-zinc-200/80'
            }`}
          >
            <p className={`font-sans text-sm font-light ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
              Ready to explore case studies or discuss an opportunity?
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/work"
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-6 py-2.5 font-sans text-xs font-semibold transition-colors ${
                  isDark
                    ? 'border-white/15 bg-white/[0.04] text-white hover:border-[#3B82F6] hover:text-[#93C5FD]'
                    : 'border-zinc-300 bg-white/80 text-[#0B0D12] hover:border-[#245bdb] hover:text-[#245bdb]'
                }`}
              >
                <span>View Work</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/contact"
                className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 font-sans text-xs font-semibold text-white transition-colors ${
                  isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                }`}
              >
                <span>Contact Mahesa</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
