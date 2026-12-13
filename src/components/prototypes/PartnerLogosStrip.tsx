import { PARTNER_LOGOS } from '@/data/portfolioExtended'
import { resolveMediaUrl } from '@/utils/mediaUrl'

interface PartnerLogosStripProps {
  theme: 'light' | 'dark'
}

export function PartnerLogosStrip({ theme }: PartnerLogosStripProps) {
  const isDark = theme === 'dark'

  return (
    <section
      aria-label="Clients and partner institutions"
      className="relative z-10 bg-transparent py-10 sm:py-14"
    >
      <div className="shell space-y-6">
        <p
          className={`text-center font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
            isDark ? 'text-zinc-400' : 'text-zinc-500'
          }`}
        >
          Trusted &amp; Collaborated With
        </p>

        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="partner-marquee-track flex w-max items-center gap-4 py-1 hover:[animation-play-state:paused] sm:gap-5">
            {[0, 1].map((pass) =>
              PARTNER_LOGOS.map((partner) => (
                <div
                  key={`${partner.id}-${pass}`}
                  aria-hidden={pass === 1 ? 'true' : undefined}
                  className={`inline-flex h-16 shrink-0 items-center justify-center rounded-2xl border px-5 py-3 transition-transform duration-200 hover:-translate-y-0.5 sm:h-18 ${
                    isDark
                      ? 'border-white/15 bg-white/92 shadow-sm'
                      : 'border-zinc-200/70 bg-white/80 shadow-2xs'
                  }`}
                >
                  <img
                    src={resolveMediaUrl(partner.imageUrl)}
                    alt={pass === 0 ? partner.name : ''}
                    title={partner.name}
                    loading="lazy"
                    decoding="async"
                    className="h-9 w-auto max-w-[140px] object-contain sm:h-10"
                  />
                </div>
              )),
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
