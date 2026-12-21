import { useEffect, useRef, useState } from 'react'
import { Outlet, ScrollRestoration, useLoaderData, useLocation } from 'react-router'
import { SITE_SETTINGS } from '@/data/site'
import { SHARED_COPY } from '@/data/translations'
import { syncRobotsMeta } from '@/hooks/usePageMeta'
import type { SiteSettings } from '@/types'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'
import { pickLang, useSiteLanguage } from '@/utils/siteLanguage'
import { Footer } from './Footer'
import { Header } from './Header'
import { SkipLink } from './SkipLink'
import { IconMoon, IconSun } from '@/components/prototypes/PortfolioIcons'
import { ScrollToTopButton } from '@/components/ui/ScrollToTopButton'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { CustomCursor } from '@/components/ui/CustomCursor'

export function RootLayout() {
  const settings = (useLoaderData() as SiteSettings | undefined) ?? SITE_SETTINGS
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleButtonRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const [theme, toggleUnifiedTheme] = useUnifiedThemeMode()
  const [lang] = useSiteLanguage()
  const isDark = theme === 'dark'
  const themeToggleLabel = isDark
    ? pickLang(lang, SHARED_COPY.theme.toLightAria)
    : pickLang(lang, SHARED_COPY.theme.toDarkAria)

  useEffect(() => {
    syncRobotsMeta(!(settings.robotsIndex ?? true))
  }, [settings.robotsIndex])

  return (
    <div
      data-theme={theme}
      className={
        isDark
          ? 'min-h-screen bg-[#07090E] text-white'
          : 'min-h-screen bg-[#EAF2FA] text-zinc-900'
      }
    >
      <CustomCursor />
      <SkipLink />
      <Header
        settings={settings}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        toggleButtonRef={toggleButtonRef}
        theme={theme}
      />
      <main
        id="main-content"
        tabIndex={-1}
        key={pathname}
        className={`page-enter ${isDark ? 'bg-[#07090E] text-white' : ''}`}
        inert={menuOpen}
      >
        <Outlet />
      </main>
      <Footer settings={settings} inert={menuOpen} theme={theme} />
      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
        <ScrollToTopButton hidden={menuOpen} stacked theme={theme} />
        <div className="flex items-center gap-2.5">
          {!menuOpen && (
            <button
              type="button"
              onClick={toggleUnifiedTheme}
              aria-label={themeToggleLabel}
              title={themeToggleLabel}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isDark
                  ? 'border-white/15 bg-[#0C1018]/80 text-[#93C5FD] shadow-[0_10px_28px_rgba(0,0,0,0.45)] hover:border-white/30 hover:text-white focus-visible:outline-[#3B82F6]'
                  : 'border-zinc-200/80 bg-white/85 text-[#0B0D12] shadow-[0_10px_28px_rgba(11,13,18,0.12)] hover:border-[#245bdb] hover:text-[#245bdb] focus-visible:outline-[#245bdb]'
              }`}
            >
              {isDark ? <IconSun className="h-[18px] w-[18px]" /> : <IconMoon className="h-[18px] w-[18px]" />}
            </button>
          )}
          <WhatsAppButton
            whatsappNumber={settings.whatsappNumber}
            whatsappMessage={settings.whatsappMessage}
            hidden={menuOpen}
            theme={theme}
          />
        </div>
      </div>
      <ScrollRestoration />
    </div>
  )
}
