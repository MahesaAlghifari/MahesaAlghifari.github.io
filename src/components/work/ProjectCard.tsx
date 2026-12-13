import { Link } from 'react-router'
import type { Project } from '@/types'
import { ProjectVisual } from './ProjectVisual'
import { getStackItem, StackLogoIcon } from './StackLogoRegistry'

export function ProjectCard({
  project,
  large = false,
  dark = false,
}: {
  project: Project
  large?: boolean
  dark?: boolean
}) {
  const leadMetric = project.metrics[0]
  const visibleStacks = project.stackKeys.slice(0, 4)

  return (
    <Link to={`/work/${project.slug}`} className={`group block ${large ? 'md:col-span-full' : ''}`}>
      <div
        className={`overflow-hidden rounded-2xl border shadow-2xs transition-all duration-300 group-hover:shadow-md ${
          dark
            ? 'border-white/10 bg-[#0E131D] group-hover:border-[#3B82F6]/40'
            : 'border-zinc-200/70 bg-white group-hover:border-zinc-300'
        }`}
      >
        <div className="overflow-hidden">
          <ProjectVisual project={project} large={large} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4 px-1 sm:flex-nowrap">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex rounded-full px-3 py-1 font-sans text-[11px] font-medium tracking-[0.14em] uppercase ring-1 ${
                dark
                  ? 'bg-white/[0.06] text-zinc-200 ring-white/12'
                  : 'bg-white text-[#0B0D12] ring-zinc-200/80'
              }`}
            >
              {project.clientName || project.industry}
            </span>
            <span
              className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
                dark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
              }`}
            >
              {project.category}
            </span>
          </div>

          <h3
            className={`font-display text-xl font-bold tracking-tight transition-colors sm:text-2xl ${
              dark ? 'text-white group-hover:text-[#93C5FD]' : 'text-[#0B0D12] group-hover:text-[#245bdb]'
            }`}
          >
            {project.name}
          </h3>

          <p
            className={`line-clamp-2 font-sans text-sm leading-relaxed font-light ${
              dark ? 'text-zinc-400' : 'text-zinc-600'
            }`}
          >
            {project.overview}
          </p>

          {(leadMetric || visibleStacks.length > 0) && (
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {visibleStacks.map((key) => (
                <span
                  key={key}
                  title={getStackItem(key)?.label ?? key}
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full ring-1 ${
                    dark ? 'bg-white/95 ring-white/15' : 'bg-white ring-zinc-200/80'
                  }`}
                >
                  <StackLogoIcon stackKey={key} className="h-4 w-4" />
                </span>
              ))}
              {leadMetric && (
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 font-sans text-[11px] font-semibold tracking-wide ${
                    dark ? 'bg-[#3B82F6]/20 text-[#93C5FD]' : 'bg-[#245bdb]/10 text-[#245bdb]'
                  }`}
                >
                  {leadMetric.value}
                </span>
              )}
            </div>
          )}
        </div>

        <span
          className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-semibold transition-colors ${
            dark
              ? 'bg-white text-[#0A0B0E] group-hover:bg-[#3B82F6] group-hover:text-white'
              : 'bg-[#0B0D12] text-white group-hover:bg-[#245bdb]'
          }`}
        >
          <span>Case Study</span>
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  )
}
