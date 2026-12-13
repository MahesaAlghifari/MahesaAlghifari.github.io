import { useEffect, useRef, useState } from 'react'
import { Outlet, ScrollRestoration, useLoaderData, useLocation } from 'react-router'
import { SITE_SETTINGS } from '@/data/site'
import { syncRobotsMeta } from '@/hooks/usePageMeta'
import type { SiteSettings } from '@/types'
import { usePrototypeVariant } from '@/utils/prototypeVariant'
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
  const headerTheme: 'light' | 'dark' =
    isHome && (activeVariant === '3' || activeVariant === '5') ? 'dark' : 'light'
  const footerTheme: 'light' | 'dark' =
    isHome && (activeVariant === '3' || activeVariant === '5' || activeVariant === '6')
      ? 'dark'
      : 'light'

  useEffect(() => {
    syncRobotsMeta(!(settings.robotsIndex ?? false))
  }, [settings.robotsIndex])

  return (
    <div
      className={
        headerTheme === 'dark'
          ? 'min-h-screen bg-[#0A0B0E] text-white'
          : 'min-h-screen bg-white text-zinc-900'
      }
    >
      <CustomCursor />
      <SkipLink />
      <Header
        settings={settings}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        toggleButtonRef={toggleButtonRef}
        theme={headerTheme}
      />
      <main
        id="main-content"
        tabIndex={-1}
        key={pathname}
        className={`page-enter ${headerTheme === 'dark' ? 'bg-[#0A0B0E] text-white' : ''}`}
        inert={menuOpen}
      >
        <Outlet />
      </main>
      <Footer settings={settings} inert={menuOpen} theme={footerTheme} />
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
