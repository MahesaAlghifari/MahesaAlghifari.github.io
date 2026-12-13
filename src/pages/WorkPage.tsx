import { useEffect } from 'react'
import { useLoaderData, useLocation, useRouteLoaderData } from 'react-router'
import { SITE_SETTINGS } from '@/data/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { Project, SiteSettings } from '@/types'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'
import { PrototypeUnifiedPortfolio } from '@/components/prototypes/PrototypeUnifiedPortfolio'

export default function WorkPage() {
  const projects = useLoaderData() as Project[]
  const settings = (useRouteLoaderData('root') as SiteSettings | undefined) ?? SITE_SETTINGS
  const [unifiedTheme] = useUnifiedThemeMode()
  const { hash } = useLocation()

  usePageMeta(
    'Mahesa Alghifari | Designer, Web Developer & Photographer',
    settings.tagline,
  )

  useEffect(() => {
    if (!hash) return
    const targetId = hash.slice(1)
    if (!targetId) return

    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId)
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)

    return () => window.clearTimeout(timer)
  }, [hash])

  return <PrototypeUnifiedPortfolio projects={projects} settings={settings} theme={unifiedTheme} />
}
