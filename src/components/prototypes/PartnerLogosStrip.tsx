import { useEffect, useState } from 'react'
import { Reveal } from '@/components/ui/Reveal'
import { PARTNER_LOGOS, type PartnerLogoItem } from '@/data/portfolioExtended'
import { SHARED_COPY } from '@/data/translations'
import { getPartnerLogos } from '@/services/portfolioContentService'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { pickLang, useSiteLanguage } from '@/utils/siteLanguage'

interface PartnerLogosStripProps {
  theme: 'light' | 'dark'
}

const SLOT_CLASS_BY_SHAPE: Record<PartnerLogoItem['shape'], string> = {
  square: 'flex h-14 w-24 items-center justify-center sm:h-16 sm:w-28 lg:h-20 lg:w-full',
  wide: 'flex h-9 w-36 items-center justify-center sm:h-11 sm:w-44 lg:h-14 lg:w-full',
}

const SYMMETRIC_ROW_CLASS =
  'flex flex-wrap items-center justify-center gap-x-6 gap-y-6 lg:grid lg:w-full lg:grid-cols-[1fr_1fr_1.85fr_1.85fr_1.85fr_1fr_1fr] lg:items-center lg:justify-items-center lg:gap-x-6 xl:gap-x-8'

const FALLBACK_ROW_CLASS = 'flex flex-wrap items-center justify-center gap-6'

/** Arranges 8 square + 6 wide logos into 2 symmetric rows (2 square - 3 wide - 2 square). */
function buildLogoRows(logos: PartnerLogoItem[]): PartnerLogoItem[][] {
  const squareItems = logos.filter((logo) => logo.shape === 'square')
  const wideItems = logos.filter((logo) => logo.shape === 'wide')

  const row1 = [...squareItems.slice(0, 2), ...wideItems.slice(0, 3), ...squareItems.slice(2, 4)]
  const row2 = [...squareItems.slice(4, 6), ...wideItems.slice(3, 6), ...squareItems.slice(6, 8)]
  const overflow = [...squareItems.slice(8), ...wideItems.slice(6)]

  return [row1, row2, overflow].filter((row) => row.length > 0)
}

/** Shared grayscale-to-color filter classes matching PartnerLogosStrip styling. */
export function getLogoGrayscaleHoverClass(isDark: boolean, withGroupHover = false): string {
  if (isDark) {
    return withGroupHover
      ? 'grayscale brightness-90 opacity-50 hover:grayscale-0 hover:brightness-100 hover:opacity-100 group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-100'
      : 'grayscale brightness-90 opacity-50 hover:grayscale-0 hover:brightness-100 hover:opacity-100'
  }
  return withGroupHover
    ? 'grayscale contrast-75 brightness-110 opacity-50 hover:grayscale-0 hover:contrast-100 hover:brightness-100 hover:opacity-100 group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 group-hover:opacity-100'
    : 'grayscale contrast-75 brightness-110 opacity-50 hover:grayscale-0 hover:contrast-100 hover:brightness-100 hover:opacity-100'
}

interface ExperienceInstitutionLogoProps {
  logoUrl?: string
  darkLogoUrl?: string
  logoShape?: 'square' | 'wide'
  alt: string
  isDark: boolean
}

/** Shared transparent institution logo mark used in experience rows. */
export function ExperienceInstitutionLogo({
  logoUrl,
  darkLogoUrl,
  logoShape = 'square',
  alt,
  isDark,
}: ExperienceInstitutionLogoProps) {
  const src = isDark && darkLogoUrl ? darkLogoUrl : logoUrl
  if (!src) return null

  const sizeClass =
    logoShape === 'wide'
      ? 'h-5 w-auto max-w-[92px] sm:h-6'
      : 'h-6 w-auto max-w-[76px] sm:h-7'

  return (
    <img
      src={resolveMediaUrl(src)}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`${sizeClass} shrink-0 object-contain transition-all duration-300 ease-out ${getLogoGrayscaleHoverClass(isDark, true)}`}
    />
  )
}

/** Renders a single partner logo image with consistent grayscale-to-color hover styling. */
function renderPartnerImage(
  partner: PartnerLogoItem,
  isDark: boolean,
  logoFilterClass: string,
) {
  const src = isDark && partner.darkImageUrl ? partner.darkImageUrl : partner.imageUrl
  return (
    <img
      src={resolveMediaUrl(src)}
      alt={partner.name}
      title={partner.name}
      loading="lazy"
      decoding="async"
      className={`h-full w-full cursor-pointer object-contain transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 ${logoFilterClass}`}
    />
  )
}

/** Renders partner logos statically across full container width with grayscale-to-color hover. */
export function PartnerLogosStrip({ theme }: PartnerLogosStripProps) {
  const isDark = theme === 'dark'
  const [lang] = useSiteLanguage()
  const [logos, setLogos] = useState<PartnerLogoItem[]>(PARTNER_LOGOS)

  useEffect(() => {
    let active = true
    void getPartnerLogos().then((items) => {
      if (active) setLogos(items)
    })
    return () => {
      active = false
    }
  }, [])

  const rows = buildLogoRows(logos)
  const squareItems = logos.filter((logo) => logo.shape === 'square')
  const wideItems = logos.filter((logo) => logo.shape === 'wide')
  const logoFilterClass = getLogoGrayscaleHoverClass(isDark)

  return (
    <section
      aria-label={pickLang(lang, SHARED_COPY.partners.ariaLabel)}
      className="relative z-10 bg-transparent py-10 sm:py-12"
    >
      <div className="shell space-y-6 sm:space-y-8">
        <Reveal delay={60} className="space-y-6 sm:space-y-8">
          <p
            className={`text-center font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
              isDark ? 'text-zinc-400' : 'text-zinc-500'
            }`}
          >
            {pickLang(lang, SHARED_COPY.partners.eyebrow)}
          </p>

          {/* Mobile & Tablet (< lg): 3 square per row + 2 wide per row */}
          <div className="w-full lg:hidden">
            {squareItems.length > 0 && (
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-5">
                {squareItems.map((partner) => (
                  <div
                    key={partner.id}
                    className="flex h-14 w-[calc((100%-2rem)/3)] max-w-[104px] items-center justify-center sm:h-16"
                  >
                    {renderPartnerImage(partner, isDark, logoFilterClass)}
                  </div>
                ))}
              </div>
            )}

            {wideItems.length > 0 && (
              <div className="mt-7 grid grid-cols-2 items-center justify-items-center gap-x-5 gap-y-5">
                {wideItems.map((partner) => (
                  <div
                    key={partner.id}
                    className="flex h-10 w-full max-w-[165px] items-center justify-center sm:h-11"
                  >
                    {renderPartnerImage(partner, isDark, logoFilterClass)}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Desktop (lg+): 2 symmetric rows [2 square - 3 wide - 2 square] */}
          <div className="hidden w-full space-y-8 lg:block lg:space-y-10">
            {rows.map((row, rowIndex) => (
              <Reveal key={`partner-row-${rowIndex + 1}`} delay={rowIndex * 110}>
                <div className={row.length === 7 ? SYMMETRIC_ROW_CLASS : FALLBACK_ROW_CLASS}>
                  {row.map((partner) => (
                    <div key={partner.id} className={SLOT_CLASS_BY_SHAPE[partner.shape]}>
                      {renderPartnerImage(partner, isDark, logoFilterClass)}
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
