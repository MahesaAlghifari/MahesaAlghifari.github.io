import { Link } from 'react-router'
import { resolveProjectDiscipline } from '@/data/projects'
import type { Project } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { getStackItem, StackLogoIcon } from '@/components/work/StackLogoRegistry'
import { DisciplineIcon } from './PortfolioIcons'

interface UnifiedProjectGridProps {
  projects: Project[]
  isDark: boolean
}

export function UnifiedProjectGrid({ projects, isDark }: UnifiedProjectGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
      {projects.map((project, idx) => {
        const discipline = resolveProjectDiscipline(project)
        const indexLabel = String(idx + 1).padStart(2, '0')
        return (
          <Link key={project.slug} to={`/work/${project.slug}`} className="group block">
            <div
              className={`relative aspect-[16/10] overflow-hidden rounded-xl ${
                isDark ? 'bg-[#101218]' : 'bg-zinc-200/70'
              }`}
            >
              <img
                src={resolveMediaUrl(project.coverImageUrl || '/work/dexs-digital/cover-overview.webp')}
                alt={project.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />

              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#0B0D12]/80 via-[#0B0D12]/20 to-[#0B0D12]/35 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 font-sans text-[11px] font-medium text-[#0B0D12]">
                    <DisciplineIcon discipline={discipline} className="h-3.5 w-3.5 text-[#245bdb]" />
                    <span>{discipline}</span>
                  </span>
                  <span className="rounded-full bg-black/75 px-2.5 py-1 font-sans text-[11px] font-medium tracking-[0.14em] text-white">
                    {project.year || '2026'}
                  </span>
                </div>

                <div className="flex justify-end">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold text-white shadow-sm ${
                      isDark ? 'bg-[#3B82F6]' : 'bg-[#245bdb]'
                    }`}
                  >
                    <span>View Case Study ↗</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-3 px-0.5">
              <div className="min-w-0">
                <h3
                  className={`truncate font-display text-base font-bold transition-colors ${
                    isDark
                      ? 'text-white group-hover:text-[#93C5FD]'
                      : 'text-[#0B0D12] group-hover:text-[#245bdb]'
                  }`}
                >
                  {project.name}
                </h3>
                <p
                  className={`truncate font-sans text-xs font-light ${
                    isDark ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  {project.scopeLabel || project.category}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <div className="flex items-center gap-1">
                  {project.stackKeys.slice(0, 3).map((key) => (
                    <span
                      key={key}
                      title={getStackItem(key)?.label ?? key}
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full ring-1 ${
                        isDark ? 'bg-white/90 ring-white/15' : 'bg-white/80 ring-zinc-200/70'
                      }`}
                    >
                      <StackLogoIcon stackKey={key} className="h-4 w-4" />
                    </span>
                  ))}
                </div>
                <span
                  className={`font-sans text-[11px] font-medium tracking-[0.16em] ${
                    isDark ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  {indexLabel}
                </span>
              </div>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
