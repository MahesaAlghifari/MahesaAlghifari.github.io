import { useState } from 'react'
import { EXPERIENCE_ROWS } from '@/data/portfolioExtended'
import { SectionOrnaments } from './SectionOrnaments'

interface PrototypeExperienceTimelineProps {
  theme: 'light' | 'dark'
}

export function PrototypeExperienceTimeline({ theme }: PrototypeExperienceTimelineProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0)
  const isDark = theme === 'dark'

  function handleNodeClick(index: number) {
    setExpandedIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 overflow-hidden bg-transparent py-16 sm:py-24"
    >
      <SectionOrnaments variant="experience" theme={theme} />

      <div className="shell relative z-10">
        <div className="mb-14 flex items-end justify-between">
          <div>
            <span
              className={`font-mono text-xs font-semibold tracking-[0.2em] uppercase ${
                isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
              }`}
            >
              06 / ARCHITECTURAL CHRONOLOGY
            </span>
            <h2
              className={`mt-1 font-display text-3xl font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-[#0B0D12]'
              }`}
            >
              Experience
            </h2>
          </div>
          <span className="font-mono text-xs text-zinc-500">CLICK NODE TO EXPAND</span>
        </div>

        {/* Timeline Axis */}
        <div className="relative">
          {/* Vertical Center Line (Desktop) / Left Line (Mobile) */}
          <div
            aria-hidden="true"
            className={`absolute top-2 bottom-2 left-5 w-px md:left-1/2 md:-translate-x-1/2 ${
              isDark ? 'bg-white/15' : 'bg-zinc-300/80'
            }`}
          />

          <div className="space-y-12">
            {EXPERIENCE_ROWS.map((row, idx) => {
              const isOpen = expandedIndex === idx
              const isRightSide = idx % 2 === 1
              const nodeNumber = String(idx + 1).padStart(2, '0')

              return (
                <div
                  key={row.period + row.role}
                  className="relative grid grid-cols-1 items-start md:grid-cols-2"
                >
                  {/* Interactive Center Number Node */}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${row.role}`}
                    onClick={() => handleNodeClick(idx)}
                    className={`absolute top-0 left-0 z-20 flex h-11 w-11 items-center justify-center rounded-full font-mono text-xs font-bold transition-all duration-300 md:left-1/2 md:-translate-x-1/2 ${
                      isOpen
                        ? isDark
                          ? 'scale-110 bg-[#3B82F6] text-white shadow-[0_0_24px_rgba(59,130,246,0.55)] ring-4 ring-[#3B82F6]/20'
                          : 'scale-110 bg-[#245bdb] text-white shadow-[0_10px_24px_rgba(36,91,219,0.35)] ring-4 ring-[#245bdb]/20'
                        : isDark
                          ? 'border border-white/25 bg-[#0C1018] text-zinc-300 hover:scale-105 hover:border-[#93C5FD] hover:text-white'
                          : 'border border-zinc-300 bg-white text-zinc-600 hover:scale-105 hover:border-[#245bdb] hover:text-[#245bdb]'
                    }`}
                  >
                    {nodeNumber}
                  </button>

                  {/* Content Column Alternating Left/Right on Desktop */}
                  <div
                    className={`pl-16 md:pl-0 ${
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
                        className={`flex items-center gap-3 font-mono text-xs ${
                          isRightSide ? '' : 'md:justify-end'
                        }`}
                      >
                        <span
                          className={`font-semibold transition-colors ${
                            isOpen
                              ? isDark
                                ? 'text-[#93C5FD]'
                                : 'text-[#245bdb]'
                              : 'text-zinc-500'
                          }`}
                        >
                          {row.period}
                        </span>
                        <span className="text-zinc-400">·</span>
                        <span className="text-zinc-500 uppercase">{row.discipline}</span>
                      </div>

                      <h3
                        className={`mt-2 font-display text-xl font-extrabold tracking-tight transition-colors sm:text-2xl ${
                          isDark
                            ? isOpen
                              ? 'text-white'
                              : 'text-zinc-200 group-hover:text-[#93C5FD]'
                            : isOpen
                              ? 'text-[#0B0D12]'
                              : 'text-zinc-700 group-hover:text-[#245bdb]'
                        }`}
                      >
                        {row.role}
                      </h3>

                      <p className="mt-1 font-mono text-xs text-zinc-500">{row.place}</p>
                    </button>

                    {/* Smooth Expand Accordion */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-2.5 pt-4">
                          <p
                            className={`text-sm leading-relaxed sm:text-base ${
                              isDark ? 'text-zinc-300' : 'text-zinc-700'
                            }`}
                          >
                            {row.summary}
                          </p>
                          <p
                            className={`font-mono text-xs font-semibold ${
                              isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
                            }`}
                          >
                            {row.outcome} · {row.durationLabel}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
