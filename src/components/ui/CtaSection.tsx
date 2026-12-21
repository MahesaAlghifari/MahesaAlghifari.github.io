import { useRouteLoaderData } from 'react-router'
import { SITE_SETTINGS } from '@/data/site'
import type { SiteSettings } from '@/types'
import { pickLang, useSiteLanguage } from '@/utils/siteLanguage'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { ArrowIcon } from './ArrowIcon'

const CTA_COPY = {
  nextStep: { en: 'Next Step', id: 'Langkah Berikutnya' },
  defaultTitle: { en: 'Let’s build something sharp & lasting.', id: 'Mari bangun produk yang tajam & berdampak.' },
  subtitlePrefix: {
    en: 'Available for full-time roles, freelance product design, and end-to-end web development. Direct email:',
    id: 'Tersedia untuk peran penuh waktu, proyek desain produk lepas, dan pengembangan web menyeluruh. Email langsung:',
  },
  startProject: { en: 'Start a Project', id: 'Mulai Proyek' },
} as const

export function CtaSection({ title }: { title?: string }) {
  const settings = (useRouteLoaderData('root') as SiteSettings | undefined) ?? SITE_SETTINGS
  const [lang] = useSiteLanguage()
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const contactHref = whatsappUrl ?? `mailto:${settings.contactEmail}`
  const isExternal = Boolean(whatsappUrl)
  const resolvedTitle = title ?? pickLang(lang, CTA_COPY.defaultTitle)

  return (
    <section className="surface-dark relative overflow-hidden bg-[#08090C] py-20 text-white sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[#3B82F6]/12 blur-[120px]"
      />

      <div className="shell relative z-10 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end lg:gap-16">
        <div className="max-w-2xl space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1 font-sans text-[11px] font-medium tracking-[0.2em] text-[#93C5FD] uppercase">
            {pickLang(lang, CTA_COPY.nextStep)}
          </span>
          <h2 className="font-display text-[clamp(30px,4.8vw,54px)] leading-[1.06] font-light tracking-[-0.03em] text-white">
            {resolvedTitle}
          </h2>
          <p className="font-sans text-sm leading-relaxed font-light text-zinc-400 sm:text-base">
            {pickLang(lang, CTA_COPY.subtitlePrefix)}{' '}
            <a
              href={`mailto:${settings.contactEmail}`}
              className="font-normal text-[#93C5FD] underline-offset-4 hover:underline"
            >
              {settings.contactEmail}
            </a>
          </p>
        </div>

        <a
          href={contactHref}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-full bg-[#3B82F6] px-7 py-3.5 font-sans text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#2563EB]"
        >
          <span>{pickLang(lang, CTA_COPY.startProject)}</span>
          <ArrowIcon />
        </a>
      </div>
    </section>
  )
}
