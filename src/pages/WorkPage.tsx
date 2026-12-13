import { useLoaderData, useRouteLoaderData } from 'react-router'
import { SITE_SETTINGS } from '@/data/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { Project, SiteSettings } from '@/types'
import { usePrototypeVariant } from '@/utils/prototypeVariant'
import { PrototypeDarkroomExtended } from '@/components/prototypes/PrototypeDarkroomExtended'
import { PrototypeDarkroomGallery } from '@/components/prototypes/PrototypeDarkroomGallery'
import { PrototypeHybridFlowDarkroom } from '@/components/prototypes/PrototypeHybridFlowDarkroom'
import { PrototypeSwissFlow } from '@/components/prototypes/PrototypeSwissFlow'
import { PrototypeSwissFlowExtended } from '@/components/prototypes/PrototypeSwissFlowExtended'
import { PrototypeSwissIndex } from '@/components/prototypes/PrototypeSwissIndex'
import { PrototypeSwitcherBar } from '@/components/prototypes/PrototypeSwitcherBar'

export default function WorkPage() {
  const projects = useLoaderData() as Project[]
  const settings = (useRouteLoaderData('root') as SiteSettings | undefined) ?? SITE_SETTINGS
  const [variant, setVariant] = usePrototypeVariant()

  usePageMeta(
    'Mahesa Alghifari | Designer, Web Developer & Photographer',
    settings.tagline,
  )

  return (
    <>
      {variant === '1' && <PrototypeSwissFlow projects={projects} settings={settings} />}
      {variant === '2' && <PrototypeSwissIndex projects={projects} settings={settings} />}
      {variant === '3' && <PrototypeDarkroomGallery projects={projects} settings={settings} />}
      {variant === '4' && <PrototypeSwissFlowExtended projects={projects} settings={settings} />}
      {variant === '5' && <PrototypeDarkroomExtended projects={projects} settings={settings} />}
      {variant === '6' && <PrototypeHybridFlowDarkroom projects={projects} settings={settings} />}
      <PrototypeSwitcherBar activeVariant={variant} onSelect={setVariant} />
    </>
  )
}
