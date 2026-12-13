import { PARTNER_LOGOS, type PartnerLogoItem } from '@/data/portfolioExtended'
import { resolveMediaUrl } from '@/utils/mediaUrl'

interface PartnerLogosStripProps {
  theme: 'light' | 'dark'
}

const GROUP_CONFIG: ReadonlyArray<{
  shape: PartnerLogoItem['shape']
  gridClass: string
  slotClass: string
}> = [
  {
    shape: 'square',
    gridClass: 'mx-auto grid max-w-2xl grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-4 sm:gap-10',
    slotClass: 'flex h-12 w-24 items-center justify-center sm:h-14 sm:w-28',
  },
  {
    shape: 'wide',
    gridClass:
      'mx-auto mt-8 grid max-w-4xl grid-cols-2 items-center justify-items-center gap-x-8 gap-y-7 sm:mt-10 sm:grid-cols-3 sm:gap-x-12 sm:gap-y-8',
    slotClass: 'flex h-8 w-40 items-center justify-center sm:h-9 sm:w-44',
  },
]

/** Renders partner logos statically on a transparent backdrop grouped by aspect shape. */
export function PartnerLogosStrip({ theme }: PartnerLogosStripProps) {
  const isDark = theme === 'dark'

  return (
    <section
      aria-label="Clients and partner institutions"
      className="relative z-10 bg-transparent py-10 sm:py-14"
    >
      <div className="shell space-y-8 sm:space-y-10">
        <p
          className={`text-center font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
            isDark ? 'text-zinc-400' : 'text-zinc-500'
          }`}
        >
          Trusted &amp; Collaborated With
        </p>

        <div>
          {GROUP_CONFIG.map(({ shape, gridClass, slotClass }) => {
            const items = PARTNER_LOGOS.filter((partner) => partner.shape === shape)
            return (
              <div key={shape} className={gridClass}>
                {items.map((partner) => {
                  const src = isDark && partner.darkImageUrl ? partner.darkImageUrl : partner.imageUrl
                  return (
                    <div key={partner.id} className={slotClass}>
                      <img
                        src={resolveMediaUrl(src)}
                        alt={partner.name}
                        title={partner.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain opacity-85 transition-opacity duration-200 hover:opacity-100"
                      />
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
