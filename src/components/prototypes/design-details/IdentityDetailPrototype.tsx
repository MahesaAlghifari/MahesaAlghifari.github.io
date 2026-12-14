import { useState } from 'react'
import { IconCheck, IconCopy } from '../PortfolioIcons'
import { useCopyFeedback } from '@/hooks/useCopyFeedback'
import { ArchetypeHero, MetricStrip, SectionHeading, type PrototypeThemeTokens } from './ArchetypeShared'

type LogoVariantKey = 'horizontal' | 'stacked' | 'monogram' | 'monochrome'

const LOGO_VARIANTS: Array<{ key: LogoVariantKey; label: string; usage: string }> = [
  { key: 'horizontal', label: 'Primary Horizontal', usage: 'Website headers, packaging sleeves & invoices' },
  { key: 'stacked', label: 'Stacked Lockup', usage: 'Square stickers, tote bags & coffee pouches' },
  { key: 'monogram', label: 'Monogram Mark', usage: 'Social avatars, cup stamps & favicons' },
  { key: 'monochrome', label: 'Monochrome Stamp', usage: 'Kraft paper bags & single-ink thermal receipts' },
]

const BRAND_SWATCHES = [
  { name: 'Roast Espresso', hex: '#1C1613', rgb: '28, 22, 19', role: 'Primary Ground & Ink', lightText: true },
  { name: 'Parchment Cream', hex: '#F6F1E9', rgb: '246, 241, 233', role: 'Packaging Paper Base', lightText: false },
  { name: 'Terracotta Roast', hex: '#C25934', rgb: '194, 89, 52', role: 'Origin Seal Accent', lightText: true },
  { name: 'Cobalt Reserve', hex: '#245BDB', rgb: '36, 91, 219', role: 'Digital Action Accent', lightText: true },
  { name: 'Slate Ash', hex: '#64748B', rgb: '100, 116, 139', role: 'Secondary Metadata', lightText: true },
]

const BRAND_APPLICATIONS = [
  {
    code: '01',
    title: '250g Roast Pouch',
    spec: 'Matte Kraft + Embossed Foil Seal',
    summary: 'Stacked lockup centered above origin tasting notes strip for instant shelf clarity.',
  },
  {
    code: '02',
    title: 'Wholesale Spec Card',
    spec: '85 x 55 mm · Uncoated 350gsm',
    summary: 'Horizontal lockup paired with minimal QR wholesale catalog link and roast profile bars.',
  },
  {
    code: '03',
    title: 'Storefront Blade Sign',
    spec: 'Brushed Steel + Warm Backlit Cutout',
    summary: 'Single-unit monogram mark designed to stay legible from 20 meters down narrow streets.',
  },
  {
    code: '04',
    title: 'Digital Packaging Kit',
    spec: '1:1 Avatar + Order Confirmation Header',
    summary: 'Consistent type scale and terracotta pill tags connecting physical brew bags to web checkout.',
  },
]

interface IdentityDetailPrototypeProps {
  tokens: PrototypeThemeTokens
}

export function IdentityDetailPrototype({ tokens }: IdentityDetailPrototypeProps) {
  const { isDark, accentText, mutedText, bodyText, dividerBorder, panelClass, subPanelClass } = tokens
  const [activeVariant, setActiveVariant] = useState<LogoVariantKey>('horizontal')
  const [showGrid, setShowGrid] = useState(true)
  const [copiedHex, setCopiedHex] = useState<string | null>(null)
  const { copied, copy } = useCopyFeedback(1800)

  const currentVariantMeta = LOGO_VARIANTS.find((item) => item.key === activeVariant) ?? LOGO_VARIANTS[0]

  const handleCopyHex = async (hex: string) => {
    setCopiedHex(hex)
    await copy(hex)
  }

  return (
    <div className="space-y-12 sm:space-y-16">
      <ArchetypeHero
        tokens={tokens}
        eyebrow="Archetype 03 · Identity Design"
        titleLight="Nusantara Roastery"
        titleBold="Brand System"
        summary="A disciplined geometric brand system uniting archipelago heritage warmth with modern specialty retail clarity. Engineered for foil-stamped packaging, signage, and web storefronts."
        meta={[
          { label: 'Client', value: 'Nusantara Roastery' },
          { label: 'Brand Archetype', value: 'Craft Modernist' },
          { label: 'Deliverables', value: 'Logo, Palette, Type, Mockups' },
          { label: 'Master Files', value: 'SVG, EPS, Brand Book PDF' },
        ]}
      />

      {/* 01 / Logo Clearspace & Variants */}
      <section className="space-y-6">
        <SectionHeading
          tokens={tokens}
          index="01 / Mark Architecture"
          titleLight="Logo Clearspace"
          titleBold="& Lockup Variants"
          rightNote="Interactive Blueprint Toggle"
        />

        <div className={`p-5 sm:p-7 ${panelClass}`}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {LOGO_VARIANTS.map((variant) => (
                <button
                  key={variant.key}
                  type="button"
                  onClick={() => setActiveVariant(variant.key)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium transition-colors ${
                    activeVariant === variant.key
                      ? isDark
                        ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                        : 'border-[#245bdb] bg-[#245bdb]/10 text-[#245bdb]'
                      : `${dividerBorder} ${mutedText}`
                  }`}
                >
                  {variant.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowGrid((prev) => !prev)}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium transition-colors ${
                showGrid
                  ? isDark
                    ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-[#93C5FD]'
                    : 'border-[#245bdb] bg-[#245bdb]/10 text-[#245bdb]'
                  : `${dividerBorder} ${mutedText}`
              }`}
            >
              {showGrid ? 'Grid Guides: On' : 'Grid Guides: Off'}
            </button>
          </div>

          <div
            className={`relative flex min-h-[240px] items-center justify-center overflow-hidden rounded-xl border p-8 sm:min-h-[280px] ${
              activeVariant === 'monochrome'
                ? 'border-zinc-300 bg-[#F6F1E9] text-[#1C1613]'
                : isDark
                  ? 'border-white/10 bg-[#080B12] text-white'
                  : 'border-zinc-200 bg-white text-[#1C1613]'
            }`}
          >
            {showGrid && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(36,91,219,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(36,91,219,0.22) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />
            )}

            <div className={`relative px-8 py-6 ${showGrid ? 'border border-dashed border-[#3B82F6]/60' : ''}`}>
              {showGrid && (
                <span className="absolute -top-5 left-0 font-sans text-[10px] font-medium tracking-wider uppercase text-[#3B82F6]">
                  1x Safe Clearspace Zone
                </span>
              )}

              {activeVariant === 'horizontal' && (
                <div className="flex items-center gap-4">
                  <svg className="h-12 w-12 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <rect width="48" height="48" rx="12" fill="#C25934" />
                    <path d="M15 33V15L33 33V15" stroke="#F6F1E9" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div>
                    <p className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">NUSANTARA</p>
                    <p className="font-sans text-[11px] font-medium tracking-[0.26em] uppercase opacity-70">
                      Specialty Coffee Roastery
                    </p>
                  </div>
                </div>
              )}

              {activeVariant === 'stacked' && (
                <div className="flex flex-col items-center gap-3 text-center">
                  <svg className="h-14 w-14" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <rect width="48" height="48" rx="14" fill="#C25934" />
                    <path d="M15 33V15L33 33V15" stroke="#F6F1E9" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div>
                    <p className="font-display text-xl font-extrabold tracking-tight">NUSANTARA</p>
                    <p className="font-sans text-[10px] font-medium tracking-[0.24em] uppercase opacity-70">Est. 2026</p>
                  </div>
                </div>
              )}

              {activeVariant === 'monogram' && (
                <svg className="h-20 w-20" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <rect width="48" height="48" rx="14" fill="#C25934" />
                  <path d="M15 33V15L33 33V15" stroke="#F6F1E9" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}

              {activeVariant === 'monochrome' && (
                <div className="flex items-center gap-4 text-[#1C1613]">
                  <svg className="h-12 w-12 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <rect x="2" y="2" width="44" height="44" rx="10" stroke="#1C1613" strokeWidth="3" />
                    <path d="M15 33V15L33 33V15" stroke="#1C1613" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div>
                    <p className="font-display text-2xl font-extrabold tracking-tight">NUSANTARA</p>
                    <p className="font-sans text-[11px] font-medium tracking-[0.26em] uppercase opacity-75">Single Ink Stamp</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <p className={`mt-4 font-sans text-xs ${mutedText}`}>
            Primary Usage Rule: <span className={bodyText}>{currentVariantMeta.usage}</span>
          </p>
        </div>
      </section>

      {/* 02 / Copyable Color Swatches */}
      <section className="space-y-6">
        <SectionHeading
          tokens={tokens}
          index="02 / Color System"
          titleLight="Click to Copy"
          titleBold="Brand Swatches"
          rightNote="HEX & RGB Specs"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {BRAND_SWATCHES.map((swatch) => {
            const isThisCopied = copied && copiedHex === swatch.hex
            return (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                className={`group cursor-pointer overflow-hidden text-left transition-transform duration-200 hover:-translate-y-0.5 ${panelClass}`}
              >
                <div
                  className="flex h-24 items-end justify-between p-3.5"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span
                    className={`rounded-full px-2.5 py-1 font-sans text-[10px] font-semibold tracking-wider uppercase ${
                      swatch.lightText ? 'bg-black/25 text-white' : 'bg-black/10 text-[#1C1613]'
                    }`}
                  >
                    {isThisCopied ? 'Copied' : swatch.hex}
                  </span>
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full ${
                      swatch.lightText ? 'bg-white/15 text-white' : 'bg-black/10 text-[#1C1613]'
                    }`}
                  >
                    {isThisCopied ? <IconCheck className="h-3.5 w-3.5" /> : <IconCopy className="h-3.5 w-3.5" />}
                  </span>
                </div>
                <div className="space-y-1 p-3.5">
                  <p className={`font-display text-sm font-bold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                    {swatch.name}
                  </p>
                  <p className={`font-sans text-[11px] ${mutedText}`}>RGB {swatch.rgb}</p>
                  <p className={`font-sans text-[11px] font-medium ${accentText}`}>{swatch.role}</p>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* 03 / Typography Specimen */}
      <section className="space-y-6">
        <SectionHeading
          tokens={tokens}
          index="03 / Typography"
          titleLight="Pairing &"
          titleBold="Scale Specimen"
          rightNote="Display + Body Hierarchy"
        />

        <div className={`grid grid-cols-1 gap-6 p-6 lg:grid-cols-12 ${panelClass}`}>
          <div className="space-y-3 lg:col-span-7">
            <span className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${accentText}`}>
              Primary Display: Plus Jakarta Sans
            </span>
            <p className={`font-display text-3xl leading-tight tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
              <span className="font-light">Single Origin. </span>
              <span className="font-extrabold">Precision Roasted.</span>
            </p>
            <p className={`font-sans text-sm leading-relaxed font-light ${bodyText}`}>
              Contrast between 300 Light and 800 Extrabold gives packaging sleeves editorial authority while keeping web
              headings compact and effortless to scan.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 lg:col-span-5">
            {[
              { weight: '800', label: 'Headline', cls: 'font-extrabold' },
              { weight: '500', label: 'Labels', cls: 'font-medium' },
              { weight: '300', label: 'Body Copy', cls: 'font-light' },
            ].map((item) => (
              <div key={item.weight} className={`flex flex-col justify-between p-4 ${subPanelClass}`}>
                <span className={`font-display text-3xl ${item.cls} ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  Aa
                </span>
                <div>
                  <p className={`font-sans text-xs font-bold ${accentText}`}>{item.weight}</p>
                  <p className={`font-sans text-[11px] ${mutedText}`}>{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 / Brand Applications */}
      <section className="space-y-6">
        <SectionHeading
          tokens={tokens}
          index="04 / Real-World Rollout"
          titleLight="Brand"
          titleBold="Applications"
          rightNote="Print & Spatial Mockups"
        />

        <div className={`grid grid-cols-1 divide-y border-y sm:grid-cols-2 sm:divide-x ${dividerBorder}`}>
          {BRAND_APPLICATIONS.map((app) => (
            <div key={app.code} className="space-y-2.5 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${accentText}`}>
                  {app.code} · Mockup
                </span>
                <span className={`font-sans text-[11px] ${mutedText}`}>{app.spec}</span>
              </div>
              <h4 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                {app.title}
              </h4>
              <p className={`font-sans text-sm leading-relaxed font-light ${bodyText}`}>{app.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <MetricStrip
        tokens={tokens}
        metrics={[
          { label: 'Logo System', value: '4 Lockups', note: 'Tested down to 16px favicon clarity' },
          { label: 'Palette Access', value: '5 Swatches', note: 'WCAG AA contrast verified on kraft & screen' },
          { label: 'Production Ready', value: '100% Vector', note: 'CMYK spot & web RGB profiles separated' },
        ]}
      />
    </div>
  )
}
