import { PARTNER_LOGOS, type PartnerLogoItem } from '@/data/portfolioExtended'
import { resolveMediaUrl } from '@/utils/mediaUrl'

interface PartnerLogosStripProps {
  theme: 'light' | 'dark'
}

const GROUP_CONFIG: ReadonlyArray<{
  shape: PartnerLogoItem['shape']
  containerClass: string
  slotClass: string
}> = [
  {
    shape: 'square',
    containerClass:
      'mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-12 sm:gap-y-7',
    slotClass: 'flex h-12 w-24 items-center justify-center sm:h-14 sm:w-28',
  },
  {
    shape: 'wide',
    containerClass:
      'mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14 sm:gap-y-8',
    slotClass: 'flex h-8 w-36 items-center justify-center sm:h-9 sm:w-44',
  },
]

/** Renders partner logos statically on a transparent backdrop with grayscale-to-color hover. */
export function PartnerLogosStrip({ theme }: PartnerLogosStripProps) {
  const isDark = theme === 'dark'
  const logoFilterClass = isDark
    ? 'grayscale brightness-90 opacity-50 hover:grayscale-0 hover:brightness-100 hover:opacity-100'
    : 'grayscale contrast-75 brightness-110 opacity-50 hover:grayscale-0 hover:contrast-100 hover:brightness-100 hover:opacity-100'

  return (
    <section
      aria-label="Clients and partner institutions"
      className="relative z-10 bg-transparent py-10 sm:py-12"
    >
      <div className="shell space-y-6 sm:space-y-8">
        <p
          className={`text-center font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
            isDark ? 'text-zinc-400' : 'text-zinc-500'
          }`}
        >
          Trusted &amp; Collaborated With
        </p>

        <div className="space-y-8">
          {GROUP_CONFIG.map(({ shape, containerClass, slotClass }) => {
            const items = PARTNER_LOGOS.filter((partner) => partner.shape === shape)
            return (
              <div key={shape} className={containerClass}>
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
                        className={`h-full w-full cursor-pointer object-contain transition-all duration-300 ease-out hover:scale-[1.03] ${logoFilterClass}`}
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
