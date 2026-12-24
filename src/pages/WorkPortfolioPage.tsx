import { useMemo } from 'react'
import { useLoaderData, useSearchParams } from 'react-router'
import { DISCIPLINE_FILTERS, resolveProjectDiscipline } from '@/data/projects'
import { PHOTOGRAPHY_GALLERY_ITEMS } from '@/data/photographyGallery'
import { getDisciplineLabel, WORK_PAGE_COPY } from '@/data/translations'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { Project, ProjectDiscipline } from '@/types'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'
import { pickLang, useSiteLanguage } from '@/utils/siteLanguage'
import { PageBackdrop } from '@/components/prototypes/PageBackdrop'
import { PartnerLogosStrip } from '@/components/prototypes/PartnerLogosStrip'
import { PhotographyGalleryGrid } from '@/components/prototypes/PhotographyGalleryGrid'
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
  const [lang] = useSiteLanguage()
  const isDark = theme === 'dark'

  const workFilter: ProjectDiscipline =
    parseCategoryParam(searchParams.get('category')) ?? 'Design'

  usePageMeta(
    pickLang(lang, WORK_PAGE_COPY.metaTitle),
    pickLang(lang, WORK_PAGE_COPY.metaDesc),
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
  const activeFilterLabel = getDisciplineLabel(lang, workFilter)
  const isPhotography = workFilter === 'Photography'
  const visibleCount = isPhotography ? PHOTOGRAPHY_GALLERY_ITEMS.length : filteredProjects.length

  return (
    <div
      className={`relative overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#08090C] text-[#F4F4F5]' : 'bg-[#F4F8FD] text-[#0B0D12]'
      }`}
    >
      <PageBackdrop theme={theme} />

      <section className="relative z-10 bg-transparent pt-28 pb-10 sm:pt-36 sm:pb-14">
        <div className="shell relative z-10 space-y-10 sm:space-y-12">
          {/* Centered Editorial Header */}
          <div className="mx-auto max-w-3xl space-y-5 text-center">
            <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
              {pickLang(lang, WORK_PAGE_COPY.eyebrow)}
            </span>

            <h1
              className={`font-display text-[clamp(28px,5.2vw,60px)] tracking-[-0.035em] leading-[1.04] ${
                isDark ? 'text-white' : 'text-[#0B0D12]'
              }`}
            >
              <span className="font-light">{pickLang(lang, WORK_PAGE_COPY.titleLight)}</span>
              <span className="font-extrabold">{pickLang(lang, WORK_PAGE_COPY.titleBold)}</span>
            </h1>

            <p
              className={`mx-auto max-w-2xl font-sans text-sm leading-relaxed font-light sm:text-base ${
                isDark ? 'text-zinc-300' : 'text-zinc-600'
              }`}
            >
              {pickLang(lang, WORK_PAGE_COPY.intro)}
              <span className={`block pt-1 font-sans text-xs font-medium tracking-[0.14em] uppercase ${accentText}`}>
                {lang === 'id'
                  ? `${visibleCount} ${pickLang(lang, isPhotography ? WORK_PAGE_COPY.countSuffixPhoto : WORK_PAGE_COPY.countSuffix)} ${activeFilterLabel}`
                  : `${visibleCount} ${activeFilterLabel} ${pickLang(lang, isPhotography ? WORK_PAGE_COPY.countSuffixPhoto : WORK_PAGE_COPY.countSuffix)}`}
              </span>
            </p>

            <div
              className="flex flex-wrap items-center justify-center gap-2.5 pt-2"
              role="tablist"
              aria-label={pickLang(lang, WORK_PAGE_COPY.tabListAria)}
            >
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
                    <span>{getDisciplineLabel(lang, filter)}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {isPhotography ? (
            <PhotographyGalleryGrid isDark={isDark} />
          ) : (
            <UnifiedProjectGrid
              projects={filteredProjects}
              isDark={isDark}
              align="center"
              emptyLabel={activeFilterLabel}
            />
          )}
        </div>
      </section>

      <PartnerLogosStrip theme={theme} />
    </div>
  )
}
