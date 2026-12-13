import { Link } from 'react-router'
import { resolveProjectDiscipline } from '@/data/projects'
import type { Project } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { getStackItem, StackLogoIcon } from '@/components/work/StackLogoRegistry'

interface UnifiedProjectGridProps {
  projects: Project[]
  isDark: boolean
  align?: 'left' | 'center'
}

export function UnifiedProjectGrid({
  projects,
  isDark,
  align = 'left',
}: UnifiedProjectGridProps) {
  const isCenter = align === 'center'

  return (
    <div className="grid grid-cols-1 gap-10 gap-y-12 md:grid-cols-2 lg:gap-12 lg:gap-y-14">
      {projects.map((project) => {
        const discipline = resolveProjectDiscipline(project)
        const imageSrc = resolveMediaUrl(
          project.coverImageUrl || '/work/dexs-digital/cover-overview.webp',
        )

        return (
          <Link key={project.slug} to={`/work/${project.slug}`} className="group block">
            {/* Single-Layer Visual Frame */}
            <div
              className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl ${
                isDark ? 'bg-[#0E131D]' : 'bg-zinc-200/70'
              }`}
            >
              <img
                src={imageSrc}
                alt={project.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />

              <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/55 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold text-white shadow-sm ${
                    isDark ? 'bg-[#3B82F6]' : 'bg-[#0B0D12]'
                  }`}
                >
                  Case Study ↗
                </span>
              </div>
            </div>

            {/* Clean Typographic Info */}
            <div className={`mt-5 space-y-2.5 px-2 ${isCenter ? 'text-center' : 'text-left'}`}>
              <p
                className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                {discipline} · {project.year || '2026'}
              </p>

              <h3
                className={`font-display text-xl font-bold tracking-tight transition-colors ${
                  isDark
                    ? 'text-white group-hover:text-[#93C5FD]'
                    : 'text-[#0B0D12] group-hover:text-[#245bdb]'
                }`}
              >
                {project.name}
              </h3>

              <p
                className={`line-clamp-2 font-sans text-sm leading-relaxed font-light ${
                  isCenter ? 'mx-auto max-w-md' : 'max-w-lg'
                } ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}
              >
                {project.overview}
              </p>

              <div
                className={`flex flex-wrap items-center gap-2 pt-1 ${
                  isCenter ? 'justify-center' : 'justify-start'
                }`}
              >
                {project.stackKeys.slice(0, 4).map((key) => {
                  const label = getStackItem(key)?.label ?? key
                  return isDark ? (
                    <span
                      key={key}
                      title={label}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 p-1"
                    >
                      <StackLogoIcon stackKey={key} className="h-4 w-4" />
                    </span>
                  ) : (
                    <span key={key} title={label} className="inline-flex items-center p-0.5">
                      <StackLogoIcon stackKey={key} className="h-5 w-5" />
                    </span>
                  )
                })}
              </div>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
