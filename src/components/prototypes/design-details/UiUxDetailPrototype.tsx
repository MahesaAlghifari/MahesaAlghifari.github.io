import { useState } from 'react'
import { IconArrowUpRight } from '../PortfolioIcons'
import { ArchetypeHero, type PrototypeThemeTokens, MetricStrip, SectionHeading } from './ArchetypeShared'

interface UiUxDetailPrototypeProps {
  tokens: PrototypeThemeTokens
}

type DevicePreviewMode = 'desktop' | 'mobile'

const PAIN_POINTS = [
  'Fragmented post-apprenticeship tracking across 34 provinces.',
  'Low module completion (38%) on mobile screens due to dense tables.',
  'No unified design tokens between ministry web portals.',
]

const UX_SOLUTIONS = [
  'Single onboarding flow syncing NIK & apprenticeship cohort automatically.',
  'Card-based mobile learning path with bite-sized progress checkpoints.',
  'Reusable 64-token Figma + Tailwind component library for rapid shipping.',
]

const FLOW_STEPS = [
  { step: '01', title: 'Onboarding', note: 'Cohort verify & role profile' },
  { step: '02', title: 'Course Module', note: 'Video, quiz & mentor review' },
  { step: '03', title: 'Certification', note: 'Digital credential & job match' },
]

const COLOR_TOKENS = [
  { name: 'Primary Brand', hex: '#245BDB', role: 'Primary actions & progress' },
  { name: 'Electric Focus', hex: '#3B82F6', role: 'Dark surface emphasis' },
  { name: 'Verified Emerald', hex: '#10B981', role: 'Completed modules & pass' },
  { name: 'Slate Surface', hex: '#0E131D', role: 'High-contrast dark panels' },
]

/** Archetype 01: UI/UX Product Case Study with Problem/Flow, Device Switcher, and Mini Design System. */
export function UiUxDetailPrototype({ tokens }: UiUxDetailPrototypeProps) {
  const [device, setDevice] = useState<DevicePreviewMode>('desktop')
  const [sampleComplete, setSampleComplete] = useState(true)
  const { isDark, accentText, mutedText, bodyText, dividerBorder, panelClass, subPanelClass } = tokens

  return (
    <div className="space-y-12 sm:space-y-16">
      <ArchetypeHero
        tokens={tokens}
        eyebrow="01 · UI/UX Design Archetype"
        titleLight="Kemnaker Alumni LMS"
        titleBold="Mobile & Web Product"
        summary="End-to-end product architecture for a nationwide apprenticeship alumni Learning Management System, built from user research and modular Figma tokens to production-ready frontend screens."
        meta={[
          { label: 'Scope', value: 'User Research · Design System · Prototyping' },
          { label: 'Role', value: 'UI/UX Designer & Frontend' },
          { label: 'Platform', value: 'Web & Mobile' },
          { label: 'Timeline', value: 'Nov 2025 – Aug 2026' },
        ]}
        actionSlot={
          <button
            type="button"
            onClick={() => document.getElementById('uiux-device-stage')?.scrollIntoView({ behavior: 'smooth' })}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 font-sans text-xs font-semibold text-white transition-colors ${
              isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
            }`}
          >
            <span>Inspect Interactive Prototype</span>
            <IconArrowUpRight className="h-3.5 w-3.5" />
          </button>
        }
      />

      {/* Problem & User Flow Strip */}
      <section className="space-y-8">
        <SectionHeading
          tokens={tokens}
          index="01 / Discovery & Flow"
          titleLight="Problem Framing &"
          titleBold="User Journey"
          rightNote="Pain Points vs UX Solutions"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className={`space-y-3 p-5 sm:p-6 ${panelClass}`}>
            <span className={`inline-block font-sans text-[11px] font-semibold tracking-[0.18em] uppercase ${mutedText}`}>
              Pain Points
            </span>
            <ul className="space-y-2.5">
              {PAIN_POINTS.map((point) => (
                <li key={point} className={`flex items-start gap-2.5 font-sans text-sm font-light ${bodyText}`}>
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`space-y-3 p-5 sm:p-6 ${panelClass}`}>
            <span className={`inline-block font-sans text-[11px] font-semibold tracking-[0.18em] uppercase ${accentText}`}>
              UX Solutions
            </span>
            <ul className="space-y-2.5">
              {UX_SOLUTIONS.map((item) => (
                <li key={item} className={`flex items-start gap-2.5 font-sans text-sm font-light ${bodyText}`}>
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Step Diagram */}
        <div className={`grid grid-cols-1 divide-y border-y sm:grid-cols-3 sm:divide-x sm:divide-y-0 ${dividerBorder}`}>
          {FLOW_STEPS.map((flow, index) => (
            <div key={flow.step} className="relative flex flex-col gap-1.5 px-4 py-5 sm:px-6">
              <div className="flex items-center justify-between">
                <span className={`font-sans text-[11px] font-semibold tracking-[0.18em] uppercase ${accentText}`}>
                  Step {flow.step}
                </span>
                {index < FLOW_STEPS.length - 1 && (
                  <span aria-hidden="true" className={`hidden font-sans text-xs sm:inline ${mutedText}`}>
                    →
                  </span>
                )}
              </div>
              <p className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                {flow.title}
              </p>
              <p className={`font-sans text-xs font-light ${mutedText}`}>{flow.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Device Switcher */}
      <section id="uiux-device-stage" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionHeading
            tokens={tokens}
            index="02 / Interactive Preview"
            titleLight="Multi-Device"
            titleBold="UI Mockup"
          />

          <div
            role="tablist"
            aria-label="Preview device viewport"
            className={`inline-flex rounded-full border p-1 ${dividerBorder} ${
              isDark ? 'bg-white/[0.03]' : 'bg-white/80'
            }`}
          >
            {(['desktop', 'mobile'] as const).map((mode) => {
              const active = device === mode
              return (
                <button
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDevice(mode)}
                  className={`rounded-full px-4 py-1.5 font-sans text-xs font-semibold capitalize transition-colors ${
                    active
                      ? isDark
                        ? 'bg-[#3B82F6] text-white'
                        : 'bg-[#0B0D12] text-white'
                      : mutedText
                  }`}
                >
                  {mode === 'desktop' ? 'Desktop (16:9)' : 'Mobile (9:19)'}
                </button>
              )
            })}
          </div>
        </div>

        <div className={`p-4 sm:p-8 ${panelClass}`}>
          {device === 'desktop' ? (
            <div className={`mx-auto aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-xl border ${dividerBorder} ${
              isDark ? 'bg-[#090C12]' : 'bg-white'
            }`}>
              {/* Simulated Browser Chrome */}
              <div className={`flex items-center justify-between border-b px-4 py-2.5 ${dividerBorder}`}>
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className={`font-sans text-[10px] font-medium tracking-wider ${mutedText}`}>
                  lms-alumni.kemnaker.go.id/dashboard
                </span>
                <span className="w-10" />
              </div>

              {/* Desktop Dashboard Content */}
              <div className="grid h-[calc(100%-38px)] grid-cols-12 gap-3 p-3 sm:gap-4 sm:p-5">
                <aside className={`hidden space-y-2 rounded-lg p-3 sm:col-span-3 sm:block ${subPanelClass}`}>
                  <div className="h-3 w-20 rounded bg-[#245bdb]/30" />
                  <div className="space-y-1.5 pt-2">
                    <div className={`rounded-md px-2.5 py-1.5 font-sans text-[11px] font-semibold ${
                      isDark ? 'bg-[#3B82F6]/20 text-[#93C5FD]' : 'bg-[#245bdb]/10 text-[#245bdb]'
                    }`}>
                      Overview
                    </div>
                    <div className={`px-2.5 py-1 font-sans text-[11px] ${mutedText}`}>Learning Path</div>
                    <div className={`px-2.5 py-1 font-sans text-[11px] ${mutedText}`}>Certificates</div>
                    <div className={`px-2.5 py-1 font-sans text-[11px] ${mutedText}`}>Job Board</div>
                  </div>
                </aside>

                <div className="col-span-12 flex flex-col justify-between gap-3 sm:col-span-9">
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { k: 'Progress', v: '84%' },
                      { k: 'Completed', v: '12 / 14' },
                      { k: 'Verified', v: 'BNSP Ready' },
                    ].map((card) => (
                      <div key={card.k} className={`p-2.5 sm:p-3 ${subPanelClass}`}>
                        <p className={`font-sans text-[9px] uppercase sm:text-[10px] ${mutedText}`}>{card.k}</p>
                        <p className={`mt-1 font-display text-xs font-extrabold sm:text-base ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                          {card.v}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className={`flex-1 space-y-2.5 p-3 sm:p-4 ${subPanelClass}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-display text-xs font-bold sm:text-sm ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                        Active Cohort: UI/UX &amp; Frontend Track
                      </span>
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-sans text-[10px] font-semibold text-emerald-400">
                        On Track
                      </span>
                    </div>
                    <div className={`h-2 w-full overflow-hidden rounded-full ${isDark ? 'bg-white/10' : 'bg-zinc-200'}`}>
                      <div className="h-full w-[84%] rounded-full bg-[#245bdb]" />
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div className={`rounded-lg border p-2 ${dividerBorder}`}>
                        <p className={`font-sans text-[10px] font-semibold ${accentText}`}>Module 08</p>
                        <p className={`font-sans text-[11px] ${bodyText}`}>API Integration Lab</p>
                      </div>
                      <div className={`rounded-lg border p-2 ${dividerBorder}`}>
                        <p className={`font-sans text-[10px] font-semibold ${accentText}`}>Module 09</p>
                        <p className={`font-sans text-[11px] ${bodyText}`}>Capstone Assessment</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div
                className={`aspect-[9/19] w-full max-w-[260px] overflow-hidden rounded-[2rem] border-4 p-3.5 shadow-xl ${
                  isDark ? 'border-white/15 bg-[#090C12]' : 'border-zinc-900 bg-white'
                }`}
              >
                <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-zinc-500/30" />
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`font-sans text-[10px] font-semibold uppercase ${accentText}`}>
                      Alumni App
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                  <p className={`font-display text-base font-extrabold leading-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                    Continue Learning
                  </p>
                  <div className={`space-y-2 p-3 ${subPanelClass}`}>
                    <p className={`font-sans text-[10px] uppercase ${mutedText}`}>Progress · 84%</p>
                    <div className={`h-1.5 w-full rounded-full ${isDark ? 'bg-white/10' : 'bg-zinc-200'}`}>
                      <div className="h-full w-[84%] rounded-full bg-[#245bdb]" />
                    </div>
                    <p className={`font-sans text-xs font-semibold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                      Module 08: API Testing
                    </p>
                  </div>
                  <div className="space-y-2 pt-1">
                    {FLOW_STEPS.map((s) => (
                      <div key={s.step} className={`flex items-center justify-between p-2.5 ${subPanelClass}`}>
                        <div>
                          <p className={`font-sans text-[11px] font-semibold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                            {s.title}
                          </p>
                          <p className={`font-sans text-[10px] ${mutedText}`}>{s.note}</p>
                        </div>
                        <span className={`font-sans text-[10px] font-bold ${accentText}`}>{s.step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Mini Design System Specimen */}
      <section className="space-y-6">
        <SectionHeading
          tokens={tokens}
          index="03 / Design Tokens"
          titleLight="Mini Design"
          titleBold="System Specimen"
          rightNote="Tokens & Interactive States"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className={`space-y-4 p-5 lg:col-span-5 ${panelClass}`}>
            <p className={`font-sans text-[11px] font-semibold tracking-[0.18em] uppercase ${mutedText}`}>
              Semantic Color Tokens
            </p>
            <div className="space-y-2.5">
              {COLOR_TOKENS.map((token) => (
                <div key={token.hex} className={`flex items-center justify-between gap-3 p-2.5 ${subPanelClass}`}>
                  <div className="flex items-center gap-3">
                    <span
                      className="h-7 w-7 shrink-0 rounded-lg border border-black/10"
                      style={{ backgroundColor: token.hex }}
                    />
                    <div>
                      <p className={`font-sans text-xs font-semibold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                        {token.name}
                      </p>
                      <p className={`font-sans text-[11px] ${mutedText}`}>{token.role}</p>
                    </div>
                  </div>
                  <span className={`font-sans text-xs font-medium ${accentText}`}>{token.hex}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`space-y-4 p-5 lg:col-span-7 ${panelClass}`}>
            <p className={`font-sans text-[11px] font-semibold tracking-[0.18em] uppercase ${mutedText}`}>
              Type Scale &amp; Component States
            </p>
            <div className={`space-y-2 border-b pb-4 ${dividerBorder}`}>
              <p className={`font-display text-2xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                Display / Manrope Extrabold 32px
              </p>
              <p className={`font-sans text-base font-medium ${bodyText}`}>
                Heading / Inter Medium 16px
              </p>
              <p className={`font-sans text-sm font-light ${mutedText}`}>
                Body / Inter Light 14px · Micro Label 11px Uppercase
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setSampleComplete((prev) => !prev)}
                className={`rounded-full px-4 py-2 font-sans text-xs font-semibold text-white transition-colors ${
                  isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                }`}
              >
                Toggle State Button
              </button>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-xs font-medium ${
                  sampleComplete
                    ? 'bg-emerald-500/15 text-emerald-500'
                    : 'bg-amber-500/15 text-amber-500'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {sampleComplete ? 'Verified Badge' : 'Pending Review'}
              </span>

              <div className={`rounded-xl px-3.5 py-2 ${subPanelClass}`}>
                <span className={`font-sans text-xs font-medium ${bodyText}`}>Interactive Card Token</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <MetricStrip
        tokens={tokens}
        metrics={[
          { value: '84%', label: 'Completion Rate', note: 'Up from 38% legacy baseline' },
          { value: '-42%', label: 'Task Time', note: 'Streamlined onboarding & grading' },
          { value: '64', label: 'UI Components', note: 'Unified Figma & Tailwind tokens' },
        ]}
      />
    </div>
  )
}
