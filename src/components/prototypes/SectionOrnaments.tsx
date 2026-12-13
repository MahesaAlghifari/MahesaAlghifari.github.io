export type OrnamentVariant = 'work' | 'highlights'

interface SectionOrnamentsProps {
  variant: OrnamentVariant
  theme: 'light' | 'dark'
}

export function SectionOrnaments({ variant, theme }: SectionOrnamentsProps) {
  const strokeClass = theme === 'dark' ? 'text-[#93C5FD]/[0.10]' : 'text-[#245bdb]/[0.10]'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none"
    >
      {variant === 'work' && (
        <svg
          viewBox="0 0 1200 800"
          className={`h-full w-full ${strokeClass}`}
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect x="70" y="60" width="1060" height="680" stroke="currentColor" strokeWidth="0.9" />
          <line x1="726" y1="60" x2="726" y2="740" stroke="currentColor" strokeWidth="0.8" strokeDasharray="6 8" />
          <line x1="70" y1="480" x2="1130" y2="480" stroke="currentColor" strokeWidth="0.8" strokeDasharray="6 8" />
          <path
            d="M40 90 V40 H90 M1160 90 V40 H1110 M40 710 V760 H90 M1160 710 V760 H1110"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      )}

      {variant === 'highlights' && (
        <svg
          viewBox="0 0 1200 600"
          className={`h-full w-full ${strokeClass}`}
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path d="M120 110 H70 V490 H120" stroke="currentColor" strokeWidth="1.4" />
          <path d="M1080 110 H1130 V490 H1080" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )}
    </div>
  )
}
