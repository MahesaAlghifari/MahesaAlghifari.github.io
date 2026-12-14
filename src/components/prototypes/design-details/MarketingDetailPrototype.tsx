import { useState } from 'react'
import { ArchetypeHero, MetricStrip, SectionHeading, type PrototypeThemeTokens } from './ArchetypeShared'

type ChannelKey = 'feed' | 'story' | 'print' | 'outdoor'

interface ChannelFormatSpec {
  key: ChannelKey
  label: string
  ratioLabel: string
  dimensions: string
  colorSpace: string
  safeZoneNote: string
  headline: string
  cta: string
  aspectClass: string
}

const CHANNEL_FORMATS: ChannelFormatSpec[] = [
  {
    key: 'feed',
    label: 'Digital Ads 1:1',
    ratioLabel: '1:1 Square Feed',
    dimensions: '1080 x 1080 px',
    colorSpace: 'sRGB · Web Digital',
    safeZoneNote: 'Top-left brand lockup with bold price anchor centered in upper-middle third.',
    headline: 'Minimalist Living in South Bogor',
    cta: 'Book Private Tour ->',
    aspectClass: 'aspect-square max-w-[320px]',
  },
  {
    key: 'story',
    label: 'Story / Reel 9:16',
    ratioLabel: '9:16 Vertical',
    dimensions: '1080 x 1920 px',
    colorSpace: 'sRGB · Mobile Fullscreen',
    safeZoneNote: '250px top and 340px bottom safe margins clear of Instagram/TikTok UI overlays.',
    headline: 'Ready-to-Occupy Two-Story Clusters',
    cta: 'Tap Link in Bio ->',
    aspectClass: 'aspect-[9/16] max-w-[230px]',
  },
  {
    key: 'print',
    label: 'Print Flyer A4',
    ratioLabel: 'A4 Brochure Sheet',
    dimensions: '210 x 297 mm (+3mm bleed)',
    colorSpace: 'CMYK · 300 DPI Offset',
    safeZoneNote: '3mm trim bleed around full-bleed architectural render, QR code minimum 22mm.',
    headline: 'Cluster Brochure & Floorplan Spec',
    cta: 'Scan QR for Pricelist',
    aspectClass: 'aspect-[210/297] max-w-[260px]',
  },
  {
    key: 'outdoor',
    label: 'Street Banner 3:1',
    ratioLabel: '3:1 Outdoor Hoarding',
    dimensions: '300 x 100 cm',
    colorSpace: 'CMYK · 150 DPI Large Format',
    safeZoneNote: 'Maximum 6 words on headline so drivers read key offer within 2 seconds at 50 km/h.',
    headline: 'South Bogor Cluster · Direct Access',
    cta: 'Site Office Open Daily',
    aspectClass: 'aspect-[3/1] w-full max-w-[560px]',
  },
]

const COPY_ANATOMY = [
  {
    step: '01',
    layer: 'Eyebrow Hook',
    role: 'Immediate Audience Qualification',
    detail: 'Filters intent in 0.5s using location & cluster badge ("South Bogor · Phase 02") before visual details.',
  },
  {
    step: '02',
    layer: 'Value Headline + Anchor',
    role: 'Clear Offer Without Clutter',
    detail: 'Pairs architectural lifestyle photography with high-contrast 800-weight offer typography.',
  },
  {
    step: '03',
    layer: 'Direct Conversion CTA',
    role: 'Single Frictionless Action',
    detail: 'Bridges offline brochures via scannable QR and digital feeds via single WhatsApp booking prompt.',
  },
]

interface MarketingDetailPrototypeProps {
  tokens: PrototypeThemeTokens
}

export function MarketingDetailPrototype({ tokens }: MarketingDetailPrototypeProps) {
  const { isDark, accentText, mutedText, bodyText, dividerBorder, panelClass, subPanelClass } = tokens
  const [activeChannel, setActiveChannel] = useState<ChannelKey>('feed')

  const currentSpec = CHANNEL_FORMATS.find((item) => item.key === activeChannel) ?? CHANNEL_FORMATS[0]

  return (
    <div className="space-y-12 sm:space-y-16">
      <ArchetypeHero
        tokens={tokens}
        eyebrow="Archetype 04 · Marketing Campaign"
        titleLight="Bestari Property"
        titleBold="Omnichannel Launch"
        summary="A conversion-focused property campaign system engineered to stay crisp from thumb-stopping social ad feeds down to physical A4 brochures and 3-meter outdoor banners."
        meta={[
          { label: 'Client', value: 'Bestari Property' },
          { label: 'Objective', value: 'Qualified Tour Leads' },
          { label: 'Channels', value: 'Social, Print, Outdoor' },
          { label: 'Production Specs', value: 'CMYK + sRGB Masters' },
        ]}
      />

      {/* 01 / Format Ratio Switcher */}
      <section className="space-y-6">
        <SectionHeading
          tokens={tokens}
          index="01 / Multi-Format Adaptation"
          titleLight="Channel & Ratio"
          titleBold="Preview Switcher"
          rightNote="4 Production Ratios"
        />

        <div className={`p-5 sm:p-7 ${panelClass}`}>
          <div className="mb-6 flex flex-wrap gap-2">
            {CHANNEL_FORMATS.map((fmt) => (
              <button
                key={fmt.key}
                type="button"
                onClick={() => setActiveChannel(fmt.key)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium transition-colors ${
                  activeChannel === fmt.key
                    ? isDark
                      ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                      : 'border-[#245bdb] bg-[#245bdb]/10 text-[#245bdb]'
                    : `${dividerBorder} ${mutedText}`
                }`}
              >
                {fmt.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="flex min-h-[280px] items-center justify-center rounded-xl border border-dashed border-[#3B82F6]/35 p-5 sm:min-h-[340px] lg:col-span-7">
              <div
                className={`mx-auto flex w-full flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#0F172A] via-[#172554] to-[#1E40AF] p-5 text-white shadow-lg transition-all duration-300 ${currentSpec.aspectClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-white/15 px-2 py-0.5 font-sans text-[10px] font-medium tracking-wider uppercase">
                    Bestari Property
                  </span>
                  <span className="font-sans text-[10px] text-white/75">{currentSpec.ratioLabel}</span>
                </div>

                <div className="space-y-2 py-2">
                  <p className="font-display text-lg leading-tight font-extrabold sm:text-xl">{currentSpec.headline}</p>
                  <p className="font-sans text-[11px] text-white/75">
                    Smart tropical cluster with direct toll access & green courtyard.
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/15 pt-3">
                  <span className="font-sans text-[10px] font-medium text-[#93C5FD]">From IDR 890M</span>
                  <span className="rounded-full bg-white px-2.5 py-1 font-sans text-[10px] font-bold text-[#0F172A]">
                    {currentSpec.cta}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className={`space-y-2.5 p-5 ${subPanelClass}`}>
                <span className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${accentText}`}>
                  Active Format Specs
                </span>
                <div className={`space-y-2 border-t pt-3 ${dividerBorder}`}>
                  <div className="flex items-center justify-between text-xs">
                    <span className={mutedText}>Dimensions</span>
                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                      {currentSpec.dimensions}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className={mutedText}>Color Space</span>
                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                      {currentSpec.colorSpace}
                    </span>
                  </div>
                </div>
              </div>

              <div className={`space-y-2 p-5 ${subPanelClass}`}>
                <span className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${mutedText}`}>
                  Layout & Safe Zone Rule
                </span>
                <p className={`font-sans text-sm leading-relaxed font-light ${bodyText}`}>{currentSpec.safeZoneNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / Visual Copy Hierarchy */}
      <section className="space-y-6">
        <SectionHeading
          tokens={tokens}
          index="02 / Conversion Anatomy"
          titleLight="Visual Copy"
          titleBold="Hierarchy"
          rightNote="3-Second Scan Order"
        />

        <div className={`grid grid-cols-1 divide-y border-y md:grid-cols-3 md:divide-x md:divide-y-0 ${dividerBorder}`}>
          {COPY_ANATOMY.map((item) => (
            <div key={item.step} className="space-y-2.5 p-5 sm:p-6">
              <span className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${accentText}`}>
                {item.step} · {item.role}
              </span>
              <h4 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                {item.layer}
              </h4>
              <p className={`font-sans text-sm leading-relaxed font-light ${bodyText}`}>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <MetricStrip
        tokens={tokens}
        metrics={[
          { label: 'Campaign Reach', value: '+163.5%', note: 'Impressions lift across paid & organic feeds' },
          { label: 'Interaction Rate', value: '+190%', note: 'Higher saves, brochure clicks & inquiries' },
          { label: 'Color Fidelity', value: 'CMYK + RGB', note: 'Unified digital ads and offset print masters' },
        ]}
      />
    </div>
  )
}
