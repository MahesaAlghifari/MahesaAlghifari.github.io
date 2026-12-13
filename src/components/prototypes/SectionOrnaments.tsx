export type OrnamentVariant =
  | 'about'
  | 'disciplines'
  | 'stack'
  | 'work'
  | 'experience'
  | 'highlights'

interface SectionOrnamentsProps {
  variant: OrnamentVariant
  theme: 'light' | 'dark'
}

export function SectionOrnaments({ variant, theme }: SectionOrnamentsProps) {
  const isDark = theme === 'dark'
  const strokeClass = isDark ? 'text-[#93C5FD]/[0.11]' : 'text-[#245bdb]/[0.12]'
  const glowPrimary = isDark ? 'bg-[#3B82F6]/[0.11]' : 'bg-[#245bdb]/[0.08]'
  const glowSecondary = isDark ? 'bg-[#1D4ED8]/[0.08]' : 'bg-[#93C5FD]/[0.18]'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Atmospheric soft corner/edge glow */}
      <div
        className={`absolute -top-28 -left-24 h-80 w-80 rounded-full blur-3xl ${glowPrimary}`}
      />
      <div
        className={`absolute -right-24 -bottom-28 h-80 w-80 rounded-full blur-3xl ${glowSecondary}`}
      />

      {variant === 'about' && (
        <svg
          viewBox="0 0 1200 700"
          className={`absolute inset-0 h-full w-full ${strokeClass}`}
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="600" cy="350" r="210" stroke="currentColor" strokeWidth="1" />
          <circle
            cx="600"
            cy="350"
            r="310"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="6 10"
          />
          <circle cx="600" cy="350" r="420" stroke="currentColor" strokeWidth="0.7" />
          <line x1="80" y1="350" x2="1120" y2="350" stroke="currentColor" strokeWidth="0.8" />
          <line x1="600" y1="40" x2="600" y2="660" stroke="currentColor" strokeWidth="0.8" />
        </svg>
      )}

      {variant === 'disciplines' && (
        <svg
          viewBox="0 0 1200 700"
          className={`absolute inset-0 h-full w-full ${strokeClass}`}
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <line x1="-80" y1="620" x2="1280" y2="90" stroke="currentColor" strokeWidth="1" />
          <line x1="-80" y1="90" x2="1280" y2="620" stroke="currentColor" strokeWidth="1" />
          <line x1="220" y1="0" x2="980" y2="700" stroke="currentColor" strokeWidth="0.8" strokeDasharray="5 8" />
          <polygon points="600,110 860,540 340,540" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      )}

      {variant === 'stack' && (
        <svg
          viewBox="0 0 1200 600"
          className={`absolute inset-0 h-full w-full ${strokeClass}`}
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M80 120 H420 L480 180 H820 L880 120 H1120"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M80 480 H320 L380 420 H740 L800 480 H1120"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="420" cy="120" r="4" fill="currentColor" />
          <circle cx="820" cy="180" r="4" fill="currentColor" />
          <circle cx="380" cy="420" r="4" fill="currentColor" />
          <circle cx="800" cy="480" r="4" fill="currentColor" />
          <line x1="600" y1="0" x2="600" y2="600" stroke="currentColor" strokeWidth="0.7" strokeDasharray="4 8" />
        </svg>
      )}

      {variant === 'work' && (
        <svg
          viewBox="0 0 1200 800"
          className={`absolute inset-0 h-full w-full ${strokeClass}`}
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect x="70" y="60" width="1060" height="680" stroke="currentColor" strokeWidth="0.9" />
          <line x1="726" y1="60" x2="726" y2="740" stroke="currentColor" strokeWidth="0.8" strokeDasharray="6 8" />
          <line x1="70" y1="480" x2="1130" y2="480" stroke="currentColor" strokeWidth="0.8" strokeDasharray="6 8" />
          <path d="M40 90 V40 H90 M1160 90 V40 H1110 M40 710 V760 H90 M1160 710 V760 H1110" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )}

      {variant === 'experience' && (
        <svg
          viewBox="0 0 1200 700"
          className={`absolute inset-0 h-full w-full ${strokeClass}`}
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M140 120 H480 V260 H720 V420 H440 V580 H1060"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M1060 120 C840 180, 840 520, 140 580"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeDasharray="5 9"
          />
          <circle cx="480" cy="260" r="5" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="720" cy="420" r="5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )}

      {variant === 'highlights' && (
        <svg
          viewBox="0 0 1200 600"
          className={`absolute inset-0 h-full w-full ${strokeClass}`}
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path d="M120 110 H70 V490 H120" stroke="currentColor" strokeWidth="1.4" />
          <path d="M1080 110 H1130 V490 H1080" stroke="currentColor" strokeWidth="1.4" />
          <line x1="200" y1="540" x2="1000" y2="60" stroke="currentColor" strokeWidth="0.8" />
          <line x1="340" y1="540" x2="1140" y2="60" stroke="currentColor" strokeWidth="0.7" strokeDasharray="4 8" />
        </svg>
      )}
    </div>
  )
}
