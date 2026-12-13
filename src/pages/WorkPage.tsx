import { useEffect, useRef, useState } from 'react'
import { Link, useLoaderData, useNavigation, useRouteLoaderData, useSearchParams } from 'react-router'
import { WORK_FILTERS } from '@/data/projects'
import { SITE_SETTINGS } from '@/data/site'
import { useAutoIntroScroll } from '@/hooks/useAutoIntroScroll'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { Project, SiteSettings } from '@/types'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { MarqueeTicker } from '@/components/home/MarqueeTicker'
import { CtaSection } from '@/components/ui/CtaSection'
import { SubpageHero } from '@/components/ui/SubpageHero'
import { ProjectCard } from '@/components/work/ProjectCard'
import { ProjectVisual } from '@/components/work/ProjectVisual'
import { StackLogoBadge } from '@/components/work/StackLogoRegistry'

export default function WorkPage() {
  usePageMeta('Work | Mahesa Alghifari')
  useAutoIntroScroll('work-mvp')
  const projects = useLoaderData() as Project[]
  const settings = (useRouteLoaderData('root') as SiteSettings | undefined) ?? SITE_SETTINGS
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const contactHref = whatsappUrl ?? `mailto:${settings.contactEmail}`
  const isExternalContact = Boolean(whatsappUrl)
  const [searchParams, setSearchParams] = useSearchParams()
  const rawCategory = searchParams.get('category') ?? 'All Projects'
  const visibleFilters = WORK_FILTERS.filter(
    (item) =>
      item !== 'Digital Experience' ||
      projects.some((p) => p.category === 'Digital Experience') ||
      rawCategory === 'Digital Experience',
  )
  const activeFilter = (visibleFilters as string[]).includes(rawCategory) ? rawCategory : 'All Projects'

  const visible = activeFilter === 'All Projects' ? projects : projects.filter((p) => p.category === activeFilter)
  const navigation = useNavigation()
  const resultsRef = useRef<HTMLElement>(null)
  const pendingScrollRef = useRef(false)
  const [scrollTick, setScrollTick] = useState(0)

  useEffect(() => {
    if (!pendingScrollRef.current || navigation.state !== 'idle') return
    const timer = window.setTimeout(() => {
      pendingScrollRef.current = false
      const el = resultsRef.current
      if (!el) return
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 80)
      window.scrollTo({ top, behavior: 'smooth' })
    }, 50)
    return () => window.clearTimeout(timer)
  }, [scrollTick, navigation.state])

  function selectFilter(next: string) {
    pendingScrollRef.current = true
    if (next === 'All Projects') {
      setSearchParams({}, { preventScrollReset: true })
    } else {
      setSearchParams({ category: next }, { preventScrollReset: true })
    }
    setScrollTick((n) => n + 1)
  }

  return (
    <>
      <SubpageHero
        pattern="work"
        eyebrow="SELECTED WORK"
        title="Selected projects by Mahesa Alghifari."
        text="Web development, digital products, and performance-driven experiences built for measurable results."
        showBottomNotch={false}
      />

      <section
        id="work-mvp"
        ref={resultsRef}
        className="scroll-mt-20 lg:flex lg:min-h-[calc(100svh-80px)] lg:flex-col"
      >
        <MarqueeTicker leadText="PORTFOLIO" accentText="SELECTED WORK" accentStyle="pill" />

        <div className="bg-white pt-10 pb-16 lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:py-16">
          <div className="shell">
          {projects.length === 0 ? (
            <div className="rounded-none border-2 border-navy bg-ice p-10 text-center sm:p-14">
              <p className="font-display text-xs font-bold tracking-[0.18em] text-blue uppercase">PORTFOLIO IN PROGRESS</p>
              <h2 className="mx-auto mt-3 max-w-xl font-display text-2xl font-bold tracking-tight text-navy uppercase sm:text-3xl">
                New case studies are on the way.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate">
                Currently curating my latest web development and digital product case studies. Reach out directly to discuss your next project.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={contactHref}
                  target={isExternalContact ? '_blank' : undefined}
                  rel={isExternalContact ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-11 items-center rounded-none bg-blue px-6 font-display text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-navy"
                >
                  Start a Project
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap justify-center gap-2.5" role="group" aria-label="Filter projects by category">
                {visibleFilters.map((item) => {
                  const isActive = item === activeFilter
                  return (
                    <button
                      type="button"
                      key={item}
                      aria-pressed={isActive}
                      onClick={() => selectFilter(item)}
                      className={`inline-flex min-h-11 items-center rounded-none border-2 border-navy px-5 py-2.5 font-display text-xs font-bold tracking-[0.14em] uppercase transition-colors ${
                        isActive
                          ? 'bg-navy text-white'
                          : 'bg-white text-navy hover:border-blue hover:bg-blue hover:text-white'
                      }`}
                    >
                      {item}
                    </button>
                  )
                })}
              </div>

              {visible.length === 0 ? (
                <div className="my-12 rounded-none border-2 border-navy bg-ice p-10 text-center">
                  <p className="text-sm text-slate">No projects found in &ldquo;{activeFilter}&rdquo; yet.</p>
                  <button
                    type="button"
                    onClick={() => selectFilter('All Projects')}
                    className="mt-5 inline-flex min-h-11 items-center rounded-none bg-blue px-6 font-display text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-navy"
                  >
                    Show all projects
                  </button>
                </div>
              ) : visible.length === 1 ? (
                (() => {
                  const project = visible[0]
                  return (
                    <article className="mt-10 grid grid-cols-1 items-center gap-7 border-2 border-navy bg-ice/40 p-5 sm:gap-9 sm:p-8 lg:mt-12 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
                      <Link
                        to={`/work/${project.slug}`}
                        aria-label={`View ${project.name} case study`}
                        className="group block overflow-hidden rounded-none"
                      >
                        <ProjectVisual project={project} large />
                      </Link>

                      <div className="min-w-0 space-y-4">
                        <div className="space-y-2">
                          <span className="inline-block rounded-none bg-navy px-2.5 py-1 font-display text-[11px] font-bold tracking-[0.12em] text-white uppercase">
                            {project.clientName || project.industry}
                          </span>
                          <h2 className="block">
                            <Link
                              to={`/work/${project.slug}`}
                              className="inline-block rounded-none bg-blue px-3 py-1.5 font-display text-xl font-extrabold tracking-[-0.01em] text-white uppercase transition-colors hover:bg-blue-hover sm:text-2xl"
                            >
                              {project.name}
                            </Link>
                          </h2>
                          <p className="font-display text-xs font-extrabold tracking-[0.1em] text-navy uppercase">
                            {project.category}
                          </p>
                        </div>

                        {project.overview && (
                          <p className="text-sm leading-relaxed text-slate sm:text-base">{project.overview}</p>
                        )}

                        {project.metrics.length > 0 && (
                          <dl className="flex flex-wrap gap-x-8 gap-y-4 border-y border-navy/15 py-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                            {project.metrics.slice(0, 3).map((metric) => (
                              <div key={metric.label} className="min-w-0">
                                <dt className="font-display text-[10px] leading-snug font-semibold tracking-[0.06em] text-slate uppercase">
                                  {metric.label}
                                </dt>
                                <dd className="mt-1 font-display text-sm leading-tight font-extrabold text-navy sm:text-base">
                                  {metric.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        )}

                        {project.stackKeys.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {project.stackKeys.slice(0, 4).map((key) => (
                              <StackLogoBadge key={key} stackKey={key} variant="pill" />
                            ))}
                          </div>
                        )}

                        <div className="pt-1">
                          <Link
                            to={`/work/${project.slug}`}
                            className="inline-flex min-h-11 items-center rounded-none bg-navy px-6 py-3 font-display text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-blue"
                          >
                            LEARN MORE
                          </Link>
                        </div>
                      </div>
                    </article>
                  )
                })()
              ) : (
                <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 md:mt-12 md:grid-cols-2 md:gap-y-16">
                  {visible.map((project, idx) => (
                    <ProjectCard key={project.slug} project={project} large={visible.length === 3 && idx === 0} />
                  ))}
                </div>
              )}
            </>
          )}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
