import { Link } from 'react-router'
import type { Project } from '@/types'
import { ProjectVisual } from './ProjectVisual'
import { getStackItem, StackLogoIcon } from './StackLogoRegistry'

export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  const leadMetric = project.metrics[0]
  const visibleStacks = project.stackKeys.slice(0, 4)

  return (
    <Link to={`/work/${project.slug}`} className={`group block ${large ? 'md:col-span-full' : ''}`}>
      <div className="overflow-hidden rounded-2xl border border-zinc-200/70 bg-white shadow-2xs transition-all duration-300 group-hover:border-zinc-300 group-hover:shadow-md">
        <div className="overflow-hidden">
          <ProjectVisual project={project} large={large} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4 px-1 sm:flex-nowrap">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex rounded-full bg-white px-3 py-1 font-sans text-[11px] font-medium tracking-[0.14em] text-[#0B0D12] uppercase ring-1 ring-zinc-200/80">
              {project.clientName || project.industry}
            </span>
            <span className="font-sans text-[11px] font-medium tracking-[0.16em] text-[#245bdb] uppercase">
              {project.category}
            </span>
          </div>

          <h3 className="font-display text-xl font-bold tracking-tight text-[#0B0D12] transition-colors group-hover:text-[#245bdb] sm:text-2xl">
            {project.name}
          </h3>

          <p className="line-clamp-2 font-sans text-sm leading-relaxed font-light text-zinc-600">
            {project.overview}
          </p>

          {(leadMetric || visibleStacks.length > 0) && (
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {visibleStacks.map((key) => (
                <span
                  key={key}
                  title={getStackItem(key)?.label ?? key}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white ring-1 ring-zinc-200/80"
                >
                  <StackLogoIcon stackKey={key} className="h-4 w-4" />
                </span>
              ))}
              {leadMetric && (
                <span className="inline-flex items-center rounded-full bg-[#245bdb]/10 px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-[#245bdb]">
                  {leadMetric.value}
                </span>
              )}
            </div>
          )}
        </div>

        <span className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#0B0D12] px-4 py-2 font-sans text-xs font-semibold text-white transition-colors group-hover:bg-[#245bdb]">
          <span>Case Study</span>
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  )
}
