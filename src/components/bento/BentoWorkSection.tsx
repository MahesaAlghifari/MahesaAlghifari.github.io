import { useState } from 'react'
import { Link } from 'react-router'
import { DISCIPLINE_FILTERS, resolveProjectDiscipline } from '@/data/projects'
import type { Project, ProjectDiscipline } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { getStackItem } from '@/components/work/StackLogoRegistry'
import { ArrowIcon } from '@/components/ui/ArrowIcon'

function getCardSpanClass(index: number, total: number): string {
  if (total === 1) return 'md:col-span-12'
  if (total === 2) return 'md:col-span-6'
  return index % 4 === 0 || index % 4 === 3 ? 'md:col-span-7' : 'md:col-span-5'
}

export function BentoWorkSection({
  projects,
  contactHref,
  isExternalContact,
}: {
  projects: Project[]
  contactHref: string
  isExternalContact: boolean
}) {
  const [activeDiscipline, setActiveDiscipline] = useState<'All' | ProjectDiscipline>('All')

  const visibleProjects =
    activeDiscipline === 'All'
      ? projects
      : projects.filter((project) => resolveProjectDiscipline(project) === activeDiscipline)

  return (
    <section id="work" aria-label="Selected Work" className="scroll-mt-24 py-8 sm:py-12">
      <div className="shell">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">Selected Work</p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
              Design, Web &amp; Photography Case Studies
            </h2>
          </div>

          {projects.length > 0 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by discipline">
              {DISCIPLINE_FILTERS.map((discipline) => {
                const isActive = discipline === activeDiscipline
                return (
                  <button
                    key={discipline}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveDiscipline(discipline)}
                    className={`inline-flex min-h-10 items-center rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'border-zinc-900 bg-zinc-900 text-white'
                        : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900'
                    }`}
                  >
                    {discipline}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {projects.length === 0 ? (
          <div className="rounded-3xl border border-zinc-200/80 bg-white p-10 text-center sm:p-14">
            <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">Portfolio in Progress</p>
            <h3 className="mx-auto mt-2 max-w-lg font-display text-2xl font-bold text-zinc-900">
              New case studies are on the way.
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-500">
              Currently curating my latest design, web development, and photography engagements.
            </p>
            <div className="mt-6">
              <a
                href={contactHref}
                target={isExternalContact ? '_blank' : undefined}
                rel={isExternalContact ? 'noopener noreferrer' : undefined}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-zinc-900 px-6 text-xs font-semibold text-white transition-colors hover:bg-zinc-700"
              >
                <span>Start a Project</span>
                <ArrowIcon />
              </a>
            </div>
          </div>
        ) : visibleProjects.length === 0 ? (
          <div className="rounded-3xl border border-zinc-200/80 bg-white p-10 text-center">
            <p className="text-sm text-zinc-500">No projects found in &ldquo;{activeDiscipline}&rdquo; yet.</p>
            <button
              type="button"
              onClick={() => setActiveDiscipline('All')}
              className="mt-4 inline-flex min-h-10 items-center rounded-full bg-zinc-900 px-5 text-xs font-semibold text-white transition-colors hover:bg-zinc-700"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
            {visibleProjects.map((project, index) => {
              const discipline = resolveProjectDiscipline(project)
              const coverSrc = resolveMediaUrl(project.coverImageUrl || project.overviewImageUrl)
              const spanClass = getCardSpanClass(index, visibleProjects.length)

              return (
                <article
                  key={project.slug}
                  className={`group flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-5 transition hover:border-zinc-300 hover:shadow-sm sm:p-6 ${spanClass}`}
                >
                  <div>
                    <Link
                      to={`/work/${project.slug}`}
                      aria-label={`View ${project.name} case study`}
                      className="block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-zinc-100"
                    >
                      {coverSrc ? (
                        <img
                          src={coverSrc}
                          alt={project.name}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-100 to-zinc-200/70 p-6">
                          <span className="w-fit rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-zinc-700">
                            {discipline}
                          </span>
                          <p className="font-display text-xl font-bold text-zinc-800">{project.name}</p>
                        </div>
                      )}
                    </Link>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-semibold text-zinc-700">
                        {discipline}
                      </span>
                      <span className="font-mono text-[11px] font-medium text-zinc-400">
                        {project.year || '2026'}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl">
                      <Link
                        to={`/work/${project.slug}`}
                        className="transition-colors hover:text-zinc-600"
                      >
                        {project.name}
                      </Link>
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500">
                      {project.overview}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stackKeys.slice(0, 4).map((key) => {
                        const item = getStackItem(key)
                        return (
                          <span
                            key={key}
                            className="inline-flex items-center rounded-full border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700"
                          >
                            {item?.label ?? key}
                          </span>
                        )
                      })}
                    </div>

                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-100"
                    >
                      <span>Case Study</span>
                      <ArrowIcon />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
