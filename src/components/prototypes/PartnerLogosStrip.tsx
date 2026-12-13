import { PARTNER_LOGOS, type PartnerLogoItem } from '@/data/portfolioExtended'
import { resolveMediaUrl } from '@/utils/mediaUrl'

interface PartnerLogosStripProps {
  theme: 'light' | 'dark'
}

const SLOT_CLASS_BY_SHAPE: Record<PartnerLogoItem['shape'], string> = {
  square: 'flex h-11 w-16 items-center justify-center sm:h-12 sm:w-20 lg:h-13 lg:w-20',
  wide: 'flex h-7 w-28 items-center justify-center sm:h-8 sm:w-32 lg:h-9 lg:w-36',
}

/** Arranges 8 square + 6 wide logos into 2 symmetric rows (2 square - 3 wide - 2 square). */
function buildLogoRows(logos: PartnerLogoItem[]): PartnerLogoItem[][] {
  const squareItems = logos.filter((logo) => logo.shape === 'square')
  const wideItems = logos.filter((logo) => logo.shape === 'wide')

  const row1 = [...squareItems.slice(0, 2), ...wideItems.slice(0, 3), ...squareItems.slice(2, 4)]
  const row2 = [...squareItems.slice(4, 6), ...wideItems.slice(3, 6), ...squareItems.slice(6, 8)]
  const overflow = [...squareItems.slice(8), ...wideItems.slice(6)]

  return [row1, row2, overflow].filter((row) => row.length > 0)
}

/** Renders partner logos statically on a transparent backdrop with grayscale-to-color hover. */
export function PartnerLogosStrip({ theme }: PartnerLogosStripProps) {
  const isDark = theme === 'dark'
  const rows = buildLogoRows(PARTNER_LOGOS)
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

        <div className="mx-auto max-w-6xl space-y-6 sm:space-y-8">
          {rows.map((row, rowIndex) => (
            <div
              key={`partner-row-${rowIndex + 1}`}
              className="flex flex-wrap items-center justify-center gap-x-5 gap-y-5 lg:flex-nowrap lg:justify-center lg:gap-7 xl:gap-9"
            >
              {row.map((partner) => {
                const src = isDark && partner.darkImageUrl ? partner.darkImageUrl : partner.imageUrl
                return (
                  <div key={partner.id} className={SLOT_CLASS_BY_SHAPE[partner.shape]}>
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
          ))}
        </div>
      </div>
    </section>
  )
}
