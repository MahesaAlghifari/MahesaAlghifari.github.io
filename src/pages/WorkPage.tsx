import { useLoaderData, useRouteLoaderData } from 'react-router'
import { SITE_SETTINGS } from '@/data/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { Project, SiteSettings } from '@/types'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { BentoCtaCard } from '@/components/bento/BentoCtaCard'
import { BentoHeroGrid } from '@/components/bento/BentoHeroGrid'
import { BentoPhotographySection } from '@/components/bento/BentoPhotographySection'
import { BentoWorkSection } from '@/components/bento/BentoWorkSection'

export default function WorkPage() {
  const projects = useLoaderData() as Project[]
  const settings = (useRouteLoaderData('root') as SiteSettings | undefined) ?? SITE_SETTINGS

  usePageMeta(
    'Mahesa Alghifari | Designer, Web Developer & Photographer',
    settings.tagline,
  )

  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const contactHref = whatsappUrl ?? `mailto:${settings.contactEmail}`
  const isExternalContact = Boolean(whatsappUrl)

  return (
    <div className="bg-[#FAFAFA] text-zinc-900">
      <BentoHeroGrid settings={settings} />
      <BentoWorkSection
        projects={projects}
        contactHref={contactHref}
        isExternalContact={isExternalContact}
      />
      <BentoPhotographySection />
      <BentoCtaCard settings={settings} />
    </div>
  )
}
