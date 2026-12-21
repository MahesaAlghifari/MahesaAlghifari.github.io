import { useState } from 'react'
import { Reveal } from '@/components/ui/Reveal'
import { splitRoleSubtitle, VISIBLE_EXPERIENCE_ROWS } from '@/data/portfolioExtended'
import { EXPERIENCE_ID_BY_PERIOD, HOME_COPY } from '@/data/translations'
import { pickLang, useSiteLanguage } from '@/utils/siteLanguage'
import { ExperienceInstitutionLogo } from './PartnerLogosStrip'

interface PrototypeExperienceTimelineProps {
  theme: 'light' | 'dark'
}

export function PrototypeExperienceTimeline({ theme }: PrototypeExperienceTimelineProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0)
  const [lang] = useSiteLanguage()
  const isDark = theme === 'dark'

  function handleNodeClick(index: number) {
    setExpandedIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section
      id="experience"
      className="relative z-10 scroll-mt-24 bg-transparent py-14 sm:py-20"
    >
      <div className="shell">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 sm:mb-12">
          <div>
            <span
              className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
              }`}
            >
              {pickLang(lang, HOME_COPY.experience.eyebrow)}
            </span>
            <h2
              className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${
                isDark ? 'text-white' : 'text-[#0B0D12]'
              }`}
            >
              <span className="font-light">{pickLang(lang, HOME_COPY.experience.titleLight)}</span>
              <span className="font-extrabold">{pickLang(lang, HOME_COPY.experience.titleBold)}</span>
            </h2>
          </div>
          <span
            className={`hidden font-sans text-[11px] font-medium tracking-[0.2em] uppercase sm:inline-block ${
              isDark ? 'text-zinc-400' : 'text-zinc-500'
            }`}
          >
            {pickLang(lang, HOME_COPY.experience.hint)}
          </span>
        </div>

        {/* Center-Line Timeline */}
        <div className="relative overflow-x-clip">
          <div
            aria-hidden="true"
            className={`absolute top-2 bottom-2 left-5 w-px overflow-hidden md:left-1/2 md:-translate-x-1/2 ${
              isDark ? 'bg-white/15' : 'bg-zinc-300/80'
            }`}
          >
            <span
              className={`animate-timeline-flow block h-14 w-px bg-gradient-to-b from-transparent to-transparent ${
                isDark ? 'via-[#60A5FA]' : 'via-[#245bdb]'
              }`}
            />
          </div>

          <div className="space-y-8 md:space-y-12">
            {VISIBLE_EXPERIENCE_ROWS.slice(0, 5).map((row, idx) => {
              const isOpen = expandedIndex === idx
              const isRightSide = idx % 2 === 1
              const nodeNumber = String(idx + 1).padStart(2, '0')
              const localized = lang === 'id' ? EXPERIENCE_ID_BY_PERIOD[row.period] : undefined
              const displayRole = localized?.role ?? row.role
              const displayDuration = localized?.durationLabel ?? row.durationLabel
              const displaySummary = localized?.summary ?? row.summary
              const displayOutcome = localized?.outcome ?? row.outcome

              return (
                <div
                  key={row.period + row.role}
                  className="relative grid grid-cols-1 items-start md:grid-cols-2"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`${isOpen ? pickLang(lang, HOME_COPY.experience.collapse) : pickLang(lang, HOME_COPY.experience.expand)} ${displayRole}`}
                    onClick={() => handleNodeClick(idx)}
                    className={`absolute top-0 left-0 z-20 flex h-10 w-10 items-center justify-center rounded-full font-sans text-xs font-semibold tracking-wider transition-all duration-300 sm:h-11 sm:w-11 md:left-1/2 md:-translate-x-1/2 ${
                      isOpen
                        ? isDark
                          ? 'scale-110 bg-[#3B82F6] text-white shadow-[0_0_24px_rgba(59,130,246,0.55)] ring-4 ring-[#3B82F6]/20'
                          : 'scale-110 bg-[#245bdb] text-white shadow-[0_10px_24px_rgba(36,91,219,0.35)] ring-4 ring-[#245bdb]/20'
                        : isDark
                          ? 'border border-white/25 bg-[#0C1018] text-zinc-300 hover:scale-105 hover:border-[#93C5FD] hover:text-white'
                          : 'border border-zinc-300 bg-white text-zinc-600 hover:scale-105 hover:border-[#245bdb] hover:text-[#245bdb]'
                    }`}
                  >
                    {isOpen && (
                      <span
                        aria-hidden="true"
                        className={`animate-beacon-ping pointer-events-none absolute inset-0 rounded-full ${
                          isDark ? 'bg-[#3B82F6]/45' : 'bg-[#245bdb]/35'
                        }`}
                      />
                    )}
                    <span className="relative z-10">{nodeNumber}</span>
                  </button>

                  <Reveal
                    delay={idx * 70}
                    variant={isRightSide ? 'right' : 'left'}
                    className={`pl-14 sm:pl-16 md:pl-0 ${
                      isRightSide
                        ? 'md:col-start-2 md:pl-14'
                        : 'md:col-start-1 md:pr-14 md:text-right'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleNodeClick(idx)}
                      className={`group w-full text-left ${isRightSide ? '' : 'md:text-right'}`}
                    >
                      <div
                        className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                          isRightSide ? '' : 'md:text-right'
                        }`}
                      >
                        <span
                          className={`transition-colors ${
                            isOpen
                              ? isDark
                                ? 'text-[#93C5FD]'
                                : 'text-[#245bdb]'
                              : isDark
                                ? 'text-zinc-400'
                                : 'text-zinc-500'
                          }`}
                        >
                          {row.period}
                        </span>
                      </div>

                      <h3
                        className={`mt-2 font-display text-xl tracking-tight transition-colors sm:text-2xl ${
                          isOpen ? 'font-extrabold' : 'font-light'
                        } ${
                          isDark
                            ? isOpen
                              ? 'text-white'
                              : 'text-zinc-300 group-hover:text-[#93C5FD]'
                            : isOpen
                              ? 'text-[#0B0D12]'
                              : 'text-zinc-700 group-hover:text-[#245bdb]'
                        }`}
                      >
                        {(() => {
                          const [mainRole, subRole] = splitRoleSubtitle(displayRole)
                          if (!isOpen || !subRole) return displayRole
                          return (
                            <>
                              {mainRole}
                              <span className="block">{subRole}</span>
                            </>
                          )
                        })()}
                      </h3>

                      <div
                        className={`mt-1.5 flex items-center gap-2.5 ${
                          isRightSide ? '' : 'md:flex-row-reverse md:justify-start'
                        }`}
                      >
                        <ExperienceInstitutionLogo
                          logoUrl={row.logoUrl}
                          darkLogoUrl={row.darkLogoUrl}
                          logoShape={row.logoShape}
                          alt={row.place}
                          isDark={isDark}
                        />
                        <p
                          className={`min-w-0 font-sans text-xs font-light ${
                            isDark ? 'text-zinc-400' : 'text-zinc-500'
                          }`}
                        >
                          {row.place}
                        </p>
                      </div>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-2.5 pt-4">
                          <p
                            className={`font-sans text-sm leading-relaxed font-light sm:text-base ${
                              isDark ? 'text-zinc-300' : 'text-zinc-700'
                            }`}
                          >
                            {displaySummary}
                          </p>
                          <p
                            className={`font-sans text-xs font-medium tracking-wide ${
                              isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
                            }`}
                          >
                            {displayOutcome} · {displayDuration}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
