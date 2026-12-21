import { ABOUT_SNAPSHOT } from '@/data/portfolioExtended'
import { HOME_COPY } from '@/data/translations'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { pickLang, useSiteLanguage } from '@/utils/siteLanguage'
import { IconCode } from './PortfolioIcons'

export type ExposureMode = 'natural' | 'monochrome'

interface AboutPortraitStageProps {
  isDark: boolean
  exposureMode: ExposureMode
  onChangeExposure: (mode: ExposureMode) => void
  compact?: boolean
}

/** Renders alpha cutout portrait with targeted head reticle, desktop Tone toggle, and mobile-only floating bubbles. */
export function AboutPortraitStage({
  isDark,
  exposureMode,
  onChangeExposure,
  compact = false,
}: AboutPortraitStageProps) {
  const [lang] = useSiteLanguage()
  const accentText = isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
  const portraitFilterClass = exposureMode === 'monochrome' ? 'grayscale contrast-125' : ''
  const widthClass = compact
    ? 'max-w-[280px] sm:max-w-[320px] lg:max-w-[340px]'
    : 'max-w-[290px] sm:max-w-[340px]'

  const glassFloatClass = isDark
    ? 'border border-white/15 bg-[#101521]/92 text-white shadow-[0_14px_34px_rgba(0,0,0,0.45)] backdrop-blur-md'
    : 'border border-zinc-200/80 bg-white/95 text-[#0B0D12] shadow-[0_12px_30px_rgba(11,13,18,0.09)] backdrop-blur-md'

  return (
    <div className="w-full">
      <div className={`relative mx-auto ${widthClass}`}>
        <svg
          aria-hidden="true"
          viewBox="0 0 380 380"
          fill="none"
          className={`pointer-events-none absolute top-[22%] left-1/2 -z-10 ${
            compact ? 'h-[265px] w-[265px]' : 'h-[230px] w-[230px]'
          } -translate-x-1/2 -translate-y-1/2 overflow-visible sm:h-[320px] sm:w-[320px] lg:h-[370px] lg:w-[370px] ${
            isDark ? 'text-[#93C5FD]/18' : 'text-[#245bdb]/18'
          }`}
        >
          <circle
            cx="190"
            cy="190"
            r="68"
            stroke="currentColor"
            strokeWidth="1"
            className="animate-radar-ping"
          />
          <circle cx="190" cy="190" r="48" stroke="currentColor" strokeWidth="1" />
          <g className="animate-reticle-spin">
            <circle
              cx="190"
              cy="190"
              r="88"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeDasharray="6 8"
            />
            <circle cx="190" cy="102" r="3.5" fill="currentColor" />
          </g>
          <circle cx="190" cy="190" r="130" stroke="currentColor" strokeWidth="0.85" />
          <g className="animate-reticle-spin-reverse">
            <circle
              cx="190"
              cy="190"
              r="172"
              stroke="currentColor"
              strokeWidth="0.7"
              strokeDasharray="4 10"
            />
            <circle cx="190" cy="362" r="4" fill="currentColor" />
          </g>
          <path
            d="M190 8v34M190 338v34M8 190h34M338 190h34"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>

        <div
          className={
            compact
              ? 'aspect-[1/0.95] w-full overflow-hidden [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)] lg:aspect-[4/5] lg:[mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]'
              : 'w-full'
          }
        >
          <img
            src={resolveMediaUrl(ABOUT_SNAPSHOT.portraitUrl)}
            alt={ABOUT_SNAPSHOT.portraitCaption}
            className={`${
              compact
                ? 'aspect-[4/5] w-full origin-top scale-[1.22] bg-transparent object-cover object-top lg:scale-100'
                : 'aspect-[4/5] w-full bg-transparent object-cover object-top [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]'
            } transition-all duration-500 ${portraitFilterClass}`}
          />
        </div>

        {/* Top-Left Mobile Floating Bubble */}
        <div
          aria-hidden="true"
          className={`animate-float-bubble pointer-events-none absolute ${
            compact ? 'top-[10%] -left-1 sm:-left-3' : 'top-[12%] -left-2 sm:-left-4'
          } z-10 lg:hidden`}
        >
          <div className={`-rotate-2 rounded-full px-3 py-1.5 sm:px-3.5 sm:py-2 ${glassFloatClass}`}>
            <p className={`font-sans text-[9px] font-medium tracking-wide sm:text-[10px] ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              {pickLang(lang, HOME_COPY.portrait.experienceLabel)}
            </p>
            <p className={`font-display text-xs font-extrabold leading-tight sm:text-sm ${accentText}`}>
              {pickLang(lang, HOME_COPY.portrait.experienceVal)}
            </p>
          </div>
        </div>

        {/* Top-Right Mobile Floating Bubble */}
        <div
          aria-hidden="true"
          style={{ animationDelay: '0.8s' }}
          className={`animate-float-bubble-alt pointer-events-none absolute ${
            compact ? 'top-[24%] -right-1 sm:-right-3' : 'top-[28%] -right-2 sm:-right-4'
          } z-10 lg:hidden`}
        >
          <div className={`rotate-3 rounded-2xl px-3 py-1.5 sm:px-3.5 sm:py-2 ${glassFloatClass}`}>
            <p className={`font-sans text-[9px] font-medium tracking-wide sm:text-[10px] ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              {pickLang(lang, HOME_COPY.portrait.projectsLabel)}
            </p>
            <p className="font-display text-xs font-extrabold leading-tight sm:text-sm">
              15+
            </p>
          </div>
        </div>

        {/* Mid/Bottom-Left Mobile Floating Bubble */}
        <div
          aria-hidden="true"
          style={{ animationDelay: '1.4s' }}
          className={`animate-float-bubble pointer-events-none absolute ${
            compact ? 'bottom-[22%] -left-1 sm:-left-3' : 'bottom-[28%] -left-2 sm:-left-4'
          } z-10 lg:hidden`}
        >
          <div className={`flex -rotate-2 items-center gap-2 rounded-full px-3 py-1.5 sm:px-3.5 sm:py-2 ${glassFloatClass}`}>
            <span
              className={`animate-pulse flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white ${
                isDark ? 'bg-[#3B82F6]' : 'bg-[#0B0D12]'
              }`}
            >
              <IconCode className="h-3 w-3" />
            </span>
            <div>
              <p className={`font-sans text-[9px] font-medium sm:text-[10px] ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                {pickLang(lang, HOME_COPY.portrait.trackLabel)}
              </p>
              <p className="font-display text-[11px] font-extrabold leading-tight sm:text-xs">
                {lang === 'id'
                  ? HOME_COPY.portrait.trackValId
                  : ABOUT_SNAPSHOT.highlights[2]?.value || '5 Roles'}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom-Right Mobile Floating Bubble */}
        <div
          aria-hidden="true"
          style={{ animationDelay: '2.1s' }}
          className={`animate-float-bubble-alt pointer-events-none absolute ${
            compact ? 'bottom-[6%] -right-1 sm:-right-3' : 'bottom-[10%] -right-2 sm:-right-4'
          } z-10 lg:hidden`}
        >
          <div className={`rotate-2 rounded-2xl px-3 py-1.5 sm:px-3.5 sm:py-2 ${glassFloatClass}`}>
            <p className={`font-sans text-[9px] font-medium tracking-wide sm:text-[10px] ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              {pickLang(lang, HOME_COPY.portrait.availabilityLabel)}
            </p>
            <p className="font-display text-[11px] font-extrabold leading-tight sm:text-xs">
              Jabodetabek
            </p>
          </div>
        </div>
      </div>

      {/* Tone Switcher (Desktop lg+ Only) */}
      <div className="mt-2 hidden items-center justify-center gap-3 lg:flex">
        <span
          className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
            isDark ? 'text-zinc-400' : 'text-zinc-500'
          }`}
        >
          {pickLang(lang, HOME_COPY.portrait.toneLabel)}
        </span>
        <div className="flex gap-1.5 font-sans text-[11px] font-medium tracking-wider uppercase">
          {(['natural', 'monochrome'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => onChangeExposure(mode)}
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
              {mode === 'monochrome'
                ? pickLang(lang, HOME_COPY.portrait.toneMonochrome)
                : pickLang(lang, HOME_COPY.portrait.toneNatural)}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
