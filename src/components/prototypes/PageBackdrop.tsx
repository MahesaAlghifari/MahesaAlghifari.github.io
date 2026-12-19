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
          isDark ? 'bg-[#3B82F6]/[0.10]' : 'bg-[#245bdb]/[0.07]'
        }`}
      />
      <div
        style={{ animationDuration: '16s' }}
        className={`animate-ambient-drift absolute top-[22%] -left-32 h-[520px] w-[520px] rounded-full blur-[130px] ${
          isDark ? 'bg-[#1D4ED8]/[0.08]' : 'bg-[#93C5FD]/[0.16]'
        }`}
      />
      <div
        style={{ animationDuration: '20s', animationDirection: 'alternate-reverse' }}
        className={`animate-ambient-drift absolute top-[48%] -right-32 h-[560px] w-[560px] rounded-full blur-[140px] ${
          isDark ? 'bg-[#3B82F6]/[0.08]' : 'bg-[#245bdb]/[0.06]'
        }`}
      />
      <div
        style={{ animationDuration: '24s' }}
        className={`animate-ambient-drift absolute top-[74%] left-1/4 h-[520px] w-[520px] rounded-full blur-[130px] ${
          isDark ? 'bg-[#1E40AF]/[0.09]' : 'bg-[#93C5FD]/[0.14]'
        }`}
      />
      <div
        className={`absolute -bottom-32 right-1/4 h-[480px] w-[480px] rounded-full blur-[120px] ${
          isDark ? 'bg-[#3B82F6]/[0.08]' : 'bg-[#245bdb]/[0.06]'
        }`}
      />
    </div>
  )
}
