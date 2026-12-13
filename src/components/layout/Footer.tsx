import type { SiteSettings } from '@/types'

interface FooterProps {
  settings: SiteSettings
  inert?: boolean
  theme?: 'light' | 'dark'
}

export function Footer({ settings, inert = false, theme = 'light' }: FooterProps) {
  const isDark = theme === 'dark'

  return (
    <footer
      inert={inert}
      className={`relative z-10 border-t bg-transparent pt-8 pb-24 transition-colors sm:py-8 ${
        isDark ? 'border-white/10 text-zinc-400' : 'border-zinc-200/70 text-zinc-500'
      }`}
    >
      <div className="shell flex items-center justify-center text-center">
        <p className="font-sans text-xs font-light tracking-wide">
          © {new Date().getFullYear()} {settings.siteName || 'Mahesa Alghifari'}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
