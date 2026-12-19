interface PageBackdropProps {
  theme: 'light' | 'dark'
}

export function PageBackdrop({ theme }: PageBackdropProps) {
  const isDark = theme === 'dark'

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden select-none ${
        isDark
          ? 'bg-gradient-to-b from-[#07090E] via-[#0A0F1A] to-[#07090E]'
          : 'bg-gradient-to-b from-[#EAF2FA] via-[#F4F8FD] to-[#EEF4FB]'
      }`}
    >
      {/* Continuous ambient radial glows distributed naturally across page height */}
      <div
        className={`absolute -top-32 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full blur-[120px] ${
          isDark ? 'bg-[#3B82F6]/[0.14]' : 'bg-[#245bdb]/[0.10]'
        }`}
      />
      <div
        style={{ animationDuration: '10s' }}
        className={`animate-ambient-drift absolute top-[20%] -left-32 h-[540px] w-[540px] rounded-full blur-[125px] ${
          isDark ? 'bg-[#2563EB]/[0.13]' : 'bg-[#60A5FA]/[0.22]'
        }`}
      />
      <div
        style={{ animationDuration: '12.5s' }}
        className={`animate-ambient-drift-reverse absolute top-[46%] -right-32 h-[580px] w-[580px] rounded-full blur-[135px] ${
          isDark ? 'bg-[#3B82F6]/[0.12]' : 'bg-[#245bdb]/[0.10]'
        }`}
      />
      <div
        style={{ animationDuration: '11.5s' }}
        className={`animate-ambient-drift absolute top-[72%] left-1/4 h-[520px] w-[520px] rounded-full blur-[125px] ${
          isDark ? 'bg-[#1D4ED8]/[0.13]' : 'bg-[#93C5FD]/[0.20]'
        }`}
      />
      <div
        style={{ animationDuration: '13s' }}
        className={`animate-ambient-drift-reverse absolute -bottom-32 right-1/4 h-[500px] w-[500px] rounded-full blur-[120px] ${
          isDark ? 'bg-[#3B82F6]/[0.11]' : 'bg-[#245bdb]/[0.09]'
        }`}
      />
    </div>
  )
}
