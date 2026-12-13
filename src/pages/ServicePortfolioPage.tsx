import { useState } from 'react'
import { Link } from 'react-router'
import { DISCIPLINE_PILLARS } from '@/data/portfolioExtended'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'
import { getStackItem, StackLogoIcon } from '@/components/work/StackLogoRegistry'
import { PageBackdrop } from '@/components/prototypes/PageBackdrop'
import { DisciplineIcon, IconArrowUpRight } from '@/components/prototypes/PortfolioIcons'
import { SectionOrnaments } from '@/components/prototypes/SectionOrnaments'

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Concept',
    summary: 'Discovery, problem framing, content architecture & clear product goals.',
  },
  {
    step: '02',
    title: 'Design',
    summary: 'Wireframes, editorial UI/UX systems, design tokens & interactive prototypes.',
  },
  {
    step: '03',
    title: 'Engineering & AI',
    summary: 'Responsive frontend, backend APIs, database modeling & AI workflow integration.',
  },
  {
    step: '04',
    title: 'Testing & Launch',
    summary: 'Cross-device QA, performance tuning, SEO hygiene & production deployment.',
  },
] as const

export default function ServicePortfolioPage() {
  usePageMeta(
    'Services | Mahesa Alghifari',
    'Capabilities across Design / UI/UX, Web Engineering & AI workflows, and Editorial Photography.',
  )
  const [theme] = useUnifiedThemeMode()
  const isDark = theme === 'dark'
  const [activeIdx, setActiveIdx] = useState(0)

  const accentText = isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'

  return (
    <div
      className={`relative overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#08090C] text-[#F4F4F5]' : 'bg-[#F4F8FD] text-[#0B0D12]'
      }`}
    >
      <PageBackdrop theme={theme} />

      {/* 1. Core Capabilities & Deliverables */}
      <section className="relative z-10 bg-transparent pt-28 pb-16 sm:pt-32 sm:pb-24">
        <SectionOrnaments variant="work" theme={theme} />

        <div className="shell relative z-10 space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
              01 / Capabilities &amp; Services
            </span>
            <h1
              className={`font-display text-[clamp(34px,5.2vw,62px)] tracking-[-0.035em] leading-[1.03] ${
                isDark ? 'text-white' : 'text-[#0B0D12]'
              }`}
            >
              <span className="font-light">End-to-End Craft Across </span>
              <span className="font-extrabold">Design, Web &amp; Photography.</span>
            </h1>
            <p className={`max-w-2xl font-sans text-sm leading-relaxed font-light sm:text-base ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
              From visual brand direction and UI/UX prototyping to production web engineering, API integration, and
              editorial imagery.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {DISCIPLINE_PILLARS.map((pillar, idx) => {
              const selected = activeIdx === idx
              return (
                <div
                  key={pillar.code}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex cursor-pointer flex-col justify-between gap-6 rounded-3xl border p-7 backdrop-blur-md transition-all duration-300 ${
                    selected
                      ? isDark
                        ? 'border-[#3B82F6]/45 bg-[#0E131D]/90 shadow-[0_20px_50px_rgba(0,0,0,0.45)]'
                        : 'border-[#245bdb]/35 bg-white/95 shadow-[0_18px_45px_rgba(11,13,18,0.08)]'
                      : isDark
                        ? 'border-white/10 bg-white/[0.03] hover:border-white/25'
                        : 'border-zinc-200/80 bg-white/65 hover:border-zinc-300'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                        {pillar.code} · {pillar.shortTag}
                      </span>
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-full border ${
                          isDark
                            ? 'border-white/12 bg-white/[0.05] text-[#93C5FD]'
                            : 'border-zinc-200 bg-[#F4F8FD] text-[#245bdb]'
                        }`}
                      >
                        <DisciplineIcon discipline={pillar.discipline} className="h-4 w-4" />
                      </span>
                    </div>

                    <h2 className={`font-display text-2xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                      {pillar.discipline === 'Web Development' ? 'Web Engineering & AI' : pillar.title}
                    </h2>

                    <p className={`font-sans text-sm leading-relaxed font-light ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
                      {pillar.focusNote}
                    </p>
                  </div>

                  <div className={`space-y-3 border-t pt-5 ${isDark ? 'border-white/10' : 'border-zinc-200/70'}`}>
                    <p
                      className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${
                        isDark ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                    >
                      Key Deliverables
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {pillar.deliverables.map((item) => (
                        <span
                          key={item}
                          className={`inline-flex items-center rounded-full border px-3 py-1 font-sans text-xs font-medium ${
                            isDark
                              ? 'border-white/12 bg-white/[0.05] text-zinc-200'
                              : 'border-zinc-200/80 bg-[#F4F8FD] text-[#0B0D12]'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 2. End-to-End Workflow */}
      <section className="relative z-10 bg-transparent py-16 sm:py-24">
        <div className="shell space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                02 / Delivery Process
              </span>
              <h2 className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-light">End-to-End </span>
                <span className="font-extrabold">Workflow</span>
              </h2>
            </div>
            <span
              className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                isDark ? 'text-zinc-400' : 'text-zinc-500'
              }`}
            >
              Concept → Testing &amp; Launch
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className={`space-y-3 rounded-2xl border p-6 backdrop-blur-md ${
                  isDark
                    ? 'border-white/10 bg-white/[0.03]'
                    : 'border-zinc-200/80 bg-white/75 shadow-2xs'
                }`}
              >
                <span className={`inline-block font-sans text-xs font-semibold tracking-[0.18em] ${accentText}`}>
                  {item.step}
                </span>
                <h3 className={`font-display text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  {item.title}
                </h3>
                <p className={`font-sans text-sm leading-relaxed font-light ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. All 28 Official Stack Logos Grouped by Discipline */}
      <section className="relative z-10 bg-transparent py-16 sm:py-24">
        <div className="shell space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                03 / Tools &amp; Stack
              </span>
              <h2 className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-light">Full 28-Tool </span>
                <span className="font-extrabold">Ecosystem</span>
              </h2>
            </div>
            <Link
              to="/work"
              className={`inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
                isDark ? 'text-[#93C5FD] hover:text-white' : 'text-[#245bdb] hover:text-[#0B0D12]'
              }`}
            >
              <span>See Case Studies</span>
              <span>→</span>
            </Link>
          </div>

          <div className="space-y-10">
            {DISCIPLINE_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className={`space-y-5 border-t pt-8 ${isDark ? 'border-white/10' : 'border-zinc-200/80'}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                    {pillar.discipline === 'Web Development' ? 'Web Engineering & AI' : pillar.title}
                  </h3>
                  <span
                    className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${
                      isDark ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    {pillar.stackKeys.length} Tools
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                  {pillar.stackKeys.map((key) => {
                    const item = getStackItem(key)
                    return (
                      <div
                        key={key}
                        className="group flex flex-col items-center gap-2 text-center transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <span
                          className={`inline-flex items-center justify-center rounded-2xl border p-2.5 ${
                            isDark
                              ? 'border-white/10 bg-white/95 shadow-sm'
                              : 'border-zinc-200/70 bg-white/90 shadow-2xs'
                          }`}
                        >
                          <StackLogoIcon stackKey={key} className="h-12 w-12 sm:h-14 sm:w-14" />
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
            ))}
          </div>

          {/* 4. CTA Strip */}
          <div
            className={`flex flex-col items-start justify-between gap-6 rounded-3xl border p-8 backdrop-blur-md sm:flex-row sm:items-center sm:p-10 ${
              isDark
                ? 'border-white/12 bg-[#0E131D]/85'
                : 'border-zinc-200/80 bg-white/85 shadow-sm'
            }`}
          >
            <div className="space-y-1.5">
              <p className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                Ready to Collaborate
              </p>
              <h3 className={`font-display text-2xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                Have a product, brand, or visual story in mind?
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/work"
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-2.5 font-sans text-xs font-semibold transition-colors ${
                  isDark
                    ? 'border-white/15 bg-white/[0.05] text-white hover:border-[#3B82F6] hover:text-[#93C5FD]'
                    : 'border-zinc-300 bg-white text-[#0B0D12] hover:border-[#245bdb] hover:text-[#245bdb]'
                }`}
              >
                <span>Browse Work</span>
              </Link>
              <Link
                to="/contact"
                className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 font-sans text-xs font-semibold text-white transition-colors ${
                  isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                }`}
              >
                <span>Start Project Inquiry</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
