import { SITE_SETTINGS } from '@/data/site'
import type { SiteSettings } from '@/types'
import { buildWhatsAppUrl, formatWhatsAppDisplay } from '@/utils/whatsapp'

const DUMMY_SOCIAL_FALLBACKS = [
  { label: 'GitHub', href: 'https://github.com/MahesaAlghifari', isPlaceholder: false },
  { label: 'Instagram', href: '#photography', isPlaceholder: true },
  { label: 'Dribbble', href: '#work', isPlaceholder: true },
  { label: 'LinkedIn', href: '#work', isPlaceholder: true },
]

export function Footer({ settings, inert = false }: { settings: SiteSettings; inert?: boolean }) {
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
    <footer inert={inert} className="border-t border-zinc-200/80 bg-[#FAFAFA] py-10 text-zinc-900 sm:py-12">
      <div className="shell">
        <div className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="space-y-3 md:col-span-5">
              <p className="font-display text-lg font-bold tracking-tight text-zinc-900">
                {settings.siteName || 'Mahesa Alghifari'}
              </p>
              <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                Designer · Web Developer · Photographer
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-zinc-600">
                {settings.tagline || SITE_SETTINGS.tagline}
              </p>
            </div>

            <div className="space-y-2.5 md:col-span-3">
              <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">Location &amp; Contact</p>
              <p className="text-sm font-medium text-zinc-800">{locationText}</p>
              <a
                href={`mailto:${settings.contactEmail}`}
                className="block truncate text-sm text-zinc-600 transition-colors hover:text-zinc-900"
              >
                {settings.contactEmail}
              </a>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900"
                >
                  <span>WhatsApp ({whatsappLabel})</span>
                </a>
              )}
            </div>

            <div className="space-y-3 md:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">Elsewhere</p>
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
                      className="inline-flex min-h-10 items-center rounded-full border border-zinc-200 bg-zinc-50 px-4 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-900"
                    >
                      {item.label}
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-zinc-100 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {settings.siteName || 'Mahesa Alghifari'}. All rights reserved.</p>
            <p>Built with React, TypeScript &amp; Tailwind CSS.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
