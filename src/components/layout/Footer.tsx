import type { SiteSettings } from '@/types'
import { SHARED_COPY } from '@/data/translations'
import { pickLang, useSiteLanguage } from '@/utils/siteLanguage'

interface FooterProps {
  settings: SiteSettings
  inert?: boolean
  theme?: 'light' | 'dark'
}

export function Footer({ settings, inert = false, theme = 'light' }: FooterProps) {
  const isDark = theme === 'dark'
  const [lang] = useSiteLanguage()

  return (
    <footer
      inert={inert}
      className={`relative z-10 border-t bg-transparent pt-8 pb-24 transition-colors sm:py-8 ${
        isDark ? 'border-white/10 text-zinc-400' : 'border-zinc-200/70 text-zinc-500'
      }`}
    >
      <div className="shell flex items-center justify-center text-center">
        <p className="font-sans text-xs font-light leading-relaxed tracking-wide">
          <span>© {new Date().getFullYear()} {settings.siteName || 'Mahesa Alghifari'}.</span>{' '}
          <span className="mt-0.5 block sm:mt-0 sm:inline">{pickLang(lang, SHARED_COPY.footer.rights)}</span>
        </p>
      </div>
    </footer>
  )
}
