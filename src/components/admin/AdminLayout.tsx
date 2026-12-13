import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import { signOutAdmin } from '@/services/adminAuthService'
import type { AdminSession } from '@/types'
import { ScrollToTopButton } from '@/components/ui/ScrollToTopButton'
import { AdminCommandPalette } from './AdminCommandPalette'
import { AdminIcon, type AdminIconName } from './AdminUi'

interface NavGroup {
  heading: string
  items: Array<{ to: string; label: string; icon: AdminIconName; end: boolean }>
}

const NAV_GROUPS: NavGroup[] = [
  {
    heading: 'General',
    items: [{ to: '/admin', label: 'Overview', icon: 'overview', end: true }],
  },
  {
    heading: 'Content',
    items: [
      { to: '/admin/projects', label: 'Projects', icon: 'projects', end: false },
      { to: '/admin/partners', label: 'Partner Logos', icon: 'partners', end: false },
      { to: '/admin/profile', label: 'Profile & CV', icon: 'profile', end: false },
      { to: '/admin/media', label: 'Media Library', icon: 'media', end: false },
    ],
  },
  {
    heading: 'System',
    items: [{ to: '/admin/settings', label: 'Site Settings', icon: 'settings', end: false }],
  },
]

const PAGE_TITLES: Record<string, string> = {
  '/admin': 'Overview',
  '/admin/projects': 'Projects',
  '/admin/partners': 'Partner Logos',
  '/admin/profile': 'Profile & CV',
  '/admin/media': 'Media Library',
  '/admin/settings': 'Site Settings',
}

export function AdminLayout({ session }: { session: AdminSession }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const toggleBtnRef = useRef<HTMLButtonElement>(null)

  const pageTitle = PAGE_TITLES[pathname] ?? 'Overview'
  const avatarLetter = session.email.trim().charAt(0).toUpperCase() || 'A'

  useEffect(() => {
    setDrawerOpen(false)
  }, [pathname])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 64rem)')
    const onResize = (event: MediaQueryListEvent) => {
      if (event.matches) setDrawerOpen(false)
    }
    mq.addEventListener('change', onResize)
    return () => mq.removeEventListener('change', onResize)
  }, [])

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onShortcut)
    return () => window.removeEventListener('keydown', onShortcut)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', drawerOpen)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false)
        toggleBtnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [drawerOpen])

  async function handleSignOut() {
    setSigningOut(true)
    await signOutAdmin()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="admin-shell min-h-screen bg-ice text-navy lg:flex">
      {/* Bright White SaaS Sidebar (Desktop Fixed/Sticky + Mobile Slide Drawer) */}
      <aside
        id="admin-sidebar"
        aria-label="Admin navigation"
        className={`no-print fixed inset-y-0 left-0 z-50 flex w-[260px] shrink-0 flex-col justify-between border-r border-line/60 bg-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          drawerOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="flex items-center justify-between gap-2 px-2 pb-6">
            <Link
              to="/admin"
              className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap"
              aria-label="Mahesa Alghifari Admin Home"
            >
              <span className="font-display text-sm font-extrabold tracking-tight text-navy">
                Mahesa Alghifari
              </span>
              <span className="rounded-full bg-soft px-2.5 py-0.5 text-[10px] font-bold tracking-[0.08em] text-blue">
                Admin
              </span>
            </Link>

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false)
                toggleBtnRef.current?.focus()
              }}
              aria-label="Close navigation menu"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl text-slate hover:bg-ice hover:text-navy lg:hidden"
            >
              ✕
            </button>
          </div>

          <nav className="space-y-6">
            {NAV_GROUPS.map((group) => (
              <div key={group.heading}>
                <p className="px-3.5 pb-2 text-[11px] font-semibold tracking-[0.12em] text-slate uppercase">
                  {group.heading}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setDrawerOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-11 items-center gap-3 rounded-xl px-3.5 text-sm transition ${
                          isActive
                            ? 'bg-soft font-semibold text-blue'
                            : 'font-medium text-slate hover:bg-ice hover:text-navy'
                        }`
                      }
                    >
                      <AdminIcon name={item.icon} />
                      <span>{item.label}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>

        <div className="space-y-3 border-t border-line/60 p-4">
          <div className="rounded-2xl bg-ice p-4">
            <p className="truncate text-xs font-semibold text-navy">{session.email}</p>
            <span className="mt-1.5 inline-flex rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-blue uppercase">
              {session.role}
            </span>
          </div>

          <button
            type="button"
            disabled={signingOut}
            onClick={handleSignOut}
            className="flex min-h-11 w-full items-center justify-start gap-3 rounded-xl px-3.5 text-sm font-medium text-slate transition hover:bg-danger/8 hover:text-danger disabled:opacity-50"
          >
            <AdminIcon name="logout" />
            <span>{signingOut ? 'Logging out...' : 'Log out'}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Scrim */}
      {drawerOpen && (
        <button
          type="button"
          aria-label="Close navigation backdrop"
          onClick={() => {
            setDrawerOpen(false)
            toggleBtnRef.current?.focus()
          }}
          className="no-print fixed inset-0 z-40 bg-navy/25 lg:hidden"
        />
      )}

      {/* Workspace Column */}
      <div className="flex min-w-0 flex-1 flex-col" inert={drawerOpen}>
        <header className="no-print px-4 pt-6 pb-2 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <button
                ref={toggleBtnRef}
                type="button"
                onClick={() => setDrawerOpen((prev) => !prev)}
                aria-expanded={drawerOpen}
                aria-controls="admin-sidebar"
                aria-label="Open navigation menu"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-line bg-white text-navy lg:hidden"
              >
                <AdminIcon name="menu" />
              </button>

              <div className="min-w-0">
                <p className="text-xs font-medium text-slate">
                  <span className="font-semibold text-blue">Dashboard</span>
                  {pathname !== '/admin' && <span> / {pageTitle}</span>}
                </p>
                <h1 className="truncate font-display text-2xl font-bold tracking-[-0.03em] text-navy sm:text-3xl">
                  {pageTitle}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Quick search (Ctrl+K)"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-line bg-white px-3 text-xs font-medium text-slate shadow-xs transition hover:border-blue hover:text-navy sm:px-4"
              >
                <AdminIcon name="search" className="h-4 w-4 text-navy" />
                <span className="hidden sm:inline">Quick search...</span>
                <kbd className="hidden rounded-md bg-ice px-1.5 py-0.5 font-sans text-[10px] font-semibold text-slate md:inline">
                  Ctrl K
                </kbd>
              </button>

              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-xs font-semibold text-navy shadow-xs transition hover:border-navy sm:inline-flex"
              >
                <span>View Live Site</span>
                <AdminIcon name="external" className="h-3.5 w-3.5" />
              </Link>

              <div className="hidden items-center gap-2.5 md:flex">
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-soft font-display text-sm font-bold text-blue"
                >
                  {avatarLetter}
                </div>
                <div className="text-left">
                  <p className="max-w-[180px] truncate text-xs font-semibold text-navy">{session.email}</p>
                  <p className="text-[11px] capitalize text-slate">{session.role}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main id="main-content" key={pathname} className="page-enter mx-auto w-full max-w-[1400px] flex-1 px-4 pt-4 pb-10 sm:px-6 lg:px-8">
          <Outlet context={session} />
        </main>
      </div>

      <ScrollToTopButton />
      <AdminCommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  )
}
