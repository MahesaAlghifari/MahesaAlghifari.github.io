import { useState } from 'react'
import { ArchetypeHero, MetricStrip, SectionHeading, type PrototypeThemeTokens } from './ArchetypeShared'

type PillarKey = 'all' | 'career' | 'spotlight' | 'policy'

interface PillarMeta {
  key: Exclude<PillarKey, 'all'>
  code: string
  title: string
  ratio: string
  note: string
  accentHex: string
}

const CONTENT_PILLARS: PillarMeta[] = [
  {
    key: 'career',
    code: '01',
    title: 'Career Advisory',
    ratio: '40% Feed Share',
    note: 'Actionable interview guides, CV teardown tips, and apprenticeship readiness checklists.',
    accentHex: '#245bdb',
  },
  {
    key: 'spotlight',
    code: '02',
    title: 'Program Spotlight',
    ratio: '35% Feed Share',
    note: 'Cohort announcements, alumni stories, and partner industry highlights across Indonesia.',
    accentHex: '#0EA5E9',
  },
  {
    key: 'policy',
    code: '03',
    title: 'Policy Digest',
    ratio: '25% Feed Share',
    note: 'Simplified labor regulation updates turned into scannable micro-infographics.',
    accentHex: '#10B981',
  },
]

interface GridTile {
  id: number
  pillar: Exclude<PillarKey, 'all'>
  tag: string
  headline: string
  format: string
  surfaceHex: string
}

const FEED_TILES: GridTile[] = [
  {
    id: 1,
    pillar: 'spotlight',
    tag: 'Batch 04 Open',
    headline: 'National Apprenticeship Call',
    format: 'Carousel · 6 Slides',
    surfaceHex: '#1E3A8A',
  },
  {
    id: 2,
    pillar: 'career',
    tag: 'CV Clinic',
    headline: '3 Portfolio Mistakes Fresh Grads Make',
    format: 'Carousel · 5 Slides',
    surfaceHex: '#0F172A',
  },
  {
    id: 3,
    pillar: 'policy',
    tag: 'Policy Digest',
    headline: 'Participant Stipend & Insurance Guide',
    format: 'Single Infographic',
    surfaceHex: '#064E3B',
  },
  {
    id: 4,
    pillar: 'career',
    tag: 'Interview Kit',
    headline: 'Answering Behavioral Prompts Clearly',
    format: 'Carousel · 4 Slides',
    surfaceHex: '#1D4ED8',
  },
  {
    id: 5,
    pillar: 'spotlight',
    tag: 'Alumni Story',
    headline: 'From Bootcamp Trainee to Product Lead',
    format: 'Portrait Editorial',
    surfaceHex: '#0C4A6E',
  },
  {
    id: 6,
    pillar: 'career',
    tag: 'Weekly Q&A',
    headline: 'What Mentors Check in Week One',
    format: 'Quote Card',
    surfaceHex: '#1E293B',
  },
  {
    id: 7,
    pillar: 'policy',
    tag: 'Compliance',
    headline: 'Digital Contract Signing Walkthrough',
    format: 'Step Card · 4 Slides',
    surfaceHex: '#065F46',
  },
  {
    id: 8,
    pillar: 'spotlight',
    tag: 'Live Townhall',
    headline: 'Employer Partner Briefing 2026',
    format: 'Event Reminder',
    surfaceHex: '#172554',
  },
  {
    id: 9,
    pillar: 'career',
    tag: 'Skill Radar',
    headline: 'Top 5 Digital Roles in High Demand',
    format: 'Data Chart',
    surfaceHex: '#0F172A',
  },
]

const CAROUSEL_SLIDES = [
  {
    index: '01',
    role: 'Hook Cover',
    title: '3 Portfolio Mistakes Holding Back Fresh Graduates',
    visualCue: 'Bold oversized display headline over high-contrast cobalt blueprint grid with swipe indicator.',
    captionExcerpt:
      'Recruiters spend under 30 seconds scanning your first screen. Swipe through to fix layout noise before applying to Batch 04.',
  },
  {
    index: '02',
    role: 'Context Frame',
    title: 'Stop Listing Tools Without Showing Outcomes',
    visualCue: 'Before/After split block contrasting raw icon badges against measurable project impact metrics.',
    captionExcerpt:
      'Replace generic tool lists with one concise sentence explaining what changed after your design or code shipped.',
  },
  {
    index: '03',
    role: 'Visual Proof',
    title: 'Structure Every Case Into Problem, Flow, Result',
    visualCue: '3-node horizontal flow diagram paired with clean 4:5 preview frame annotations.',
    captionExcerpt:
      'Clarity beats decoration. Keep one primary takeaway per slide so readers finish the full deck.',
  },
  {
    index: '04',
    role: 'Save & Share CTA',
    title: 'Bookmark This Checklist Before Next Monday',
    visualCue: 'Minimal checklist strip with official registration QR mark and @kemnaker.ri handle lockup.',
    captionExcerpt:
      'Save for your next portfolio review and share with peers preparing for the national apprenticeship intake.',
  },
]

interface DesignFeedDetailPrototypeProps {
  tokens: PrototypeThemeTokens
}

export function DesignFeedDetailPrototype({ tokens }: DesignFeedDetailPrototypeProps) {
  const { isDark, accentText, mutedText, bodyText, dividerBorder, panelClass, subPanelClass } = tokens
  const [activePillar, setActivePillar] = useState<PillarKey>('all')
  const [selectedTileId, setSelectedTileId] = useState<number>(1)
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0)

  const selectedTile = FEED_TILES.find((tile) => tile.id === selectedTileId) ?? FEED_TILES[0]
  const activeSlide = CAROUSEL_SLIDES[activeSlideIdx]

  return (
    <div className="space-y-12 sm:space-y-16">
      <ArchetypeHero
        tokens={tokens}
        eyebrow="Archetype 02 · Design Feed"
        titleLight="Ministry Social Editorial"
        titleBold="& Visual Grid"
        summary="A cohesive Instagram editorial system balancing civic credibility with modern readability. Built to unify multi-pillar carousels, announcement graphics, and scannable policy explainers."
        meta={[
          { label: 'Client', value: 'Kemnaker RI' },
          { label: 'Channel', value: 'Instagram Feed & Carousel' },
          { label: 'Audience Growth', value: '9K to 160K+' },
          { label: 'System Scope', value: '3 Pillars · 3x3 Grid' },
        ]}
      />

      {/* 01 / Content Pillars */}
      <section className="space-y-6">
        <SectionHeading
          tokens={tokens}
          index="01 / Content Architecture"
          titleLight="Three Editorial"
          titleBold="Pillars"
          rightNote="Click Pillar to Highlight Grid"
        />

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActivePillar('all')}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium transition-colors ${
              activePillar === 'all'
                ? isDark
                  ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                  : 'border-[#245bdb] bg-[#245bdb]/10 text-[#245bdb]'
                : `${dividerBorder} ${mutedText}`
            }`}
          >
            All Pillars (9 Posts)
          </button>
          {CONTENT_PILLARS.map((pillar) => {
            const active = activePillar === pillar.key
            return (
              <button
                key={pillar.key}
                type="button"
                onClick={() => setActivePillar(pillar.key)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium transition-colors ${
                  active
                    ? isDark
                      ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                      : 'border-[#245bdb] bg-[#245bdb]/10 text-[#245bdb]'
                    : `${dividerBorder} ${mutedText}`
                }`}
              >
                {pillar.code} · {pillar.title}
              </button>
            )
          })}
        </div>

        <div className={`grid grid-cols-1 divide-y border-y md:grid-cols-3 md:divide-x md:divide-y-0 ${dividerBorder}`}>
          {CONTENT_PILLARS.map((pillar) => {
            const isSelected = activePillar === 'all' || activePillar === pillar.key
            return (
              <div
                key={pillar.key}
                className={`space-y-2.5 p-5 transition-opacity sm:p-6 ${isSelected ? 'opacity-100' : 'opacity-45'}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.18em] uppercase">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: pillar.accentHex }} />
                    <span className={accentText}>{pillar.code}</span>
                  </span>
                  <span className={`font-sans text-[11px] font-medium ${mutedText}`}>{pillar.ratio}</span>
                </div>
                <h4 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  {pillar.title}
                </h4>
                <p className={`font-sans text-sm leading-relaxed font-light ${bodyText}`}>{pillar.note}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* 02 / 3x3 Seamless Grid Simulator */}
      <section className="space-y-6">
        <SectionHeading
          tokens={tokens}
          index="02 / Grid Harmony"
          titleLight="3x3 Profile"
          titleBold="Feed Simulator"
          rightNote="4:5 Aspect Ratio · Tight 4px Gap"
        />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className={`p-3 sm:p-5 lg:col-span-7 ${panelClass}`}>
            <div className={`mb-3 flex items-center justify-between border-b pb-3 ${dividerBorder}`}>
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#245bdb] font-display text-[11px] font-bold text-white">
                  KR
                </span>
                <div>
                  <p className={`font-display text-xs font-bold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                    kemnaker.ri
                  </p>
                  <p className={`font-sans text-[10px] ${mutedText}`}>Verified Official Grid Preview</p>
                </div>
              </div>
              <span className={`font-sans text-[11px] font-medium ${accentText}`}>9 Posts</span>
            </div>

            <div className="grid grid-cols-3 gap-1">
              {FEED_TILES.map((tile) => {
                const highlighted = activePillar === 'all' || tile.pillar === activePillar
                const isInspected = selectedTile.id === tile.id
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => setSelectedTileId(tile.id)}
                    style={{ backgroundColor: tile.surfaceHex }}
                    className={`group relative flex aspect-[4/5] cursor-pointer flex-col justify-between overflow-hidden rounded-sm p-2.5 text-left text-white transition-all sm:p-3.5 ${
                      highlighted ? 'opacity-100' : 'opacity-25 grayscale'
                    } ${isInspected ? 'ring-2 ring-[#3B82F6] ring-offset-1 ring-offset-transparent' : ''}`}
                  >
                    <span className="inline-block w-fit rounded bg-white/15 px-1.5 py-0.5 font-sans text-[9px] font-medium tracking-wider uppercase backdrop-blur-xs sm:text-[10px]">
                      {tile.tag}
                    </span>
                    <div className="space-y-1">
                      <p className="line-clamp-3 font-display text-[11px] leading-snug font-bold text-white sm:text-xs">
                        {tile.headline}
                      </p>
                      <p className="hidden font-sans text-[10px] text-white/75 sm:block">{tile.format}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className={`space-y-4 p-5 sm:p-6 lg:col-span-5 ${panelClass}`}>
            <span className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${accentText}`}>
              Selected Tile #{selectedTile.id}
            </span>
            <h4 className={`font-display text-xl font-bold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
              {selectedTile.headline}
            </h4>
            <div className={`space-y-2 border-y py-4 ${dividerBorder}`}>
              <div className="flex items-center justify-between text-xs">
                <span className={mutedText}>Pillar</span>
                <span className={`font-semibold capitalize ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  {selectedTile.pillar}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className={mutedText}>Format</span>
                <span className={`font-semibold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  {selectedTile.format}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className={mutedText}>Color Anchor</span>
                <span className={`font-semibold ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  {selectedTile.surfaceHex}
                </span>
              </div>
            </div>
            <p className={`font-sans text-sm leading-relaxed font-light ${bodyText}`}>
              Alternating dark navy typography tiles with crisp emerald policy cards prevents consecutive identical
              squares on mobile profile grids, keeping the feed scannable at thumbnail size.
            </p>
          </div>
        </div>
      </section>

      {/* 03 / Carousel Slide Inspector */}
      <section className="space-y-6">
        <SectionHeading
          tokens={tokens}
          index="03 / Slide Breakdown"
          titleLight="Interactive Carousel"
          titleBold="Storytelling"
          rightNote="4 Slides · Copy & Visual Cue"
        />

        <div className={`p-5 sm:p-7 ${panelClass}`}>
          <div className="mb-5 flex flex-wrap gap-2">
            {CAROUSEL_SLIDES.map((slide, idx) => (
              <button
                key={slide.index}
                type="button"
                onClick={() => setActiveSlideIdx(idx)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium transition-colors ${
                  activeSlideIdx === idx
                    ? isDark
                      ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                      : 'border-[#245bdb] bg-[#245bdb]/10 text-[#245bdb]'
                    : `${dividerBorder} ${mutedText}`
                }`}
              >
                Slide {slide.index} · {slide.role}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex aspect-[4/5] flex-col justify-between rounded-xl bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#245bdb] p-6 text-white shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-white/75">
                    Slide {activeSlide.index} / 04
                  </span>
                  <span className="rounded-full border border-white/25 px-2.5 py-0.5 font-sans text-[10px] font-medium">
                    {activeSlide.role}
                  </span>
                </div>
                <p className="font-display text-xl leading-tight font-extrabold sm:text-2xl">{activeSlide.title}</p>
                <div className="flex items-center justify-between border-t border-white/15 pt-3 font-sans text-[11px] text-white/80">
                  <span>@kemnaker.ri</span>
                  <span>Swipe -&gt;</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 md:col-span-7">
              <div className={`space-y-2 p-4 ${subPanelClass}`}>
                <p className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${accentText}`}>
                  Art Direction Note
                </p>
                <p className={`font-sans text-sm leading-relaxed font-light ${bodyText}`}>{activeSlide.visualCue}</p>
              </div>
              <div className={`space-y-2 p-4 ${subPanelClass}`}>
                <p className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${mutedText}`}>
                  Paired Caption Copy
                </p>
                <p className={`font-sans text-sm leading-relaxed font-light ${bodyText}`}>
                  "{activeSlide.captionExcerpt}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MetricStrip
        tokens={tokens}
        metrics={[
          { label: 'Audience Scale', value: '9K to 160K+', note: 'Sustained organic follower growth' },
          { label: 'Grid Cadence', value: '3 Pillars', note: 'Balanced weekly editorial ratio' },
          { label: 'Template System', value: '24+ Layouts', note: 'Reusable Figma auto-layout masters' },
        ]}
      />
    </div>
  )
}
