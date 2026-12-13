import { Link } from 'react-router'
import { resolveProjectDiscipline } from '@/data/projects'
import type { Project, ProjectDiscipline } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { getStackItem, StackLogoIcon } from '@/components/work/StackLogoRegistry'
import { DisciplineIcon } from './PortfolioIcons'

interface UnifiedProjectGridProps {
  projects: Project[]
  isDark: boolean
}

function getPreviewUrlLabel(project: Project): string {
  if (project.liveUrl) {
    try {
      return new URL(project.liveUrl).host
    } catch {
      return `${project.slug}.app`
    }
  }
  return `${project.slug}.app`
}

function ProjectMockupPreview({
  project,
  discipline,
  isDark,
}: {
  project: Project
  discipline: ProjectDiscipline
  isDark: boolean
}) {
  const imageSrc = resolveMediaUrl(project.coverImageUrl || '/work/dexs-digital/cover-overview.webp')

  if (discipline === 'Web Development') {
    return (
      <div
        className={`overflow-hidden rounded-2xl border ${
          isDark ? 'border-white/10 bg-[#080B12]' : 'border-zinc-200/90 bg-[#F8FAFC]'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-3 border-b px-3.5 py-2.5 ${
            isDark ? 'border-white/8 bg-[#0E131E]' : 'border-zinc-200/80 bg-white'
          }`}
        >
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className={`h-2 w-2 rounded-full ${isDark ? 'bg-white/25' : 'bg-zinc-300'}`} />
            <span className={`h-2 w-2 rounded-full ${isDark ? 'bg-white/20' : 'bg-zinc-300/80'}`} />
            <span className={`h-2 w-2 rounded-full ${isDark ? 'bg-white/15' : 'bg-zinc-200'}`} />
          </div>
          <span
            className={`max-w-[65%] truncate rounded-full px-3 py-0.5 font-sans text-[10px] font-medium tracking-wide ${
              isDark ? 'bg-white/[0.06] text-zinc-400' : 'bg-zinc-100 text-zinc-500'
            }`}
          >
            {getPreviewUrlLabel(project)}
          </span>
          <span className="w-6" aria-hidden="true" />
        </div>
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={imageSrc}
            alt={project.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>
    )
  }

  if (discipline === 'Design') {
    return (
      <div className={`rounded-2xl p-3 sm:p-4 ${isDark ? 'bg-[#121826]' : 'bg-[#EEF4FA]'}`}>
        <div className="aspect-[16/10] overflow-hidden rounded-xl shadow-sm">
          <img
            src={imageSrc}
            alt={project.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>
    )
  }

  return (
    <div
      className={`relative aspect-[16/10] overflow-hidden rounded-2xl ${
        isDark ? 'bg-[#080B12]' : 'bg-zinc-200/70'
      }`}
    >
      <img
        src={imageSrc}
        alt={project.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <span
        className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 font-sans text-[10px] font-medium tracking-[0.14em] text-white uppercase backdrop-blur-md"
      >
        <DisciplineIcon discipline="Photography" className="h-3 w-3 text-[#93C5FD]" />
        <span>{project.scopeLabel || 'Editorial Series'}</span>
      </span>
    </div>
  )
}

export function UnifiedProjectGrid({ projects, isDark }: UnifiedProjectGridProps) {
  return (
    <div className="grid grid-cols-1 gap-8 gap-y-10 md:grid-cols-2 lg:gap-10 lg:gap-y-12">
      {projects.map((project, idx) => {
        const discipline = resolveProjectDiscipline(project)
        const indexLabel = String(idx + 1).padStart(2, '0')
        return (
          <Link
            key={project.slug}
            to={`/work/${project.slug}`}
            className={`group flex flex-col rounded-3xl border p-4 transition-all duration-300 hover:-translate-y-1 sm:p-5 ${
              isDark
                ? 'border-white/10 bg-[#0D1119]/85 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.4)] hover:border-[#3B82F6]/45 hover:bg-[#111622]'
                : 'border-zinc-200/85 bg-white/80 backdrop-blur-md shadow-[0_10px_30px_rgba(11,13,18,0.04)] hover:border-[#245bdb]/35 hover:shadow-[0_20px_44px_rgba(36,91,219,0.09)]'
            }`}
          >
            <ProjectMockupPreview project={project} discipline={discipline} isDark={isDark} />

            <div className="mt-5 flex flex-1 flex-col justify-between space-y-3.5 px-1">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-[11px] font-medium tracking-[0.12em] uppercase ${
                      isDark ? 'bg-white/[0.06] text-[#93C5FD]' : 'bg-[#EEF4FA] text-[#245bdb]'
                    }`}
                  >
                    <DisciplineIcon discipline={discipline} className="h-3.5 w-3.5" />
                    <span>{discipline}</span>
                  </span>

                  <div
                    className={`flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${
                      isDark ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    <span>{project.year || '2026'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{indexLabel}</span>
                  </div>
                </div>

                <h3
                  className={`font-display text-lg font-bold tracking-tight transition-colors sm:text-xl ${
                    isDark
                      ? 'text-white group-hover:text-[#93C5FD]'
                      : 'text-[#0B0D12] group-hover:text-[#245bdb]'
                  }`}
                >
                  {project.name}
                </h3>

                <p
                  className={`line-clamp-2 font-sans text-sm leading-relaxed font-light ${
                    isDark ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  {project.overview}
                </p>
              </div>

              <div
                className={`flex items-center justify-between gap-3 border-t pt-3 ${
                  isDark ? 'border-white/10' : 'border-zinc-200/75'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  {project.stackKeys.slice(0, 4).map((key) => (
                    <span
                      key={key}
                      title={getStackItem(key)?.label ?? key}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full ring-1 ${
                        isDark ? 'bg-white/95 ring-white/15' : 'bg-white ring-zinc-200/80'
                      }`}
                    >
                      <StackLogoIcon stackKey={key} className="h-5 w-5" />
                    </span>
                  ))}
                </div>

                <span
                  className={`inline-flex items-center gap-1 font-sans text-xs font-semibold tracking-wide transition-colors ${
                    isDark
                      ? 'text-zinc-300 group-hover:text-[#93C5FD]'
                      : 'text-[#0B0D12] group-hover:text-[#245bdb]'
                  }`}
                >
                  <span>Case Study ↗</span>
                </span>
              </div>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
