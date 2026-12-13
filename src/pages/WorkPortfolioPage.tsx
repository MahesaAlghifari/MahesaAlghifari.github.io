import { useMemo, useState } from 'react'
import { useLoaderData, useRouteLoaderData } from 'react-router'
import { DISCIPLINE_FILTERS, resolveProjectDiscipline } from '@/data/projects'
import { SITE_SETTINGS } from '@/data/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { Project, ProjectDiscipline, SiteSettings } from '@/types'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'
import { PageBackdrop } from '@/components/prototypes/PageBackdrop'
import { DisciplineIcon } from '@/components/prototypes/PortfolioIcons'
import { PrototypeContactSection } from '@/components/prototypes/PrototypeContactSection'
import { SectionOrnaments } from '@/components/prototypes/SectionOrnaments'
import { UnifiedProjectGrid } from '@/components/prototypes/UnifiedProjectGrid'

export default function WorkPortfolioPage() {
  const projects = useLoaderData() as Project[]
  const settings = (useRouteLoaderData('root') as SiteSettings | undefined) ?? SITE_SETTINGS
  const [theme] = useUnifiedThemeMode()
  const isDark = theme === 'dark'
  const [workFilter, setWorkFilter] = useState<'All' | ProjectDiscipline>('All')

  usePageMeta(
    'Work | Mahesa Alghifari',
    'Complete archive of UI/UX design systems, full-stack web engineering, and editorial photography projects.',
  )

  const filteredProjects = useMemo(() => {
    if (workFilter === 'All') return projects
    return projects.filter((project) => resolveProjectDiscipline(project) === workFilter)
  }, [projects, workFilter])

  const accentText = isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'

  return (
    <div
      className={`relative overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#08090C] text-[#F4F4F5]' : 'bg-[#F4F8FD] text-[#0B0D12]'
      }`}
    >
      <PageBackdrop theme={theme} />

      {/* 1. Full Project Archive */}
      <section className="relative z-10 min-h-[100svh] bg-transparent pt-28 pb-16 sm:pt-32 sm:pb-24">
        <SectionOrnaments variant="work" theme={theme} />

        <div className="shell relative z-10 space-y-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                  01 / Full Project Archive
                </span>
                <span
                  className={`rounded-full border px-3 py-0.5 font-sans text-[11px] font-medium tracking-[0.14em] uppercase ${
                    isDark
                      ? 'border-white/12 bg-white/[0.05] text-zinc-300'
                      : 'border-zinc-300/80 bg-white/80 text-zinc-700'
                  }`}
                >
                  {filteredProjects.length} Projects
                </span>
              </div>

              <h1
                className={`font-display text-[clamp(34px,5.2vw,60px)] tracking-[-0.035em] leading-[1.04] ${
                  isDark ? 'text-white' : 'text-[#0B0D12]'
                }`}
              >
                <span className="font-light">Selected </span>
                <span className="font-extrabold">Work &amp; Case Studies</span>
              </h1>

              <p className={`font-sans text-sm leading-relaxed font-light sm:text-base ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
                Browse all projects across visual &amp; UI/UX design, web engineering, and editorial photography.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {DISCIPLINE_FILTERS.map((filter) => {
                const active = workFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setWorkFilter(filter)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-colors ${
                      active
                        ? isDark
                          ? 'bg-[#3B82F6] text-white'
                          : 'bg-[#0B0D12] text-white'
                        : isDark
                          ? 'bg-[#101218]/80 text-zinc-400 hover:bg-[#151922] hover:text-white'
                          : 'bg-white/80 text-zinc-600 hover:bg-white hover:text-[#0B0D12]'
                    }`}
                  >
                    <DisciplineIcon discipline={filter} className="h-3.5 w-3.5" />
                    <span>{filter}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <UnifiedProjectGrid projects={filteredProjects} isDark={isDark} />
        </div>
      </section>

      {/* 2. Collaboration CTA */}
      <PrototypeContactSection settings={settings} variantStyle={isDark ? 'darkroom' : 'swiss'} />
    </div>
  )
}
