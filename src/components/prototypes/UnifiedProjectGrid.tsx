import { Link } from 'react-router'
import { resolveProjectDiscipline } from '@/data/projects'
import type { Project } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'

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
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
      {projects.map((project) => {
        const discipline = resolveProjectDiscipline(project)
        const imageSrc = resolveMediaUrl(
          project.coverImageUrl || '/work/dexs-digital/cover-overview.webp',
        )

        return (
          <Link
            key={project.slug}
            to={`/work/${project.slug}`}
            className={`group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl ${
              isDark ? 'bg-[#0E131D]' : 'bg-zinc-200/70'
            }`}
          >
            <img
              src={imageSrc}
              alt={project.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />

            <div
              className={`absolute inset-0 flex flex-col justify-end space-y-1 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-5 transition-colors duration-300 group-hover:from-black/88 ${
                isCenter ? 'items-center text-center' : 'items-start text-left'
              }`}
            >
              <span className="font-sans text-[11px] font-medium tracking-[0.18em] text-white/75 uppercase">
                {discipline} · {project.year || '2026'}
              </span>

              <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                {project.name}
              </h3>

              <p className="font-sans text-xs font-light text-white/80">
                {project.scopeLabel || project.category}
              </p>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
