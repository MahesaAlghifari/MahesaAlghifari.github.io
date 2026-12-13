import { useState } from 'react'
import type { PrototypeVariant, UnifiedThemeMode } from '@/utils/prototypeVariant'
import { IconMoon, IconSun } from './PortfolioIcons'

interface PrototypeSwitcherBarProps {
  activeVariant: PrototypeVariant
  onSelect: (variant: PrototypeVariant) => void
  unifiedTheme?: UnifiedThemeMode
  onToggleUnifiedTheme?: () => void
}

const OPTIONS: Array<{ id: PrototypeVariant; label: string }> = [
  { id: '1', label: '01 · Swiss Flow' },
  { id: '2', label: '02 · Swiss Index' },
  { id: '3', label: '03 · Darkroom' },
  { id: '4', label: '04 · Flow v2' },
  { id: '5', label: '05 · Darkroom v2' },
  { id: '6', label: '06 · Unified' },
]

export function PrototypeSwitcherBar({
  activeVariant,
  onSelect,
  unifiedTheme = 'dark',
  onToggleUnifiedTheme,
}: PrototypeSwitcherBarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const isDark =
    activeVariant === '3' ||
    activeVariant === '5' ||
    (activeVariant === '6' && unifiedTheme === 'dark')

  const surfaceClass = isDark
    ? 'border-white/15 bg-[#12141A]/88 text-zinc-100 shadow-[0_14px_40px_rgba(0,0,0,0.65)]'
    : 'border-zinc-200/90 bg-white/90 text-zinc-900 shadow-[0_12px_36px_rgba(11,13,18,0.14)]'

  if (collapsed) {
    return (
      <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 sm:bottom-5">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Expand prototype switcher"
          className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 font-sans text-xs font-semibold backdrop-blur-md transition-transform hover:-translate-y-0.5 ${surfaceClass}`}
        >
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${isDark ? 'bg-[#3B82F6]' : 'bg-[#245bdb]'}`}
          />
          <span>Prototype {OPTIONS.find((item) => item.id === activeVariant)?.label ?? '06'}</span>
          <span aria-hidden="true" className="text-[10px] opacity-65">
            +
          </span>
        </button>
      </div>
    )
  }

  return (
    <aside
      aria-label="Prototype layout switcher"
      className="fixed bottom-4 left-1/2 z-40 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 sm:bottom-5"
    >
      <div
        className={`flex flex-wrap items-center justify-center gap-1 rounded-2xl border p-1.5 backdrop-blur-md lg:flex-nowrap lg:rounded-full ${surfaceClass}`}
      >
        {OPTIONS.map((option) => {
          const active = activeVariant === option.id
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelect(option.id)}
              aria-pressed={active}
              className={`min-h-8 rounded-full px-2.5 py-1 font-sans text-[11px] font-semibold whitespace-nowrap transition-colors sm:min-h-9 sm:px-3 sm:text-xs ${
                active
                  ? isDark
                    ? 'bg-[#3B82F6] text-white'
                    : 'bg-[#0B0D12] text-white'
                  : isDark
                    ? 'text-zinc-400 hover:bg-white/10 hover:text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
              }`}
            >
              {option.label}
            </button>
          )
        })}

        {activeVariant === '6' && onToggleUnifiedTheme && (
          <button
            type="button"
            onClick={onToggleUnifiedTheme}
            aria-label={unifiedTheme === 'dark' ? 'Switch 06 to Light mode' : 'Switch 06 to Dark mode'}
            className={`inline-flex min-h-8 items-center gap-1.5 rounded-full border px-2.5 py-1 font-sans text-[11px] font-medium whitespace-nowrap transition-colors sm:min-h-9 sm:px-3 ${
              isDark
                ? 'border-white/15 bg-white/[0.06] text-[#93C5FD] hover:text-white'
                : 'border-zinc-300 bg-zinc-50 text-[#0B0D12] hover:border-[#0B0D12]'
            }`}
          >
            {unifiedTheme === 'dark' ? (
              <IconSun className="h-3.5 w-3.5" />
            ) : (
              <IconMoon className="h-3.5 w-3.5" />
            )}
            <span>{unifiedTheme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setCollapsed(true)}
          aria-label="Minimize prototype switcher"
          title="Minimize switcher"
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
            isDark ? 'text-zinc-400 hover:bg-white/10 hover:text-white' : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
          }`}
        >
          –
        </button>
      </div>
    </aside>
  )
}
