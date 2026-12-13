import { Link } from 'react-router'
import { usePageMeta } from '@/hooks/usePageMeta'
import { ArrowIcon } from '@/components/ui/ArrowIcon'

export default function NotFoundPage() {
  usePageMeta('Page Not Found | Mahesa Alghifari')

  return (
    <section className="relative flex min-h-[75svh] items-center bg-[#F4F8FD] pt-32 pb-24 text-[#0B0D12] lg:pt-40">
      <div className="shell space-y-6">
        <span className="inline-flex items-center rounded-full border border-[#245bdb]/25 bg-white/80 px-3.5 py-1 font-sans text-[11px] font-medium tracking-[0.2em] text-[#245bdb] uppercase">
          404 · Not Found
        </span>
        <h1 className="font-display text-[clamp(40px,6vw,68px)] leading-[1.02] tracking-[-0.035em]">
          <span className="font-light">That page </span>
          <span className="font-extrabold">isn&rsquo;t here.</span>
        </h1>
        <p className="max-w-md font-sans text-sm font-light text-zinc-600 sm:text-base">
          The route you requested could not be found. Return to the main portfolio to browse selected projects.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-[#0B0D12] px-6 py-3 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#245bdb]"
          >
            <span>Back to Work</span>
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  )
}
