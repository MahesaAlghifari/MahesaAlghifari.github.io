import type { ReactNode } from 'react'

export function CaseStudySectionHeader({
  eyebrow,
  title,
  description,
  noticeText,
  rightSlot,
  titleId,
  dark = false,
}: {
  eyebrow: string
  title: string
  description?: string
  noticeText?: string
  rightSlot?: ReactNode
  titleId?: string
  dark?: boolean
}) {
  return (
    <div
      className={`flex flex-col gap-4 border-b pb-6 text-left lg:flex-row lg:items-end lg:justify-between ${
        dark ? 'border-white/12' : 'border-zinc-200/80'
      }`}
    >
      <div className="max-w-xl space-y-2.5 text-left">
        <p
          className={`inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.2em] uppercase tabular-nums ${
            dark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${dark ? 'bg-[#93C5FD]' : 'bg-[#245bdb]'}`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </p>
        <h2
          id={titleId}
          className={`font-display text-2xl leading-[1.16] font-bold tracking-[-0.025em] sm:text-[32px] ${
            dark ? 'text-white' : 'text-[#0B0D12]'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p className={`font-sans text-base leading-[1.7] font-light ${dark ? 'text-zinc-300' : 'text-zinc-600'}`}>
            {description}
          </p>
        )}
        {noticeText && (
          <div
            className={`rounded-2xl border p-5 font-sans text-sm leading-relaxed font-normal ${
              dark
                ? 'border-[#3B82F6]/25 bg-[#0E131D] text-zinc-200'
                : 'border-[#245bdb]/15 bg-[#EEF4FA] text-[#0B0D12]'
            }`}
          >
            {noticeText}
          </div>
        )}
      </div>

      {rightSlot && <div className="min-w-0 max-w-full text-left lg:shrink-0 lg:text-right">{rightSlot}</div>}
    </div>
  )
}
