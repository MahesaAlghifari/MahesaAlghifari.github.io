import { SITE_SETTINGS } from '@/data/site'
import type { SiteSettings } from '@/types'
import { buildWhatsAppUrl, formatWhatsAppDisplay } from '@/utils/whatsapp'

const DUMMY_SOCIAL_FALLBACKS = [
  { label: 'GitHub', href: 'https://github.com/MahesaAlghifari', isPlaceholder: false },
  { label: 'Instagram', href: '#photography', isPlaceholder: true },
  { label: 'Dribbble', href: '#work', isPlaceholder: true },
  { label: 'LinkedIn', href: '#work', isPlaceholder: true },
]

interface FooterProps {
  settings: SiteSettings
  inert?: boolean
  theme?: 'light' | 'dark'
}

export function Footer({ settings, inert = false, theme = 'light' }: FooterProps) {
  const isDark = theme === 'dark'
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const whatsappLabel = formatWhatsAppDisplay(settings.whatsappNumber) || settings.whatsappNumber
  const locationText =
    (settings.officeAddress || SITE_SETTINGS.officeAddress || 'Bogor, Indonesia')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .join(', ') || 'Bogor, Indonesia'

  const configuredSocial = settings.socialLinks.filter((item) => item.href)
  const socialItems =
    configuredSocial.length > 0
      ? configuredSocial.map((item) => ({ ...item, isPlaceholder: false }))
      : DUMMY_SOCIAL_FALLBACKS

  return (
    <footer
      inert={inert}
      className={`border-t py-10 transition-colors sm:py-12 ${
        isDark
          ? 'border-white/10 bg-[#0A0B0E] text-white'
          : 'border-zinc-200/80 bg-[#FAFAFA] text-zinc-900'
      }`}
    >
      <div className="shell">
        <div
          className={`rounded-3xl border p-6 shadow-xs sm:p-8 lg:p-10 ${
            isDark
              ? 'border-white/10 bg-[#111318]'
              : 'border-zinc-200/80 bg-white'
          }`}
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="space-y-3 md:col-span-5">
              <p className={`font-display text-lg font-bold tracking-tight ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                {settings.siteName || 'Mahesa Alghifari'}
              </p>
              <p className={`text-xs font-medium tracking-wide uppercase ${isDark ? 'text-[#93C5FD]' : 'text-zinc-500'}`}>
                Designer · Web Developer · Photographer
              </p>
              <p className={`max-w-sm text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                {settings.tagline || SITE_SETTINGS.tagline}
              </p>
            </div>

            <div className="space-y-2.5 md:col-span-3">
              <p className={`text-xs font-semibold tracking-wider uppercase ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                Location &amp; Contact
              </p>
              <p className={`text-sm font-medium ${isDark ? 'text-zinc-200' : 'text-zinc-800'}`}>{locationText}</p>
              <a
                href={`mailto:${settings.contactEmail}`}
                className={`block truncate text-sm transition-colors ${
                  isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {settings.contactEmail}
              </a>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
                    isDark ? 'text-zinc-300 hover:text-white' : 'text-zinc-700 hover:text-zinc-900'
                  }`}
                >
                  <span>WhatsApp ({whatsappLabel})</span>
                </a>
              )}
            </div>

            <div className="space-y-3 md:col-span-4">
              <p className={`text-xs font-semibold tracking-wider uppercase ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                Elsewhere
              </p>
              <div className="flex flex-wrap gap-2">
                {socialItems.map((item) => {
                  const external = /^https?:\/\//i.test(item.href)
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      title={item.isPlaceholder ? `${item.label} (placeholder link)` : item.label}
                      className={`inline-flex min-h-10 items-center rounded-full border px-4 text-xs font-medium transition-colors ${
                        isDark
                          ? 'border-white/12 bg-white/[0.04] text-zinc-300 hover:border-white/25 hover:bg-white/10 hover:text-white'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-900'
                      }`}
                    >
                      {item.label}
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          <div
            className={`mt-8 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center ${
              isDark ? 'border-white/10 text-zinc-500' : 'border-zinc-100 text-zinc-500'
            }`}
          >
            <p>© {new Date().getFullYear()} {settings.siteName || 'Mahesa Alghifari'}. All rights reserved.</p>
            <p>Built with React, TypeScript &amp; Tailwind CSS.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
