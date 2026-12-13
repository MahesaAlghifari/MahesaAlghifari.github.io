import { Link } from 'react-router'
import { usePageMeta } from '@/hooks/usePageMeta'
import { ArrowIcon } from '@/components/ui/ArrowIcon'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'

export default function NotFoundPage() {
  usePageMeta('Page Not Found | Mahesa Alghifari')
  const [theme] = useUnifiedThemeMode()
  const isDark = theme === 'dark'

  return (
    <section
      className={`relative flex min-h-[75svh] items-center pt-32 pb-24 transition-colors lg:pt-40 ${
        isDark ? 'bg-[#07090E] text-white' : 'bg-[#F4F8FD] text-[#0B0D12]'
      }`}
    >
      <div className="shell space-y-6">
        <span
          className={`inline-flex items-center rounded-full border px-3.5 py-1 font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
            isDark
              ? 'border-[#3B82F6]/30 bg-white/[0.05] text-[#93C5FD]'
              : 'border-[#245bdb]/25 bg-white/80 text-[#245bdb]'
          }`}
        >
          404 · Not Found
        </span>
        <h1 className="font-display text-[clamp(40px,6vw,68px)] leading-[1.02] tracking-[-0.035em]">
          <span className="font-light">That page </span>
          <span className="font-extrabold">isn&rsquo;t here.</span>
        </h1>
        <p className={`max-w-md font-sans text-sm font-light sm:text-base ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
          The route you requested could not be found. Return to the main portfolio to browse selected projects.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className={`inline-flex min-h-11 items-center gap-2.5 rounded-full px-6 py-3 font-sans text-xs font-semibold text-white transition-colors ${
              isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
            }`}
          >
            <span>Back to Work</span>
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  )
}
