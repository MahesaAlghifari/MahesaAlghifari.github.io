import { useState } from 'react'
import { ArchetypeHero, MetricStrip, SectionHeading, type PrototypeThemeTokens } from './ArchetypeShared'

type TouchpointKey = 'stage' | 'totem' | 'booth' | 'pass'

interface TouchpointSpec {
  key: TouchpointKey
  code: string
  label: string
  dimensions: string
  material: string
  purpose: string
  note: string
}

const TOUCHPOINTS: TouchpointSpec[] = [
  {
    key: 'stage',
    code: '01',
    label: 'Main Stage LED 12x4m',
    dimensions: '1200 x 400 cm · 3840 x 1280 px',
    material: 'P2.6 Indoor LED Wall',
    purpose: 'Opening keynote backdrop & panelist lower-thirds',
    note: 'Kept speaker name zones in outer 20% bands so standing presenters never block key event typography.',
  },
  {
    key: 'totem',
    code: '02',
    label: 'Wayfinding Totem',
    dimensions: '80 x 220 cm (Double-Sided)',
    material: 'Matte PVC Foamboard on Steel Frame',
    purpose: 'Hall directional arrows & zone color coding',
    note: 'Large directional numerals visible across crowded expo aisles at 1.6m average eye height.',
  },
  {
    key: 'booth',
    code: '03',
    label: 'Exhibitor Booth Backdrop',
    dimensions: '300 x 250 cm Modular Wall',
    material: 'Tension Fabric SEG Print',
    purpose: 'Consistent ministry & partner branding across 40+ booths',
    note: 'Standardized header band lets 40+ employers swap logos quickly while preserving unified hall rhythm.',
  },
  {
    key: 'pass',
    code: '04',
    label: 'Lanyard & VIP Pass',
    dimensions: '90 x 130 mm Badge + 20mm Ribbon',
    material: '350gsm Matte Laminate + Satin Sublimation',
    purpose: 'Fast color-coded zone access for VIP, Exhibitor & Media',
    note: 'High-contrast role pill at top of badge speeds security verification at hall checkpoints.',
  },
]

const PRODUCTION_SPECS = [
  {
    category: 'Large-Format Stage & Vinyl',
    dimensions: '12m LED + 3x2.5m Booths',
    profile: 'CMYK / sRGB Split · 150 DPI at 1:1 Scale',
    rule: '50mm outer hem & truss wrap safe zone on all tension fabric prints.',
  },
  {
    category: 'Wayfinding & Acrylic Signage',
    dimensions: '80x220cm Totems · A3 Hall Maps',
    profile: 'Vector PDF/X-1a · Outlined Fonts',
    rule: 'Matte anti-glare lamination to avoid ceiling spotlight reflections.',
  },
  {
    category: 'Badges, Booklets & Flyers',
    dimensions: '90x130mm Pass · A5 Pocket Guide',
    profile: 'CMYK · 300 DPI · 3mm Bleed',
    rule: 'Unique variable QR codes tested across Android & iOS cameras pre-press.',
  },
  {
    category: 'Digital Ticketing & Screens',
    dimensions: '16:9 Stage Loops · 9:16 Wayfinding',
    profile: 'sRGB · 60fps MP4 / PNG Sequences',
    rule: 'Subtle ambient motion loops designed not to distract live panel speakers.',
  },
]

interface EventDetailPrototypeProps {
  tokens: PrototypeThemeTokens
}

export function EventDetailPrototype({ tokens }: EventDetailPrototypeProps) {
  const { isDark, accentText, mutedText, bodyText, dividerBorder, panelClass, subPanelClass } = tokens
  const [activeTouchpoint, setActiveTouchpoint] = useState<TouchpointKey>('stage')

  const currentTouchpoint = TOUCHPOINTS.find((item) => item.key === activeTouchpoint) ?? TOUCHPOINTS[0]

  return (
    <div className="space-y-12 sm:space-y-16">
      <ArchetypeHero
        tokens={tokens}
        eyebrow="Archetype 05 · Event Branding"
        titleLight="National Career Expo"
        titleBold="2026 Spatial System"
        summary="An end-to-end event visual identity bridging digital registration screens with large-scale convention architecture, modular exhibitor booths, and print production specs."
        meta={[
          { label: 'Event Scale', value: '5,000+ Attendees' },
          { label: 'Venue', value: 'Jakarta Convention Hall' },
          { label: 'Role', value: 'Lead Visual & Spatial Designer' },
          { label: 'Print Kit', value: '12 Production Spec Templates' },
        ]}
      />

      {/* 01 / Master Key Visual 16:9 */}
      <section className="space-y-6">
        <SectionHeading
          tokens={tokens}
          index="01 / Master Key Visual"
          titleLight="16:9 Main"
          titleBold="Theme Direction"
          rightNote="Widescreen Stage Aspect"
        />

        <div className={`overflow-hidden p-4 sm:p-6 ${panelClass}`}>
          <div className="relative flex aspect-[16/9] flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#070B14] via-[#13295C] to-[#245bdb] p-5 text-white sm:p-10">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
              viewBox="0 0 800 450"
              fill="none"
              aria-hidden="true"
            >
              <line x1="0" y1="90" x2="800" y2="90" stroke="white" strokeWidth="1" />
              <line x1="0" y1="360" x2="800" y2="360" stroke="white" strokeWidth="1" />
              <line x1="200" y1="0" x2="200" y2="450" stroke="white" strokeWidth="1" />
              <line x1="600" y1="0" x2="600" y2="450" stroke="white" strokeWidth="1" />
              <circle cx="640" cy="225" r="140" stroke="#93C5FD" strokeWidth="1.5" />
            </svg>

            <div className="relative flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-sans text-[10px] font-medium tracking-[0.2em] uppercase sm:text-[11px]">
                Kemnaker RI · Annual Summit
              </span>
              <span className="font-sans text-[11px] text-white/80">14 - 16 Oct 2026 · Hall A & B</span>
            </div>

            <div className="relative max-w-2xl space-y-2 sm:space-y-3">
              <p className="font-display text-2xl leading-[1.06] tracking-tight sm:text-4xl lg:text-5xl">
                <span className="font-light">National </span>
                <span className="font-extrabold">Apprenticeship & Career Expo</span>
              </p>
              <p className="font-sans text-xs font-light text-white/80 sm:text-sm">
                Connecting young Indonesian talent, polytechnics, and 40+ national industry partners under one roof.
              </p>
            </div>

            <div className="relative flex items-center justify-between border-t border-white/15 pt-3 font-sans text-[10px] text-white/75 sm:text-xs">
              <span>Main Stage Master Key Visual (16:9)</span>
              <span>3840 x 2160 px</span>
            </div>
          </div>

          <p className={`mt-4 font-sans text-sm leading-relaxed font-light ${bodyText}`}>
            Architectural blueprint hairlines give the master key visual instant scale adaptability, cropping cleanly
            from 12-meter horizontal stage walls down to vertical standing banners.
          </p>
        </div>
      </section>

      {/* 02 / Touchpoint Matrix Inspector */}
      <section className="space-y-6">
        <SectionHeading
          tokens={tokens}
          index="02 / Spatial Matrix"
          titleLight="Physical & Digital"
          titleBold="Touchpoint Inspector"
          rightNote="Click Item to Inspect"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className={`divide-y border-y lg:col-span-5 ${dividerBorder}`}>
            {TOUCHPOINTS.map((item) => {
              const active = activeTouchpoint === item.key
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTouchpoint(item.key)}
                  className={`flex w-full cursor-pointer items-start justify-between gap-3 p-4 text-left transition-colors ${
                    active
                      ? isDark
                        ? 'bg-[#3B82F6]/12'
                        : 'bg-[#245bdb]/[0.06]'
                      : isDark
                        ? 'hover:bg-white/[0.02]'
                        : 'hover:bg-zinc-50'
                  }`}
                >
                  <div>
                    <span className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${accentText}`}>
                      {item.code}
                    </span>
                    <p className={`mt-1 font-display text-base font-bold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                      {item.label}
                    </p>
                    <p className={`font-sans text-xs ${mutedText}`}>{item.dimensions}</p>
                  </div>
                  <span className={`mt-1 font-sans text-xs font-medium ${active ? accentText : mutedText}`}>
                    {active ? 'Active' : 'Inspect'}
                  </span>
                </button>
              )
            })}
          </div>

          <div className={`space-y-4 p-5 sm:p-7 lg:col-span-7 ${panelClass}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${accentText}`}>
                Touchpoint {currentTouchpoint.code}
              </span>
              <span className={`rounded-full border px-3 py-1 font-sans text-[11px] font-medium ${dividerBorder} ${mutedText}`}>
                {currentTouchpoint.material}
              </span>
            </div>

            <h4 className={`font-display text-2xl font-bold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
              {currentTouchpoint.label}
            </h4>

            <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2`}>
              <div className={`p-3.5 ${subPanelClass}`}>
                <p className={`font-sans text-[10px] font-medium tracking-[0.16em] uppercase ${mutedText}`}>
                  Target Dimensions
                </p>
                <p className={`mt-1 font-display text-sm font-bold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  {currentTouchpoint.dimensions}
                </p>
              </div>
              <div className={`p-3.5 ${subPanelClass}`}>
                <p className={`font-sans text-[10px] font-medium tracking-[0.16em] uppercase ${mutedText}`}>
                  Primary Purpose
                </p>
                <p className={`mt-1 font-sans text-xs font-medium ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  {currentTouchpoint.purpose}
                </p>
              </div>
            </div>

            <p className={`font-sans text-sm leading-relaxed font-light ${bodyText}`}>{currentTouchpoint.note}</p>
          </div>
        </div>
      </section>

      {/* 03 / Print & Production Checklist */}
      <section className="space-y-6">
        <SectionHeading
          tokens={tokens}
          index="03 / Production Specs"
          titleLight="Pre-Press &"
          titleBold="Fabrication Checklist"
          rightNote="Vendor Handover Standards"
        />

        <div className={`divide-y border-y ${dividerBorder}`}>
          {PRODUCTION_SPECS.map((spec) => (
            <div key={spec.category} className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:items-center sm:gap-4">
              <div className="sm:col-span-4">
                <p className={`font-display text-sm font-bold sm:text-base ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  {spec.category}
                </p>
                <p className={`font-sans text-xs ${accentText}`}>{spec.dimensions}</p>
              </div>
              <div className="sm:col-span-3">
                <p className={`font-sans text-xs font-medium ${isDark ? 'text-zinc-200' : 'text-zinc-800'}`}>
                  {spec.profile}
                </p>
              </div>
              <div className="sm:col-span-5">
                <p className={`font-sans text-xs leading-relaxed font-light ${bodyText}`}>{spec.rule}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <MetricStrip
        tokens={tokens}
        metrics={[
          { label: 'Expo Touchpoints', value: '12+ Formats', note: 'Stage LEDs, booths, totems, passes & apps' },
          { label: 'Vendor Pre-Press', value: 'Zero Reprints', note: 'CMYK bleeds & truss margins verified upfront' },
          { label: 'Exhibitor Consistency', value: '40+ Partners', note: 'Unified modular booth header grid' },
        ]}
      />
    </div>
  )
}
