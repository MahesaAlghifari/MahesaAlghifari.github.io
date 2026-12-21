import { Link } from 'react-router'
import { DISCIPLINE_PILLARS } from '@/data/portfolioExtended'
import { HOME_COPY, SERVICE_PAGE_COPY } from '@/data/translations'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { ProjectDiscipline } from '@/types'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'
import { pickLang, useSiteLanguage } from '@/utils/siteLanguage'
import { getStackItem, StackLogoIcon } from '@/components/work/StackLogoRegistry'
import { PageBackdrop } from '@/components/prototypes/PageBackdrop'
import { DisciplineIcon, IconArrowUpRight } from '@/components/prototypes/PortfolioIcons'

const SERVICE_DISCIPLINES = new Set<ProjectDiscipline>(['Design', 'Web Development'])

const SERVICE_PILLARS = DISCIPLINE_PILLARS.filter((pillar) =>
  SERVICE_DISCIPLINES.has(pillar.discipline),
)

const STACK_ECOSYSTEM_GROUPS = SERVICE_PILLARS.map((pillar) => ({
  code: pillar.code,
  title: pillar.title,
  stackKeys: pillar.stackKeys,
}))

const TOTAL_SERVICE_TOOLS = STACK_ECOSYSTEM_GROUPS.reduce(
  (sum, group) => sum + group.stackKeys.length,
  0,
)

const SERVICE_STATS = [
  { value: `${SERVICE_PILLARS.length} Disciplines`, label: 'Core Service' },
  { value: `${TOTAL_SERVICE_TOOLS} Tools`, label: 'Production Stack' },
  { value: '4 Phases', label: 'Delivery Workflow' },
  { value: 'End-to-End', label: 'Concept to Launch' },
] as const

const WORKFLOW_PHASES = [
  {
    step: '01',
    phaseLabel: 'Phase 01',
    badge: 'Discovery & Strategy',
    title: 'Concept',
    summary: 'Discovery, problem framing, content architecture & clear product goals.',
  },
  {
    step: '02',
    phaseLabel: 'Phase 02',
    badge: 'System & Prototype',
    title: 'Design',
    summary: 'Wireframes, editorial UI/UX systems, design tokens & interactive prototypes.',
  },
  {
    step: '03',
    phaseLabel: 'Phase 03',
    badge: 'Build & Integration',
    title: 'Development',
    summary: 'Responsive websites, interactive web apps, custom dashboards & seamless API integrations.',
  },
  {
    step: '04',
    phaseLabel: 'Phase 04',
    badge: 'QA & Production',
    title: 'Testing & Launch',
    summary: 'Cross-device QA, performance tuning, SEO hygiene & production deployment.',
  },
] as const

/** Renders /service using the 12-column Swiss editorial design grammar matching /about. */
export default function ServicePortfolioPage() {
  const [lang] = useSiteLanguage()
  usePageMeta(
    pickLang(lang, SERVICE_PAGE_COPY.metaTitle),
    pickLang(lang, SERVICE_PAGE_COPY.metaDesc),
  )
  const [theme] = useUnifiedThemeMode()
  const isDark = theme === 'dark'

  const accentText = isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-500'
  const bodyText = isDark ? 'text-zinc-300' : 'text-zinc-700'
  const dividerBorder = isDark ? 'border-white/10' : 'border-zinc-200/80'
  const divideSection = isDark ? 'divide-white/10 border-white/10' : 'divide-zinc-200/80 border-zinc-200/80'

  return (
    <div
      className={`relative overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#08090C] text-[#F4F4F5]' : 'bg-[#F4F8FD] text-[#0B0D12]'
      }`}
    >
      <PageBackdrop theme={theme} />

      {/* Section 1: Editorial Service Intro & 4 Key Stats */}
      <section className="relative z-10 bg-transparent pt-24 pb-10 sm:pt-36 sm:pb-20">
        <div className="shell relative z-10 space-y-8">
          <div className="space-y-4">
            <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
              {pickLang(lang, SERVICE_PAGE_COPY.eyebrow)}
            </span>

            <h1
              className={`max-w-4xl font-display text-[clamp(30px,5.4vw,64px)] tracking-[-0.035em] leading-[1.04] ${
                isDark ? 'text-white' : 'text-[#0B0D12]'
              }`}
            >
              <span className="font-light">{pickLang(lang, SERVICE_PAGE_COPY.h1Light)}</span>
              <span className="font-extrabold">{pickLang(lang, SERVICE_PAGE_COPY.h1Bold)}</span>
            </h1>

            <p className={`max-w-3xl font-sans text-sm leading-relaxed font-light sm:text-base ${bodyText}`}>
              {pickLang(lang, SERVICE_PAGE_COPY.intro)}
            </p>
          </div>

          <div className={`grid grid-cols-2 gap-6 border-y py-6 sm:grid-cols-4 ${dividerBorder}`}>
            {SERVICE_STATS.map((stat) => {
              const localizedStat = SERVICE_PAGE_COPY.statsLabels[stat.label]
              const displayValue =
                lang === 'id'
                  ? stat.label === 'Core Service'
                    ? `${SERVICE_PILLARS.length} ${localizedStat?.value ?? 'Disiplin'}`
                    : stat.label === 'Production Stack'
                      ? `${TOTAL_SERVICE_TOOLS} ${localizedStat?.value ?? 'Alat'}`
                      : localizedStat?.value ?? stat.value
                  : stat.value
              const displayLabel = localizedStat ? pickLang(lang, localizedStat) : stat.label
              return (
                <div key={stat.label} className="space-y-1">
                  <p
                    className={`font-display text-xl font-extrabold tracking-tight sm:text-2xl ${
                      isDark ? 'text-white' : 'text-[#0B0D12]'
                    }`}
                  >
                    {displayValue}
                  </p>
                  <p className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${mutedText}`}>
                    {displayLabel}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/work"
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 font-sans text-xs font-semibold text-white transition-colors ${
                isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
              }`}
            >
              <span>{pickLang(lang, SERVICE_PAGE_COPY.browseWork)}</span>
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/contact"
              className={`inline-flex min-h-11 items-center rounded-full border px-6 py-2.5 font-sans text-xs font-medium transition-colors ${
                isDark
                  ? 'border-white/15 bg-white/[0.04] text-white hover:border-[#3B82F6] hover:text-[#93C5FD]'
                  : 'border-zinc-300 bg-white/80 text-[#0B0D12] hover:border-[#245bdb] hover:text-[#245bdb]'
              }`}
            >
              {pickLang(lang, SERVICE_PAGE_COPY.startInquiry)}
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: 01 / Service Disciplines (12-Column Editorial Rows) */}
      <section className="relative z-10 bg-transparent py-10 sm:py-20">
        <div className="shell space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                {pickLang(lang, SERVICE_PAGE_COPY.sec1Eyebrow)}
              </span>
              <h2 className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-light">{pickLang(lang, SERVICE_PAGE_COPY.sec1TitleLight)}</span>
                <span className="font-extrabold">{pickLang(lang, SERVICE_PAGE_COPY.sec1TitleBold)}</span>
              </h2>
            </div>
            <span className={`hidden font-sans text-[11px] font-medium tracking-[0.2em] uppercase sm:inline-block ${mutedText}`}>
              {pickLang(lang, SERVICE_PAGE_COPY.sec1Span)}
            </span>
          </div>

          <div className={`divide-y border-y ${divideSection}`}>
            {SERVICE_PILLARS.map((pillar) => {
              const localizedPillar = lang === 'id' ? HOME_COPY.disciplines.items[pillar.code] : undefined
              const displayTitle = localizedPillar?.title ?? pillar.title
              const displayShortTag = localizedPillar?.shortTag ?? pillar.shortTag
              const displayFocusNote = localizedPillar?.focusNote ?? pillar.focusNote
              const displayDeliverables = localizedPillar?.deliverables ?? pillar.deliverables
              return (
                <article
                  key={pillar.code}
                  className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-8"
                >
                  <div className="space-y-3 lg:col-span-4">
                    <span className={`block font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${mutedText}`}>
                      {pillar.code} · {displayShortTag}
                    </span>

                    <div className="flex items-center gap-2.5">
                      <DisciplineIcon discipline={pillar.discipline} className={`h-5 w-5 shrink-0 ${accentText}`} />
                      <h3 className={`font-display text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                        {displayTitle}
                      </h3>
                    </div>

                    <Link
                      to={`/work?category=${encodeURIComponent(pillar.discipline)}`}
                      className={`inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-wide transition-colors hover:underline underline-offset-4 ${accentText}`}
                    >
                      <span>{pickLang(lang, SERVICE_PAGE_COPY.exploreCases)}</span>
                    </Link>
                  </div>

                  <div className="space-y-4 lg:col-span-8">
                    <p className={`max-w-3xl font-sans text-sm leading-relaxed font-light sm:text-base ${bodyText}`}>
                      {displayFocusNote}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {displayDeliverables.map((item) => (
                        <span
                          key={item}
                          className={`inline-flex items-center rounded-full border px-3.5 py-1 font-sans text-xs font-medium ${
                            isDark
                              ? 'border-white/10 bg-white/[0.03] text-zinc-200'
                              : 'border-[#245bdb]/15 bg-[#245bdb]/[0.05] text-[#0B0D12]'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
              </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 3: 02 / Delivery Process (Monumental Number Spread + Left Accent Bar) */}
      <section className="relative z-10 bg-transparent py-10 sm:py-20">
        <div className="shell space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                {pickLang(lang, SERVICE_PAGE_COPY.sec2Eyebrow)}
              </span>
              <h2 className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-light">{pickLang(lang, SERVICE_PAGE_COPY.sec2TitleLight)}</span>
                <span className="font-extrabold">{pickLang(lang, SERVICE_PAGE_COPY.sec2TitleBold)}</span>
              </h2>
            </div>
            <span className={`hidden font-sans text-[11px] font-medium tracking-[0.2em] uppercase sm:inline-block ${mutedText}`}>
              {pickLang(lang, SERVICE_PAGE_COPY.sec2Span)}
            </span>
          </div>

          <div className={`divide-y border-y ${divideSection}`}>
            {WORKFLOW_PHASES.map((phase, idx) => {
              const localizedPhase = lang === 'id' ? SERVICE_PAGE_COPY.phasesId[idx] : undefined
              return (
              <article
                key={phase.step}
                className="grid grid-cols-1 items-center gap-6 py-8 md:grid-cols-12 md:gap-8 sm:py-10"
              >
                <div className="md:col-span-3">
                  <p
                    className={`font-display text-[clamp(44px,6vw,72px)] font-light leading-none tracking-[-0.04em] ${
                      isDark ? 'text-white/20' : 'text-[#0B0D12]/15'
                    }`}
                  >
                    {phase.step}
                  </p>
                  <p className={`mt-2 font-sans text-xs font-semibold tracking-[0.16em] uppercase ${accentText}`}>
                    {localizedPhase?.phaseLabel ?? phase.phaseLabel}
                  </p>
                </div>

                <div
                  className={`space-y-3 border-l-2 pl-5 md:col-span-9 sm:pl-7 ${
                    isDark ? 'border-[#3B82F6]' : 'border-[#245bdb]'
                  }`}
                >
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-0.5 font-sans text-[11px] font-medium tracking-[0.12em] uppercase ${
                      isDark
                        ? 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#93C5FD]'
                        : 'border-[#245bdb]/20 bg-[#245bdb]/[0.06] text-[#245bdb]'
                    }`}
                  >
                    {localizedPhase?.badge ?? phase.badge}
                  </span>

                  <h3 className={`font-display text-xl font-bold tracking-tight sm:text-2xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                    {localizedPhase?.title ?? phase.title}
                  </h3>

                  <p className={`max-w-3xl font-sans text-sm leading-relaxed font-light sm:text-base ${bodyText}`}>
                    {localizedPhase?.summary ?? phase.summary}
                  </p>
                </div>
              </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 4: 03 / Tools & Stack (Centered Editorial Matrix) + Closing Strip */}
      <section className="relative z-10 bg-transparent pt-10 pb-20 sm:pt-20 sm:pb-32">
        <div className="shell space-y-12 sm:space-y-14">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
              {pickLang(lang, SERVICE_PAGE_COPY.sec3Eyebrow)}
            </span>
            <h2 className={`font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
              <span className="font-light">{pickLang(lang, SERVICE_PAGE_COPY.sec3TitleLight)}</span>
              <span className="font-extrabold">{pickLang(lang, SERVICE_PAGE_COPY.sec3TitleBold)}</span>
            </h2>
            <p className={`font-sans text-sm leading-relaxed font-light sm:text-base ${bodyText}`}>
              {pickLang(lang, SERVICE_PAGE_COPY.sec3Desc)}
            </p>
          </div>

          <div className={`w-full divide-y border-y ${divideSection}`}>
            {STACK_ECOSYSTEM_GROUPS.map((group) => {
              const localizedGroupTitle =
                lang === 'id' ? HOME_COPY.disciplines.items[group.code]?.title ?? group.title : group.title
              return (
              <div key={group.code} className="space-y-5 py-7 text-center sm:space-y-6 sm:py-8">
                <div className="space-y-1">
                  <h3 className={`font-display text-lg font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                    {localizedGroupTitle}
                  </h3>
                  <p className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${mutedText}`}>
                    {group.stackKeys.length} {pickLang(lang, SERVICE_PAGE_COPY.toolsSuffix)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7">
                  {group.stackKeys.map((key) => {
                    const item = getStackItem(key)
                    return (
                      <div
                        key={key}
                        className="group flex flex-col items-center gap-2 text-center transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <span
                          className={`inline-flex items-center justify-center rounded-xl p-1.5 sm:p-2 ${
                            isDark ? 'bg-white/95' : 'bg-white/85 ring-1 ring-zinc-200/60'
                          }`}
                        >
                          <StackLogoIcon stackKey={key} className="h-9 w-9 sm:h-11 sm:w-11" />
                        </span>
                        <span
                          className={`font-sans text-xs font-medium transition-colors ${
                            isDark
                              ? 'text-zinc-400 group-hover:text-white'
                              : 'text-zinc-600 group-hover:text-[#0B0D12]'
                          }`}
                        >
                          {item?.label ?? key}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
              )
            })}
          </div>

          {/* Section 5: Closing Strip Minimalis */}
          <div className={`flex flex-wrap items-center justify-between gap-4 border-t pt-8 ${dividerBorder}`}>
            <p className={`font-sans text-sm font-light ${bodyText}`}>
              {pickLang(lang, SERVICE_PAGE_COPY.closingPrompt)}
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
                <span>{pickLang(lang, SERVICE_PAGE_COPY.browseWork)}</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/contact"
                className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 font-sans text-xs font-semibold text-white transition-colors ${
                  isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                }`}
              >
                <span>{pickLang(lang, SERVICE_PAGE_COPY.startProjectInquiry)}</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
