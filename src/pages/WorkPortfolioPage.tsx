import { useMemo } from 'react'
import { useLoaderData, useSearchParams } from 'react-router'
import { DISCIPLINE_FILTERS, resolveProjectDiscipline } from '@/data/projects'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { Project, ProjectDiscipline } from '@/types'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'
import { PageBackdrop } from '@/components/prototypes/PageBackdrop'
import { DisciplineIcon } from '@/components/prototypes/PortfolioIcons'
import { UnifiedProjectGrid } from '@/components/prototypes/UnifiedProjectGrid'

const WORK_DISCIPLINES = DISCIPLINE_FILTERS.filter(
  (filter): filter is ProjectDiscipline => filter !== 'All',
)

function parseCategoryParam(raw: string | null): ProjectDiscipline | null {
  if (!raw) return null
  const match = WORK_DISCIPLINES.find((item) => item.toLowerCase() === raw.trim().toLowerCase())
  return match ?? null
}

export default function WorkPortfolioPage() {
  const projects = useLoaderData() as Project[]
  const [searchParams, setSearchParams] = useSearchParams()
  const [theme] = useUnifiedThemeMode()
  const isDark = theme === 'dark'

  const workFilter: ProjectDiscipline =
    parseCategoryParam(searchParams.get('category')) ?? 'Design'

  usePageMeta(
    'Work | Mahesa Alghifari',
    'Curated archive of UI/UX design systems, web engineering platforms, and editorial photography projects.',
  )

  const filteredProjects = useMemo(
    () => projects.filter((project) => resolveProjectDiscipline(project) === workFilter),
    [projects, workFilter],
  )

  function handleSelectDiscipline(discipline: ProjectDiscipline) {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('category', discipline)
    setSearchParams(nextParams, { replace: true })
  }

  const accentText = isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'

  return (
    <div
      className={`relative overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#08090C] text-[#F4F4F5]' : 'bg-[#F4F8FD] text-[#0B0D12]'
      }`}
    >
      <PageBackdrop theme={theme} />

      <section className="relative z-10 min-h-[100svh] bg-transparent pt-32 pb-24 sm:pt-36 sm:pb-32">
        <div className="shell relative z-10 space-y-14 sm:space-y-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                  01 / Project Archive
                </span>
                <span
                  className={`rounded-full border px-3 py-0.5 font-sans text-[11px] font-medium tracking-[0.14em] uppercase ${
                    isDark
                      ? 'border-white/12 bg-white/[0.05] text-zinc-300'
                      : 'border-zinc-300/80 bg-white/80 text-zinc-700'
                  }`}
                >
                  {filteredProjects.length} {workFilter}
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

              <p
                className={`font-sans text-sm leading-relaxed font-light sm:text-base ${
                  isDark ? 'text-zinc-300' : 'text-zinc-600'
                }`}
              >
                Explore curated case studies tailored by craft—from UI/UX systems and web platforms to visual
                photography series.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter projects by discipline">
              {WORK_DISCIPLINES.map((filter) => {
                const active = workFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectDiscipline(filter)}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 font-sans text-xs font-medium transition-colors ${
                      active
                        ? isDark
                          ? 'bg-[#3B82F6] text-white'
                          : 'bg-[#0B0D12] text-white'
                        : isDark
                          ? 'bg-[#101218]/85 text-zinc-400 hover:bg-[#151922] hover:text-white'
                          : 'bg-white/85 text-zinc-600 hover:bg-white hover:text-[#0B0D12]'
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
    </div>
  )
}
