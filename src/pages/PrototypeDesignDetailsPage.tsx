import { useSearchParams } from 'react-router'
import { PageBackdrop } from '@/components/prototypes/PageBackdrop'
import { getPrototypeThemeTokens } from '@/components/prototypes/design-details/ArchetypeShared'
import { DesignFeedDetailPrototype } from '@/components/prototypes/design-details/DesignFeedDetailPrototype'
import { EventDetailPrototype } from '@/components/prototypes/design-details/EventDetailPrototype'
import { IdentityDetailPrototype } from '@/components/prototypes/design-details/IdentityDetailPrototype'
import { MarketingDetailPrototype } from '@/components/prototypes/design-details/MarketingDetailPrototype'
import { UiUxDetailPrototype } from '@/components/prototypes/design-details/UiUxDetailPrototype'
import {
  DESIGN_ARCHETYPES,
  parseDesignArchetype,
  type DesignArchetypeKey,
} from '@/components/prototypes/design-details/designDetailData'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'

export default function PrototypeDesignDetailsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [theme] = useUnifiedThemeMode()
  const isDark = theme === 'dark'
  const tokens = getPrototypeThemeTokens(isDark)

  const activeType = parseDesignArchetype(searchParams.get('type'))
  const activeMeta = DESIGN_ARCHETYPES.find((item) => item.key === activeType) ?? DESIGN_ARCHETYPES[0]

  usePageMeta(
    `Prototype: Design Detail Layouts (${activeMeta.tabLabel}) | Mahesa Alghifari`,
    'Interactive UX review playground showcasing 5 tailored layout archetypes for Design case studies.',
  )

  const handleSelectArchetype = (key: DesignArchetypeKey) => {
    setSearchParams({ type: key }, { replace: true })
  }

  return (
    <div
      className={`relative min-h-screen overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#08090C] text-[#F2F2F2]' : 'bg-[#F4F8FD] text-[#0B0D12]'
      }`}
    >
      <PageBackdrop theme={theme} />

      <main className="relative z-10 shell pt-28 pb-20 sm:pt-32 sm:pb-28">
        {/* Top Playground Control Header */}
        <header className={`space-y-6 border-b pb-8 sm:pb-10 ${tokens.dividerBorder}`}>
          <div className="space-y-3">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${
                isDark
                  ? 'border-[#3B82F6]/35 bg-[#3B82F6]/10 text-[#93C5FD]'
                  : 'border-[#245bdb]/25 bg-[#245bdb]/[0.06] text-[#245bdb]'
              }`}
            >
              Prototype Playground · Design Sub-Types
            </span>

            <h1
              className={`font-display text-[clamp(28px,4.5vw,52px)] leading-[1.06] tracking-[-0.03em] ${
                isDark ? 'text-white' : 'text-[#0B0D12]'
              }`}
            >
              <span className="font-light">5 Design Detail </span>
              <span className="font-extrabold">Layout Archetypes</span>
            </h1>

            <p className={`max-w-3xl font-sans text-sm leading-relaxed font-light sm:text-base ${tokens.bodyText}`}>
              Isolated review space comparing how each Design sub-discipline can present tailored evidence on{' '}
              <code>/work/:slug</code> without bloating public production routes yet.
            </p>
          </div>

          {/* 5-Tab Archetype Switcher */}
          <nav aria-label="Design archetype switcher" className="flex flex-wrap gap-2">
            {DESIGN_ARCHETYPES.map((item) => {
              const isActive = item.key === activeType
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSelectArchetype(item.key)}
                  className={`cursor-pointer rounded-full border px-4 py-2 font-sans text-xs font-medium transition-all sm:text-sm ${
                    isActive
                      ? isDark
                        ? 'border-[#3B82F6] bg-[#3B82F6] text-white shadow-[0_4px_14px_rgba(59,130,246,0.3)]'
                        : 'border-[#245bdb] bg-[#245bdb] text-white shadow-[0_4px_14px_rgba(36,91,219,0.24)]'
                      : isDark
                        ? 'border-white/12 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white'
                        : 'border-zinc-200 bg-white/80 text-zinc-700 hover:border-zinc-300 hover:text-[#0B0D12]'
                  }`}
                >
                  <span className="opacity-70">{item.code} · </span>
                  <span>{item.tabLabel}</span>
                </button>
              )
            })}
          </nav>

          {/* Layout Structure & Admin Field Spec Strip */}
          <div className={`grid grid-cols-1 gap-5 p-5 lg:grid-cols-12 ${tokens.panelClass}`}>
            <div className="space-y-1.5 lg:col-span-5">
              <p className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${tokens.accentText}`}>
                Struktur & Alasan Layout · {activeMeta.code} {activeMeta.tabLabel}
              </p>
              <h2 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                {activeMeta.headline}
              </h2>
              <p className={`font-sans text-xs leading-relaxed font-light sm:text-sm ${tokens.bodyText}`}>
                {activeMeta.rationale}
              </p>
            </div>

            <div className="space-y-2 lg:col-span-4">
              <p className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${tokens.mutedText}`}>
                Recommended Section Flow
              </p>
              <div className="flex flex-wrap gap-1.5">
                {activeMeta.sections.map((section, idx) => (
                  <span
                    key={section}
                    className={`rounded-md border px-2.5 py-1 font-sans text-[11px] font-medium ${tokens.dividerBorder} ${tokens.bodyText}`}
                  >
                    {idx + 1}. {section}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2 lg:col-span-3">
              <p className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${tokens.mutedText}`}>
                Proposed Admin Fields
              </p>
              <div className="flex flex-wrap gap-1.5">
                {activeMeta.adminFields.map((field) => (
                  <code
                    key={field}
                    className={`rounded px-2 py-0.5 font-sans text-[11px] font-medium ${
                      isDark ? 'bg-[#3B82F6]/15 text-[#93C5FD]' : 'bg-[#245bdb]/[0.08] text-[#245bdb]'
                    }`}
                  >
                    {field}
                  </code>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Active Prototype Canvas */}
        <div className="pt-8 sm:pt-12">
          {activeType === 'uiux' && <UiUxDetailPrototype tokens={tokens} />}
          {activeType === 'feed' && <DesignFeedDetailPrototype tokens={tokens} />}
          {activeType === 'identity' && <IdentityDetailPrototype tokens={tokens} />}
          {activeType === 'marketing' && <MarketingDetailPrototype tokens={tokens} />}
          {activeType === 'event' && <EventDetailPrototype tokens={tokens} />}
        </div>
      </main>
    </div>
  )
}
