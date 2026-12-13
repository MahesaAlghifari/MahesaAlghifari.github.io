import { Link } from 'react-router'
import { resolveProjectDiscipline } from '@/data/projects'
import type { Project } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'

interface UnifiedProjectGridProps {
  projects: Project[]
  isDark: boolean
  align?: 'left' | 'center'
  layout?: 'grid' | 'featured'
}

export function UnifiedProjectGrid({
  projects,
  isDark,
  align = 'left',
  layout = 'grid',
}: UnifiedProjectGridProps) {
  const isCenter = align === 'center'
  const isFeatured = layout === 'featured'

  const containerClass = isFeatured
    ? 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 lg:gap-4'
    : 'grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3'

  return (
    <div className={containerClass}>
      {projects.map((project, index) => {
        const discipline = resolveProjectDiscipline(project)
        const imageSrc = resolveMediaUrl(
          project.coverImageUrl || '/work/placeholders/design-placeholder.svg',
        )
        const isFeaturedHero = isFeatured && index === 0

        const spanClass = isFeaturedHero
          ? 'sm:col-span-2 aspect-[16/10] lg:col-span-7 lg:row-span-2 lg:aspect-auto lg:h-full lg:min-h-[460px]'
          : isFeatured
            ? 'aspect-[4/3] lg:col-span-5'
            : 'aspect-[4/3]'

        const overlayPadding = isFeaturedHero ? 'p-5 sm:p-7' : 'p-4 sm:p-5'
        const titleSize = isFeaturedHero ? 'text-xl sm:text-2xl lg:text-3xl' : 'text-lg sm:text-xl'

        return (
          <Link
            key={project.slug}
            to={`/work/${project.slug}`}
            className={`group relative block w-full overflow-hidden rounded-2xl ${spanClass} ${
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
              className={`absolute inset-0 flex flex-col justify-end space-y-1 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-colors duration-300 group-hover:from-black/88 ${overlayPadding} ${
                isCenter ? 'items-center text-center' : 'items-start text-left'
              }`}
            >
              <span className="font-sans text-[11px] font-medium tracking-[0.18em] text-white/75 uppercase">
                {discipline} · {project.year || '2026'}
              </span>

              <h3 className={`font-display font-bold tracking-tight text-white ${titleSize}`}>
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
