import { Link } from 'react-router'
import { resolveProjectDiscipline } from '@/data/projects'
import type { Project } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'

interface UnifiedProjectGridProps {
  projects: Project[]
  isDark: boolean
  align?: 'left' | 'center'
  layout?: 'grid' | 'featured'
  emptyLabel?: string
}

export function UnifiedProjectGrid({
  projects,
  isDark,
  align = 'left',
  layout = 'grid',
  emptyLabel,
}: UnifiedProjectGridProps) {
  const isCenter = align === 'center'
  const isFeatured = layout === 'featured'

  if (projects.length === 0) {
    return (
      <div
        className={`rounded-2xl border border-dashed px-6 py-14 text-center sm:px-10 sm:py-16 ${
          isDark
            ? 'border-white/15 bg-white/[0.02]'
            : 'border-zinc-300/90 bg-white/40'
        }`}
      >
        <div className="mx-auto max-w-xl space-y-5">
          <div className="flex justify-center">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${
                isDark
                  ? 'bg-[#3B82F6]/15 text-[#93C5FD]'
                  : 'bg-[#245bdb]/10 text-[#245bdb]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 animate-pulse rounded-full ${
                  isDark ? 'bg-[#93C5FD]' : 'bg-[#245bdb]'
                }`}
              />
              Projects Under Curation
            </span>
          </div>

          <h3
            className={`font-display text-2xl tracking-tight sm:text-3xl ${
              isDark ? 'text-white' : 'text-[#0B0D12]'
            }`}
          >
            {emptyLabel ? (
              <>
                <span className="font-light">Selected </span>
                <span className="font-extrabold">{emptyLabel} Works</span>
                <span className="font-light"> Are In Progress</span>
              </>
            ) : (
              <>
                <span className="font-light">Case Studies Are Currently </span>
                <span className="font-extrabold">In Curation</span>
              </>
            )}
          </h3>

          <p
            className={`mx-auto max-w-lg font-sans text-sm leading-relaxed font-light sm:text-base ${
              isDark ? 'text-zinc-300' : 'text-zinc-600'
            }`}
          >
            New project breakdowns and visual previews are currently being prepared and documented. Reach out directly if
            you would like to preview private work samples.
          </p>

          {emptyLabel && (
            <p className={`font-sans text-xs font-medium ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              You can also switch discipline tabs above to browse other published works.
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/contact"
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 font-sans text-xs font-semibold text-white transition-colors ${
                isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
              }`}
            >
              <span>Request Samples / Let&apos;s Talk ↗</span>
            </Link>
            <Link
              to="/service"
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-6 py-2.5 font-sans text-xs font-semibold transition-colors ${
                isDark
                  ? 'border-white/15 bg-white/[0.04] text-white hover:border-[#3B82F6] hover:text-[#93C5FD]'
                  : 'border-zinc-300 bg-white/85 text-[#0B0D12] hover:border-[#245bdb] hover:text-[#245bdb]'
              }`}
            >
              <span>Explore Services ↗</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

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
