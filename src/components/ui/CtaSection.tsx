import { useRouteLoaderData } from 'react-router'
import { SITE_SETTINGS } from '@/data/site'
import type { SiteSettings } from '@/types'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { ArrowIcon } from './ArrowIcon'
import { EditorialLabelStack } from './EditorialLabelStack'

export function CtaSection({ title = 'Your next digital advantage starts here.' }: { title?: string }) {
  const settings = (useRouteLoaderData('root') as SiteSettings | undefined) ?? SITE_SETTINGS
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const contactHref = whatsappUrl ?? `mailto:${settings.contactEmail}`
  const isExternal = Boolean(whatsappUrl)

  return (
    <section className="surface-dark border-t-4 border-blue bg-navy py-16 text-white md:py-20 lg:flex lg:min-h-[calc(100svh-80px)] lg:items-center">
      <div className="shell flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end lg:gap-[70px]">
        <div>
          <EditorialLabelStack kicker="LET'S WORK" headline="TOGETHER" subBadge="NEXT STEP" />
          <h2 className="mt-5 max-w-[780px] font-display text-[clamp(28px,4.5vw,52px)] leading-[1.06] font-extrabold text-white uppercase">
            {title}
          </h2>
          <p className="mt-5 text-white/80">Have a business challenge or a project in mind? Let's explore what's possible.</p>
        </div>
        <a
          href={contactHref}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-none bg-blue px-8 py-4 font-display text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-white hover:text-navy"
        >
          START A PROJECT <ArrowIcon />
        </a>
      </div>
    </section>
  )
}
