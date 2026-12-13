import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowIcon } from '@/components/ui/ArrowIcon'
import { usePageMeta } from '@/hooks/usePageMeta'
import { getAdminOverviewStats } from '@/services/adminService'
import type { AdminOverviewStats } from '@/types'
import {
  ADMIN_CARD_CLASS,
  ADMIN_PILL_BTN_PRIMARY,
  AdminIcon,
  type AdminIconName,
  AdminNotice,
  AdminStatusBadge,
} from '@/components/admin/AdminUi'

export default function AdminOverviewPage() {
  usePageMeta('Admin Overview | Mahesa Alghifari', undefined, { noIndex: true })

  const [stats, setStats] = useState<AdminOverviewStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    getAdminOverviewStats()
      .then((data) => {
        if (active) setStats(data)
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Failed to load dashboard overview.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  if (loading) {
    return (
      <div className="space-y-6" aria-busy="true" aria-label="Loading dashboard overview">
        <div className="h-28 rounded-2xl bg-soft/45" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((n) => (
            <div key={n} className="h-36 rounded-2xl bg-white" />
          ))}
        </div>
        <div className="h-64 rounded-2xl bg-white" />
      </div>
    )
  }

  if (error || !stats) {
    return <AdminNotice type="error" message={error ?? 'No overview data available.'} onDismiss={() => setError(null)} />
  }

  const statCards: Array<{
    label: string
    value: number
    sub: string
    to: string
    icon: AdminIconName
    badgeClass: string
  }> = [
    {
      label: 'Published Projects',
      value: stats.publishedProjects,
      sub: `${stats.draftProjects} in draft · ${stats.totalProjects} total`,
      to: '/admin/projects',
      icon: 'projects',
      badgeClass: 'bg-soft text-blue',
    },
    {
      label: 'Featured Showcase',
      value: stats.featuredProjects,
      sub: 'Highlighted on Home (/)',
      to: '/admin/projects',
      icon: 'overview',
      badgeClass: 'bg-emerald-50 text-emerald-800',
    },
    {
      label: 'Design & Web Dev',
      value: stats.designCount + stats.webCount,
      sub: `${stats.designCount} Design · ${stats.webCount} Web Dev`,
      to: '/admin/projects',
      icon: 'edit',
      badgeClass: 'bg-soft text-blue',
    },
    {
      label: 'Photography Series',
      value: stats.photoCount,
      sub: 'Active on /work Photography tab',
      to: '/admin/projects',
      icon: 'media',
      badgeClass: 'bg-amber-50 text-amber-800',
    },
  ]

  const disciplineBars = [
    { label: 'Design', count: stats.designCount, barClass: 'bg-blue', pillClass: 'bg-soft text-blue' },
    { label: 'Web Development', count: stats.webCount, barClass: 'bg-navy', pillClass: 'bg-ice text-navy' },
    { label: 'Photography', count: stats.photoCount, barClass: 'bg-emerald-600', pillClass: 'bg-emerald-50 text-emerald-800' },
  ]
  const totalProjectsDivisor = Math.max(1, stats.totalProjects)

  const modules = [
    { num: '01', title: 'Portfolio Projects', desc: 'Case studies, disciplines, covers & stages.', to: '/admin/projects' },
    { num: '02', title: 'Partner Logos', desc: `${stats.activePartnersCount} active client & institution logos.`, to: '/admin/partners' },
    { num: '03', title: 'Profile & CV', desc: `${stats.certificationsCount} published certifications & credentials.`, to: '/admin/profile' },
    { num: '04', title: 'Media Library', desc: 'Supabase Storage asset manager.', to: '/admin/media' },
    { num: '05', title: 'Site Settings', desc: 'Identity, contact, socials & SEO toggle.', to: '/admin/settings' },
  ]

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-2xl bg-soft/50 p-6 sm:flex-row sm:items-center sm:p-7">
        <div>
          <span className="inline-flex rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-blue">
            Portfolio CMS
          </span>
          <h2 className="mt-3 font-display text-xl font-bold text-navy sm:text-2xl">
            Welcome back to Mahesa Portfolio Admin
          </h2>
          <p className="mt-1 text-sm text-slate">
            {stats.totalProjects > 0
              ? `Managing ${stats.publishedProjects} published case ${stats.publishedProjects === 1 ? 'study' : 'studies'} and ${stats.featuredProjects} featured showcase items.`
              : 'Your portfolio database is ready. Add your first case study to populate Home & /work.'}
          </p>
        </div>

        <Link to="/admin/projects?mode=new" className={`${ADMIN_PILL_BTN_PRIMARY} shrink-0`}>
          <span>New Project</span>
          <ArrowIcon />
        </Link>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <Link
            key={card.label}
            to={card.to}
            className={`${ADMIN_CARD_CLASS} p-6 transition hover:shadow-[0_10px_28px_rgba(36,91,219,0.08)]`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs font-semibold text-slate">{card.label}</p>
              <span className={`flex h-10 w-10 items-center justify-center rounded-full ${card.badgeClass}`}>
                <AdminIcon name={card.icon} />
              </span>
            </div>
            <p className="mt-3 font-display text-3xl font-extrabold tracking-[-0.04em] text-navy">{card.value}</p>
            <p className="mt-1.5 text-xs text-slate">{card.sub}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_1fr]">
        <section className={`${ADMIN_CARD_CLASS} space-y-5 p-6`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-navy">Portfolio Discipline Mix</h2>
              <p className="text-xs text-slate">Distribution across /work tabs</p>
            </div>
            <Link
              to="/admin/projects"
              className="inline-flex min-h-11 items-center rounded-full bg-ice px-4 text-xs font-semibold text-navy transition hover:bg-soft hover:text-blue"
            >
              Manage Projects →
            </Link>
          </div>

          <div
            className="flex h-3.5 w-full overflow-hidden rounded-full bg-ice"
            role="img"
            aria-label="Proportional discipline distribution bar"
          >
            {stats.totalProjects > 0 &&
              disciplineBars.map((item) => {
                if (item.count === 0) return null
                const pct = (item.count / totalProjectsDivisor) * 100
                return <div key={item.label} className={`h-full ${item.barClass}`} style={{ width: `${pct}%` }} />
              })}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {disciplineBars.map((item) => (
              <Link
                key={item.label}
                to="/admin/projects"
                className="flex min-h-11 flex-col justify-between rounded-xl border border-line/60 bg-ice/45 p-3.5 transition hover:border-blue/50 hover:bg-soft/30"
              >
                <span className={`inline-flex w-max rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${item.pillClass}`}>
                  {item.label}
                </span>
                <span className="mt-2 font-display text-xl font-bold text-navy">{item.count}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={`${ADMIN_CARD_CLASS} space-y-4 p-6`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-navy">Drafts Waiting Review</h2>
              <p className="text-xs text-slate">Unpublished case studies</p>
            </div>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
              {stats.draftItems.length} drafts
            </span>
          </div>

          {stats.draftItems.length === 0 ? (
            <p className="rounded-xl bg-ice/60 p-6 text-center text-sm text-slate">
              All portfolio projects are published.
            </p>
          ) : (
            <div className="space-y-2.5">
              {stats.draftItems.slice(0, 5).map((item) => (
                <Link
                  key={item.id}
                  to={`/admin/projects?id=${item.id}`}
                  className="flex min-h-11 items-center justify-between gap-3 rounded-xl bg-ice/55 px-4 py-3 transition hover:bg-soft/40"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-blue uppercase">
                        Project
                      </span>
                      <span className="truncate text-sm font-semibold text-navy">{item.title}</span>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-blue">Review →</span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.45fr_1fr]">
        <section className={`${ADMIN_CARD_CLASS} p-6`}>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
            <div>
              <h2 className="font-display text-lg font-bold text-navy">Recent Projects</h2>
              <p className="text-xs text-slate">Latest updated portfolio items in Supabase</p>
            </div>
            <Link
              to="/admin/projects"
              className="inline-flex min-h-11 items-center rounded-full bg-ice px-4 text-xs font-semibold text-navy transition hover:bg-soft hover:text-blue"
            >
              See all →
            </Link>
          </div>

          {stats.recentProjects.length === 0 ? (
            <p className="rounded-xl bg-ice/60 p-6 text-center text-sm text-slate">No projects created in Supabase yet.</p>
          ) : (
            <div className="space-y-2.5">
              {stats.recentProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col justify-between gap-3 rounded-xl bg-ice/55 p-4 transition hover:bg-soft/40 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate font-semibold text-navy">{project.name}</span>
                      <AdminStatusBadge status={project.status} />
                      {project.isFeaturedHome && (
                        <span className="rounded-full bg-soft px-2.5 py-0.5 text-[10px] font-semibold text-blue">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate">
                      {project.discipline ?? project.category} · {project.industry}
                    </p>
                  </div>

                  <Link
                    to={`/admin/projects?id=${project.id}`}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-line bg-white px-4 text-xs font-semibold text-navy transition hover:border-blue hover:text-blue"
                  >
                    Open
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className={`${ADMIN_CARD_CLASS} p-6`}>
          <div className="pb-5">
            <h2 className="font-display text-lg font-bold text-navy">Quick Modules</h2>
            <p className="text-xs text-slate">Active workspace tools</p>
          </div>

          <div className="space-y-2.5">
            {modules.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-line/60 bg-white p-3.5 transition hover:border-blue/40 hover:bg-ice/50"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-soft font-display text-xs font-bold text-blue">
                    {item.num}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy">{item.title}</p>
                    <p className="text-xs text-slate">{item.desc}</p>
                  </div>
                </div>
                <span className="rounded-full bg-ice px-3 py-1 text-[11px] font-semibold text-navy">Open</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
