import type { ReactNode } from 'react'

export interface PrototypeThemeTokens {
  isDark: boolean
  accentText: string
  mutedText: string
  bodyText: string
  dividerBorder: string
  panelClass: string
  subPanelClass: string
}

export function getPrototypeThemeTokens(isDark: boolean): PrototypeThemeTokens {
  return {
    isDark,
    accentText: isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]',
    mutedText: isDark ? 'text-zinc-400' : 'text-zinc-500',
    bodyText: isDark ? 'text-zinc-300' : 'text-zinc-700',
    dividerBorder: isDark ? 'border-white/10' : 'border-zinc-200/80',
    panelClass: isDark
      ? 'rounded-2xl border border-white/10 bg-white/[0.025] backdrop-blur-sm'
      : 'rounded-2xl border border-zinc-200/85 bg-white/80 backdrop-blur-sm',
    subPanelClass: isDark
      ? 'rounded-xl border border-white/10 bg-[#0D111A]/85'
      : 'rounded-xl border border-zinc-200/80 bg-[#F8FAFE]',
  }
}

interface ArchetypeHeroProps {
  tokens: PrototypeThemeTokens
  eyebrow: string
  titleLight: string
  titleBold: string
  summary: string
  meta: Array<{ label: string; value: string }>
  actionSlot?: ReactNode
}

/** Shared editorial hero block matching the Unified portfolio design language. */
export function ArchetypeHero({
  tokens,
  eyebrow,
  titleLight,
  titleBold,
  summary,
  meta,
  actionSlot,
}: ArchetypeHeroProps) {
  const { isDark, accentText, mutedText, bodyText, dividerBorder } = tokens

  return (
    <section className={`border-b py-10 sm:py-14 ${dividerBorder}`}>
      <div className="space-y-6">
        <div className="space-y-3">
          <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
            {eyebrow}
          </span>
          <h2
            className={`font-display text-[clamp(26px,4.5vw,52px)] leading-[1.06] tracking-[-0.03em] ${
              isDark ? 'text-white' : 'text-[#0B0D12]'
            }`}
          >
            <span className="font-light">{titleLight} </span>
            <span className="font-extrabold">{titleBold}</span>
          </h2>
          <p className={`max-w-3xl font-sans text-sm leading-relaxed font-light sm:text-base ${bodyText}`}>
            {summary}
          </p>
        </div>

        <div className={`grid grid-cols-2 gap-5 border-y py-5 sm:grid-cols-4 ${dividerBorder}`}>
          {meta.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${mutedText}`}>
                {item.label}
              </p>
              <p className={`font-display text-sm font-bold sm:text-base ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {actionSlot && <div className="flex flex-wrap items-center gap-3">{actionSlot}</div>}
      </div>
    </section>
  )
}

interface SectionHeadingProps {
  tokens: PrototypeThemeTokens
  index: string
  titleLight: string
  titleBold: string
  rightNote?: string
}

/** Consistent Swiss-editorial section heading used inside every archetype. */
export function SectionHeading({
  tokens,
  index,
  titleLight,
  titleBold,
  rightNote,
}: SectionHeadingProps) {
  const { isDark, accentText, mutedText } = tokens

  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
          {index}
        </span>
        <h3 className={`mt-1 font-display text-2xl tracking-tight sm:text-3xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
          <span className="font-light">{titleLight} </span>
          <span className="font-extrabold">{titleBold}</span>
        </h3>
      </div>
      {rightNote && (
        <span className={`hidden font-sans text-[11px] font-medium tracking-[0.18em] uppercase sm:inline-block ${mutedText}`}>
          {rightNote}
        </span>
      )}
    </div>
  )
}

interface MetricStripProps {
  tokens: PrototypeThemeTokens
  metrics: Array<{ value: string; label: string; note: string }>
}

/** 3-column outcome metrics strip displayed at the close of an archetype. */
export function MetricStrip({ tokens, metrics }: MetricStripProps) {
  const { isDark, accentText, mutedText, panelClass } = tokens

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {metrics.map((metric) => (
        <div key={metric.label} className={`space-y-1.5 p-5 ${panelClass}`}>
          <p className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${mutedText}`}>
            {metric.label}
          </p>
          <p className={`font-display text-2xl font-extrabold tracking-tight sm:text-3xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
            {metric.value}
          </p>
          <p className={`font-sans text-xs font-normal ${accentText}`}>{metric.note}</p>
        </div>
      ))}
    </div>
  )
}
