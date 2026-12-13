import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { listAllProjects } from '@/services/adminService'
import { ADMIN_CARD_CLASS, AdminIcon, type AdminIconName } from './AdminUi'

interface PaletteItem {
  id: string
  title: string
  subtitle: string
  group: string
  icon: AdminIconName
  to: string
}

const STATIC_ENTRIES: PaletteItem[] = [
  { id: 'nav-overview', title: 'Overview', subtitle: 'Portfolio stats, disciplines & drafts', group: 'Navigation', icon: 'overview', to: '/admin' },
  { id: 'nav-projects', title: 'Projects', subtitle: 'Portfolio work & case studies', group: 'Navigation', icon: 'projects', to: '/admin/projects' },
  { id: 'nav-new-project', title: 'Create New Project', subtitle: 'Add a new case study to /work', group: 'Navigation', icon: 'edit', to: '/admin/projects?mode=new' },
  { id: 'nav-partners', title: 'Partner Logos', subtitle: 'Manage 2-row client & institution logos', group: 'Navigation', icon: 'partners', to: '/admin/partners' },
  { id: 'nav-profile', title: 'Profile & CV', subtitle: 'Certifications & training records', group: 'Navigation', icon: 'profile', to: '/admin/profile' },
  { id: 'nav-media', title: 'Media Library', subtitle: 'Supabase Storage image assets', group: 'Navigation', icon: 'media', to: '/admin/media' },
  { id: 'nav-settings', title: 'Site Settings', subtitle: 'Brand, contact, social links & SEO', group: 'System', icon: 'settings', to: '/admin/settings' },
]

export function AdminCommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [dynamicItems, setDynamicItems] = useState<PaletteItem[]>([])
  const [loading, setLoading] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActiveIndex(0)

    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 10)
    let active = true
    setLoading(true)

    listAllProjects()
      .then((projects) => {
        if (!active) return
        const next: PaletteItem[] = projects.map((p) => ({
          id: `proj-${p.id}`,
          title: p.name,
          subtitle: `${p.discipline ?? p.category} · ${p.status}`,
          group: 'Projects',
          icon: 'projects' as const,
          to: `/admin/projects?id=${p.id}`,
        }))
        setDynamicItems(next)
      })
      .catch(() => {
        if (active) setDynamicItems([])
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
      window.clearTimeout(focusTimer)
    }
  }, [open])

  const results = useMemo(() => {
    const all = [...STATIC_ENTRIES, ...dynamicItems]
    const q = query.trim().toLowerCase()
    if (!q) return all.slice(0, 14)
    return all
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q),
      )
      .slice(0, 16)
  }, [dynamicItems, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  if (!open) return null

  function selectItem(item: PaletteItem | undefined) {
    if (!item) return
    onClose()
    navigate(item.to)
  }

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-navy/40 px-4 pt-16 sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick search command palette"
        className={`${ADMIN_CARD_CLASS} w-full max-w-xl overflow-hidden shadow-2xl`}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.preventDefault()
            onClose()
          } else if (e.key === 'ArrowDown') {
            e.preventDefault()
            setActiveIndex((prev) => (results.length === 0 ? 0 : (prev + 1) % results.length))
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            setActiveIndex((prev) => (results.length === 0 ? 0 : (prev - 1 + results.length) % results.length))
          } else if (e.key === 'Enter') {
            e.preventDefault()
            selectItem(results[activeIndex])
          }
        }}
      >
        <div className="flex items-center gap-3 border-b border-line/70 px-4 py-3">
          <AdminIcon name="search" className="h-4 w-4 text-blue" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to project, media, or setting..."
            aria-label="Quick search admin items"
            className="min-h-11 flex-1 bg-transparent text-base text-navy outline-none lg:text-sm"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-slate hover:bg-ice hover:text-navy"
          >
            <AdminIcon name="close" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2.5">
          {loading && dynamicItems.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs text-slate">Indexing workspace records...</p>
          ) : results.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs text-slate">No matching items found.</p>
          ) : (
            <div className="space-y-1">
              {results.map((item, idx) => {
                const active = idx === activeIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => selectItem(item)}
                    className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                      active ? 'bg-soft text-navy' : 'hover:bg-ice'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          active ? 'bg-blue text-white' : 'bg-ice text-slate'
                        }`}
                      >
                        <AdminIcon name={item.icon} className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-navy">{item.title}</p>
                        <p className="truncate text-xs text-slate">{item.subtitle}</p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-slate">
                      {item.group}
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
