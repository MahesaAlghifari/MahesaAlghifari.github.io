import { useEffect, useRef, useState } from 'react'
import { Outlet, ScrollRestoration, useLoaderData, useLocation } from 'react-router'
import { SITE_SETTINGS } from '@/data/site'
import { syncRobotsMeta } from '@/hooks/usePageMeta'
import type { SiteSettings } from '@/types'
import { usePrototypeVariant } from '@/utils/prototypeVariant'
import { FloatingEditorialNav } from '@/components/prototypes/FloatingEditorialNav'
import { Footer } from './Footer'
import { Header } from './Header'
import { SkipLink } from './SkipLink'
import { ScrollToTopButton } from '@/components/ui/ScrollToTopButton'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { CustomCursor } from '@/components/ui/CustomCursor'

export function RootLayout() {
  const settings = (useLoaderData() as SiteSettings | undefined) ?? SITE_SETTINGS
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleButtonRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const [activeVariant] = usePrototypeVariant()

  const isHome = pathname === '/' || pathname === '/work'
  const theme: 'light' | 'dark' =
    isHome && (activeVariant === '3' || activeVariant === '5') ? 'dark' : 'light'
  const useUniqueNav = isHome && (activeVariant === '4' || activeVariant === '5')

  useEffect(() => {
    syncRobotsMeta(!(settings.robotsIndex ?? false))
  }, [settings.robotsIndex])

  return (
    <div
      className={
        theme === 'dark'
          ? 'min-h-screen bg-[#07090E] text-white'
          : 'min-h-screen bg-[#EAF2FA] text-zinc-900'
      }
    >
      <CustomCursor />
      <SkipLink />
      {useUniqueNav ? (
        <FloatingEditorialNav theme={theme} settings={settings} />
      ) : (
        <Header
          settings={settings}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          toggleButtonRef={toggleButtonRef}
          theme={theme}
        />
      )}
      <main
        id="main-content"
        tabIndex={-1}
        key={pathname}
        className={`page-enter ${theme === 'dark' ? 'bg-[#07090E] text-white' : ''}`}
        inert={menuOpen}
      >
        <Outlet />
      </main>
      <Footer settings={settings} inert={menuOpen} theme={theme} />
      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
        <ScrollToTopButton hidden={menuOpen} stacked />
        <WhatsAppButton
          whatsappNumber={settings.whatsappNumber}
          whatsappMessage={settings.whatsappMessage}
          hidden={menuOpen}
        />
      </div>
      <ScrollRestoration />
    </div>
  )
}
