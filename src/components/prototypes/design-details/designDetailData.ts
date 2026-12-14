export type DesignArchetypeKey = 'uiux' | 'feed' | 'identity' | 'marketing' | 'event'

export interface DesignArchetypeMeta {
  key: DesignArchetypeKey
  code: string
  tabLabel: string
  headline: string
  rationale: string
  sections: string[]
  adminFields: string[]
}

export const DESIGN_ARCHETYPES: DesignArchetypeMeta[] = [
  {
    key: 'uiux',
    code: '01',
    tabLabel: 'UI/UX',
    headline: 'Product & Interface Systems',
    rationale:
      'Focuses on user problem framing, flow clarity, responsive multi-device previews, and reusable design tokens.',
    sections: ['Hero Metadata', 'Problem vs Solution', 'User Flow Diagram', 'Desktop/Mobile Preview', 'Design System Tokens', 'Impact Metrics'],
    adminFields: ['figma_url', 'device_previews', 'user_flow_steps', 'design_tokens', 'impact_metrics'],
  },
  {
    key: 'feed',
    code: '02',
    tabLabel: 'Design Feed',
    headline: 'Social Editorial & Grid Harmony',
    rationale:
      'Demonstrates multi-post visual rhythm, content pillar balance, and slide-by-slide carousel storytelling with copy.',
    sections: ['Channel Hero', 'Content Pillars', '3x3 Seamless Grid Simulator', 'Carousel Slide Inspector + Caption'],
    adminFields: ['channel_handle', 'growth_metric', 'content_pillars', 'feed_grid_9', 'carousel_slides'],
  },
  {
    key: 'identity',
    code: '03',
    tabLabel: 'Identity Design',
    headline: 'Brand Architecture & Guidelines',
    rationale:
      'Showcases mark precision, clearspace rules, copyable color palettes, typographic hierarchy, and real-world brand touchpoints.',
    sections: ['Brand Hero', 'Logo Clearspace & Variants', 'Copyable Color Swatches', 'Typography Specimen', 'Brand Applications'],
    adminFields: ['brand_archetype', 'logo_variants', 'color_swatches', 'font_pair', 'brand_mockups'],
  },
  {
    key: 'marketing',
    code: '04',
    tabLabel: 'Marketing',
    headline: 'Omnichannel Campaign Conversion',
    rationale:
      'Proves how a single key visual adapts cleanly across digital ad ratios, print flyers, and outdoor formats to drive action.',
    sections: ['Campaign Hero', 'Format Ratio Switcher (1:1, 9:16, A4, Wide)', 'Visual Copy Hierarchy', 'Performance Strip'],
    adminFields: ['target_audience', 'conversion_goal', 'format_variants', 'copy_anatomy', 'campaign_metrics'],
  },
  {
    key: 'event',
    code: '05',
    tabLabel: 'Event',
    headline: 'Spatial, Print & Stage Branding',
    rationale:
      'Bridges master key visual rationale with physical venue touchpoints, merch applications, and print-ready production specs.',
    sections: ['Event Hero', 'Master Key Visual 16:9', 'Touchpoint Matrix Inspector', 'Print & Production Checklist'],
    adminFields: ['venue_scale', 'master_kv_url', 'touchpoint_items', 'print_specs'],
  },
]

export function parseDesignArchetype(raw: string | null): DesignArchetypeKey {
  const normalized = raw?.trim().toLowerCase()
  const match = DESIGN_ARCHETYPES.find((item) => item.key === normalized)
  return match ? match.key : 'uiux'
}
