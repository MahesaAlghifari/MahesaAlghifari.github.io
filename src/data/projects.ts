import type { CaseStudySection, Project, ProjectCategory, ProjectDiscipline } from '@/types'

export const WORK_FILTERS: Array<'All Projects' | ProjectCategory> = [
  'All Projects',
  'Web Development',
  'Performance Marketing',
  'Digital Experience',
]

export const DISCIPLINE_FILTERS: Array<'All' | ProjectDiscipline> = [
  'All',
  'Design',
  'Web Development',
  'Photography',
]

export function resolveProjectDiscipline(project: Project): ProjectDiscipline {
  if (project.discipline) return project.discipline
  if (project.category === 'Web Development') return 'Web Development'
  return 'Design'
}

function createMagangHubSocialProject(index: 1 | 2 | 3): Project {
  return {
    slug: `maganghub-social-media-${index}`,
    name: 'MagangHub Social Media Design',
    scopeLabel: 'Social Media Design · Campaign Visuals',
    overviewTitle: 'Cohesive Instagram visual system for @maganghub.kemnaker national apprenticeship campaigns.',
    overviewImageUrl: '/media/work/maganghub-social-overview.webp',
    clientName: 'Kementerian Ketenagakerjaan RI',
    industry: 'Government & Public Communication',
    category: 'Digital Experience',
    discipline: 'Design',
    year: '2026',
    services: 'Social Media Design, Campaign Key Visuals, Carousel Systems',
    timeline: 'Nov 2025 – Aug 2026',
    overview:
      'Designed social media feeds, interactive carousels, and program announcement visuals for @maganghub.kemnaker at Kementerian Ketenagakerjaan RI, helping grow Instagram followers from 9,000 to 160,000.',
    tone: 'visual-blue',
    mockupStyle: 'none',
    mockupFit: 'fill',
    coverImageUrl: '/media/work/maganghub-social-thumb.webp',
    liveUrl: null,
    repoUrl: null,
    stackKeys: ['illustrator', 'photoshop', 'figma', 'canva'],
    galleryImages: [],
    metrics: [
      { label: 'Audience Scale', value: '9K -> 160K', detail: 'Instagram followers growth across @maganghub.kemnaker campaigns' },
      { label: 'Follower Lift', value: '+1,600%', detail: 'Sustained civic engagement through structured carousel systems' },
      { label: 'Deliverables', value: 'Social & Campaign Kit', detail: 'Reusable templates for briefings, AI assistant promo & policy guides' },
    ],
    isFictional: false,
    isFeaturedHome: true,
    hideProcessSection: true,
  }
}

export const TEMPORARY_DESIGN_PROJECTS: Project[] = [
  createMagangHubSocialProject(1),
  {
    slug: 'asinan-sedap-social-media',
    name: 'Asinan Sedap Gedung Dalam Social Media',
    scopeLabel: 'Social Media Design · F&B Campaign Visuals',
    overviewTitle:
      'Consistent Instagram feed architecture blending heritage Bogor culinary warmth with playful everyday hooks.',
    overviewImageUrl: '/media/work/asinan-sedap-social-thumb.webp',
    clientName: 'Asinan Sedap Gedung Dalam Bogor',
    industry: 'F&B & Heritage Culinary Brand',
    category: 'Digital Experience',
    discipline: 'Design',
    year: '2025',
    services: 'Social Media Design, F&B Art Direction, Campaign Storytelling',
    timeline: 'Content Series · 2025',
    overview:
      'Designed a cohesive 15-post Instagram feed series for heritage culinary icon Asinan Sedap Gedung Dalam Bogor, pairing crimson brand energy with relatable daily storytelling, Bogor landmark trivia, and GoFood conversion prompts.',
    tone: 'visual-blue',
    mockupStyle: 'none',
    mockupFit: 'fill',
    coverImageUrl: '/media/work/asinan-sedap-social-thumb.webp',
    liveUrl: null,
    repoUrl: null,
    stackKeys: ['illustrator', 'photoshop', 'canva', 'figma'],
    galleryImages: [],
    metrics: [
      {
        label: 'Feed Library',
        value: '15 Published Designs',
        detail: 'Complete seasonal F&B content grid across humor, trivia, and product spots',
      },
      {
        label: 'Visual Identity',
        value: 'Crimson & Gold Palette',
        detail: 'Unified crimson backdrops, crisp product bowls, and persistent footer CTA',
      },
      {
        label: 'Channel Focus',
        value: 'GoFood & IG Activation',
        detail: 'Relatable Bogor local hooks crafted to turn daily views into delivery orders',
      },
    ],
    isFictional: false,
    isFeaturedHome: true,
    hideProcessSection: true,
  },
  {
    slug: 'dexs-social-media',
    name: 'DEXS Digital Social Media Design',
    scopeLabel: 'Social Media Design · B2B Agency Visuals',
    overviewTitle:
      'High-contrast B2B Instagram series positioning full-funnel marketing, SEO, and conversion web design.',
    overviewImageUrl: '/media/work/dexs-social-thumb.webp',
    clientName: 'Dexs Digital Solution',
    industry: 'Digital Marketing & Performance Agency',
    category: 'Digital Experience',
    discipline: 'Design',
    year: '2025',
    services: 'B2B Social Media Design, Visual Metaphor Art Direction, Conversion Hooks',
    timeline: 'Agency Campaign Series · 2025–2026',
    overview:
      'Created 14 B2B social media creatives for Dexs Digital Solution spanning Google Ads education, SEO comparison cards, mobile speed awareness, and seasonal 2027 agency planning inside a cohesive Cobalt and Deep Navy visual language.',
    tone: 'visual-navy',
    mockupStyle: 'none',
    mockupFit: 'fill',
    coverImageUrl: '/media/work/dexs-social-thumb.webp',
    liveUrl: null,
    repoUrl: null,
    stackKeys: ['photoshop', 'illustrator', 'figma', 'canva'],
    galleryImages: [],
    metrics: [
      {
        label: 'Asset Output',
        value: '14 Feed & Carousel Assets',
        detail: 'Educational B2B hooks, visual metaphors, and agency positioning cards',
      },
      {
        label: 'Color System',
        value: 'Cobalt & Deep Navy',
        detail: 'Consistent brand header bar and domain footer across light and dark frames',
      },
      {
        label: 'Acquisition Angles',
        value: 'Multi-Service Hooks',
        detail: 'Covers Google Ads, SEO strategy, speed UX, and seasonal calendar planning',
      },
    ],
    isFictional: false,
    isFeaturedHome: true,
    hideProcessSection: true,
  },
]

export const TEMPORARY_WEB_DEV_VIDEO_PROJECTS: Project[] = [
  {
    slug: 'web-dev-video-showcase',
    name: 'Dexs Agency Web Platform',
    scopeLabel: 'Full-Stack Agency Platform · Video Showcase',
    overviewTitle: 'High-converting digital agency web platform uniting custom engineering and paid acquisition.',
    overviewImageUrl: '/media/work/dexs-services-overview.webp',
    clientName: 'Dexs Digital',
    industry: 'Digital Marketing, Web & Creative Agency',
    category: 'Web Development',
    discipline: 'Web Development',
    year: '2026',
    services: 'React Architecture, TypeScript, Tailwind CSS v4, Full-Stack CMS',
    timeline: '2026 · Production Case Study',
    overview:
      'Engineered a high-converting digital agency web platform built to unify strategic service presentation, dynamic portfolio showcases, editorial insights, bilingual navigation, and direct lead capture inside one cohesive experience.',
    tone: 'visual-blue',
    mockupStyle: 'none',
    mockupFit: 'fill',
    coverImageUrl: '/media/work/dexs-hero.webp',
    videoUrl: '/media/videos/web-dev-showcase.mp4',
    preferVideoModal: false,
    liveUrl: 'https://dexsdigital.com/',
    repoUrl: null,
    stackKeys: ['react', 'typescript', 'tailwindcss', 'vite', 'supabase'],
    galleryImages: [],
    metrics: [
      {
        label: 'Performance Targets',
        value: '99/100 · 0.7s LCP',
        detail: 'Lean Vite + React 19 route splitting with crisp typographic hierarchy',
      },
      {
        label: 'Public Architecture',
        value: '8 Core Views',
        detail: 'Home, Services, Work, Case Study, About, Insights, Contact & Admin CMS',
      },
      {
        label: 'Localization & QA',
        value: 'ID / EN · 0 Overflow',
        detail: 'Bilingual toggle, Dark Navy + Cobalt palette & mobile responsiveness',
      },
    ],
    brandPalette: [
      { name: 'Cobalt Signal', hex: '#245BDB', role: 'Primary Brand Blue & Interactive Accents' },
      { name: 'Deep Navy', hex: '#111827', role: 'Hero Canvas & Editorial Ink' },
      { name: 'Ice Surface', hex: '#F3F6FA', role: 'Light Editorial Canvas', darkText: true },
      { name: 'Soft Blue', hex: '#DCE7FF', role: 'Subtle Pill & Highlight Tint', darkText: true },
      { name: 'Steel Slate', hex: '#5E6779', role: 'Secondary Body & Metadata Ink' },
    ],
    typographyNotes: [
      {
        family: 'Manrope',
        role: 'Primary Brand Display',
        sample:
          'Manrope pairs modern geometric proportion with tight visual contrast for high-converting agency headlines, KPI dashboards, and editorial CTAs.',
      },
    ],
    isFictional: false,
    isFeaturedHome: true,
  },
  {
    slug: 'dexs-admin-showcase',
    name: 'Dexs Digital Admin CMS',
    scopeLabel: 'React 19 · Role-Protected Agency CMS',
    overviewTitle: 'Modular back-office workspace managing leads, projects, insights, and storage assets.',
    overviewImageUrl: '/media/work/dexs-admin-thumb.webp',
    clientName: 'Dexs Digital',
    industry: 'Digital Agency & SaaS CMS',
    category: 'Web Development',
    discipline: 'Web Development',
    year: '2026',
    services: 'Admin Architecture, Supabase RLS Auth, Real-Time CMS & Media Pipeline',
    timeline: '2026 · Production Case Study',
    overview:
      'Modular administration dashboard built to oversee incoming leads, draft queues, project showcases, editorial insights, media galleries, and site-wide configuration from one workspace.',
    tone: 'visual-navy',
    mockupStyle: 'none',
    coverImageUrl: '/media/work/dexs-admin-thumb.webp',
    videoUrl: '/media/videos/dexs-admin-showcase-720p.mp4',
    preferVideoModal: false,
    liveUrl: null,
    repoUrl: null,
    stackKeys: ['react', 'typescript', 'tailwindcss', 'vite', 'supabase', 'postgresql'],
    galleryImages: [],
    metrics: [
      {
        label: 'Admin Modules',
        value: '7 Workspaces',
        detail: 'Overview, Leads, Projects, Insights, Pages, Media & Site Settings',
      },
      {
        label: 'Access & Security',
        value: 'Supabase RLS',
        detail: 'Verified admin_users allowlist with isolated lazy admin chunk',
      },
      {
        label: 'Workflow Utilities',
        value: 'CSV · PDF · WebP',
        detail: 'Lead pipeline export, print reports & client-side media optimizer',
      },
    ],
    brandPalette: [
      { name: 'Cobalt Signal', hex: '#245BDB', role: 'Primary Action Pills & Active Nav State' },
      { name: 'Deep Navy', hex: '#111827', role: 'Dashboard Headers & High-Contrast Text' },
      { name: 'Ice Workspace', hex: '#F3F6FA', role: 'Primary Back-Office Canvas', darkText: true },
      { name: 'Soft Periwinkle', hex: '#DCE7FF', role: 'Stat Badges & Highlight Pills', darkText: true },
      { name: 'Emerald Verified', hex: '#059669', role: 'Published State & Qualified Lead Status' },
    ],
    typographyNotes: [
      {
        family: 'Manrope',
        role: 'Primary Brand Display',
        sample:
          'Manrope pairs modern geometric proportion with tight visual contrast for high-converting agency headlines, KPI dashboards, and editorial CTAs.',
      },
    ],
    isFictional: false,
    isFeaturedHome: true,
  },
]

export const TERRANTH_WEB_DEV_PROJECT: Project = {
  slug: 'terranth-spatial-atelier',
  name: 'TERRANTH Spatial Atelier',
  scopeLabel: 'Next.js 16 · Interactive Circadian Web App',
  overviewTitle: 'Designing an editorial spatial atelier for living light and monolithic craft.',
  overviewImageUrl: '/media/work/terranth-lab-overview.webp',
  clientName: 'TERRANTH Atelier',
  industry: 'Spatial Architecture & Interior Craft',
  category: 'Web Development',
  discipline: 'Web Development',
  year: '2026',
  services: 'Next.js 16 App Router, Tailwind v4 UI, Interactive Circadian Engine',
  timeline: '2026 · Full-Stack Frontend Case Study',
  overview:
    'Built a tactile Next.js 16 & Tailwind v4 spatial architecture platform featuring a real-time 1900K–6400K circadian lighting lab, pulsing project hotspots, material moodboard sync, scope investment estimator, and PDF/TXT dossier export.',
  tone: 'visual-navy',
  mockupStyle: 'none',
  mockupFit: 'fill',
  coverImageUrl: '/media/work/terranth-hero.webp',
  liveUrl: null,
  repoUrl: null,
  stackKeys: ['nextjs', 'react', 'typescript', 'tailwindcss'],
  galleryImages: [],
  metrics: [
    {
      label: 'App Architecture',
      value: '7 Routes',
      detail: 'Home, Circadian Lab, Monographs, Materials, Estimator, Case Study & Dossier',
    },
    {
      label: 'Circadian Engine',
      value: '1900K–6400K',
      detail: '65–640 lx sinusoidal curve with 4 light circuits & 3 material channels',
    },
    {
      label: 'Responsive QA',
      value: '1440px–390px',
      detail: 'Calibrated across desktop monitors and DPR-2 zero-overflow mobile screens',
    },
  ],
  brandPalette: [
    { name: 'Void Charcoal', hex: '#121110', role: 'Primary Dark Canvas' },
    { name: 'Warm Bone', hex: '#F3EFEA', role: 'Primary Light Surface & Ink', darkText: true },
    { name: 'Terracotta', hex: '#C47857', role: 'Primary Accent & Interactions' },
    { name: 'Ambient Amber', hex: '#D8A47F', role: 'Kelvin Warmth Glow', darkText: true },
    { name: 'Muted Sand', hex: '#A89F95', role: 'Secondary Editorial Ink', darkText: true },
  ],
  typographyNotes: [
    {
      family: 'Cormorant Garamond',
      role: 'Primary Editorial Display',
      sample:
        'Cormorant Garamond brings sculptural editorial rhythm and poetic warmth across architectural headlines, monographs, and tactile studio storytelling.',
    },
  ],
  isFictional: false,
  isFeaturedHome: true,
}

export const KEMNAKER_LMS_PROJECT: Project = {
  slug: 'kemnaker-maganghub-lms',
  name: 'MagangHub Training Portal LMS',
  scopeLabel: 'React · TypeScript · Ministry LMS Web App',
  overviewTitle:
    'Structured apprenticeship training, module tracking, and certification portal for Kementerian Ketenagakerjaan RI.',
  overviewImageUrl: '/media/work/maganghub-lms-learning.webp',
  clientName: 'Kementerian Ketenagakerjaan RI',
  industry: 'Government EdTech & National Apprenticeship',
  category: 'Web Development',
  discipline: 'Web Development',
  year: '2026',
  services: 'UI/UX System, Frontend Engineering, Interactive LMS Analytics',
  timeline: 'Nov 2025 – Aug 2026',
  overview:
    'Designed and built the frontend experience for Kementerian Ketenagakerjaan RI MagangHub Training Portal, uniting participant progress analytics, video learning modules, program selection, interactive quizzes, and automated PDF certificate unlocking in one responsive workspace.',
  tone: 'visual-blue',
  mockupStyle: 'none',
  mockupFit: 'fill',
  coverImageUrl: '/media/work/maganghub-lms-hero.webp',
  liveUrl: null,
  repoUrl: null,
  stackKeys: ['react', 'typescript', 'tailwindcss', 'vite', 'figma'],
  galleryImages: [],
  metrics: [
    {
      label: 'Portal Architecture',
      value: '7+ Views',
      detail: 'Dashboard, Training Programs, Learning Player, Certificates, Profile, Admin & Auth',
    },
    {
      label: 'Data & Analytics UI',
      value: 'Progress & Charts',
      detail: '5-module SVG donut chart, weekly study bar log & streak tracker',
    },
    {
      label: 'Responsive QA',
      value: '1440px–390px',
      detail: 'Slide-out mobile drawer and single-column card layout with zero overflow',
    },
  ],
  brandPalette: [
    { name: 'Ministry Navy', hex: '#172A46', role: 'Primary Headings, Lattice Mark & Typography Ink' },
    { name: 'Portal Cobalt', hex: '#2563EB', role: 'Primary Action Buttons, Active States & Charts' },
    { name: 'Slate Canvas', hex: '#F8FAFC', role: 'Clean Dashboard Surface Canvas', darkText: true },
    { name: 'Sky Ring Blue', hex: '#93C5FD', role: 'Module Progress Rings & Subtle Highlights', darkText: true },
    { name: 'Cool Mist Line', hex: '#E2E8F0', role: 'Card Borders & Metric Grid Dividers', darkText: true },
  ],
  typographyNotes: [
    {
      family: 'Inter',
      role: 'Primary UI Typeface',
      sample:
        'Inter delivers neutral, structured readability across participant course modules, progress charts, certification tables, and multi-tab profiles.',
    },
  ],
  isFictional: false,
  isFeaturedHome: true,
}

export const FITLIFESTYLE_WEB_DEV_PROJECT: Project = {
  slug: 'fitlifestyle-health-studio',
  name: 'FitLifestyle Health & Telemetry',
  scopeLabel: 'Next.js · Smartwatch Telemetry & Health Studio',
  overviewTitle:
    'Unifying smartwatch biometrics, Karvonen heart zones, macro timing, and clinical training protocols.',
  overviewImageUrl: '/media/work/fitlifestyle-home-overview.webp',
  clientName: 'FitLifestyle Studio',
  industry: 'Digital Health, Fitness & Wearable Telemetry',
  category: 'Web Development',
  discipline: 'Web Development',
  year: '2026',
  services: 'Next.js UI Architecture, Biometric Calculators, Local-First State & Interactive Journal',
  timeline: '2026 · Interactive Product Showcase',
  overview:
    'Designed and engineered a local-first Next.js & TypeScript health telemetry platform pairing an aero smartwatch home hub and 5-pillar clinical platform page with live Rest/Zone 2/HIIT/Sleep dashboards, Mifflin-St Jeor TDEE planner, Karvonen HRR zone scrubber, GPS route simulator, and 9 actionable training protocol articles.',
  tone: 'visual-blue',
  mockupStyle: 'none',
  mockupFit: 'fill',
  coverImageUrl: '/media/work/fitlifestyle-hero.webp',
  liveUrl: null,
  repoUrl: null,
  stackKeys: ['nextjs', 'react', 'typescript', 'tailwindcss'],
  galleryImages: [],
  metrics: [
    {
      label: 'Interactive Modules',
      value: '4 Studio Tabs',
      detail: 'Overview Vitals, TDEE Nutrition Dial, Karvonen Cardio GPS & Watch Sync Log',
    },
    {
      label: 'Clinical Equations',
      value: 'Mifflin + HRR',
      detail: 'Live BMR/TDEE macros plus Tanaka max-HR & Karvonen heart rate zone spectrum',
    },
    {
      label: 'Protocol Library',
      value: '9 Guides',
      detail: 'Filterable Fitness, Nutrition & Cardio guides syncing directly to Daily Plan',
    },
  ],
  brandPalette: [
    { name: 'Aero Cobalt', hex: '#1B6BFF', role: 'Primary Telemetry Accent & Active States' },
    { name: 'Deep Clinical Navy', hex: '#0F2443', role: 'Primary Typography & Dark Contrast Anchors' },
    { name: 'Clinical Canvas', hex: '#F3F5F9', role: 'Primary Light App Surface', darkText: true },
    { name: 'Optimal Emerald', hex: '#059669', role: 'Zone Optimal & Recovery Status Indicators' },
    { name: 'Threshold Rose', hex: '#E11D48', role: 'VO2 Peak & High-Intensity Alert Accents' },
  ],
  typographyNotes: [
    {
      family: 'Inter',
      role: 'Primary Sans-Serif',
      sample:
        'Inter is a clean, Clinical-grade sans-serif engineered for high legibility across biometric readouts, macro tables, and smartwatch telemetry screens.',
    },
  ],
  isFictional: false,
  isFeaturedHome: true,
}

export const TEMPORARY_WEB_DEV_PROJECTS: Project[] = [
  FITLIFESTYLE_WEB_DEV_PROJECT,
  TERRANTH_WEB_DEV_PROJECT,
  KEMNAKER_LMS_PROJECT,
  TEMPORARY_WEB_DEV_VIDEO_PROJECTS[0],
  TEMPORARY_WEB_DEV_VIDEO_PROJECTS[1],
]

export const TEMPORARY_WEB_DEV_VIDEO_PROJECT: Project = TEMPORARY_WEB_DEV_VIDEO_PROJECTS[0]

export const PROJECTS: Project[] = [
  {
    slug: 'kinetik-design-system',
    name: 'Kinetik Design System',
    scopeLabel: 'UI/UX & Design System',
    overviewTitle: 'Modular multi-brand component library crafted for clarity and speed.',
    overviewImageUrl: '/work/placeholders/design-placeholder.svg',
    clientName: 'Kinetik Studio (Dummy)',
    industry: 'SaaS & Product Design',
    category: 'Digital Experience',
    discipline: 'Design',
    year: '2026',
    services: 'UI/UX Design, Design Tokens, Interactive Prototyping',
    timeline: '6 Weeks · Concept Showcase',
    overview:
      'A minimalist design token architecture and responsive component system uniting editorial typography with accessible product workflows.',
    tone: 'visual-blue',
    mockupStyle: 'none',
    coverImageUrl: '/work/placeholders/design-placeholder.svg',
    liveUrl: null,
    repoUrl: null,
    stackKeys: ['figma', 'framer', 'tailwindcss', 'illustrator'],
    galleryImages: [],
    metrics: [
      { label: 'Design Tokens', value: '140+', detail: 'Semantic color, spacing, and typography primitives' },
      { label: 'UI Components', value: '48 Blocks', detail: 'Responsive Figma & code-ready variants' },
      { label: 'Handoff Speed', value: '2.5x Faster', detail: 'Consistent naming parity between Figma and CSS' },
    ],
    isFictional: true,
    isFeaturedHome: true,
  },
  {
    slug: 'karyaflow-workspace',
    name: 'KaryaFlow Workspace',
    scopeLabel: 'Full-Stack Web App',
    overviewTitle: 'Built so teams and clients collaborate without scattered spreadsheets.',
    overviewImageUrl: '/work/placeholders/web-placeholder.svg',
    clientName: 'KaryaFlow Software (Dummy)',
    industry: 'B2B SaaS',
    category: 'Web Development',
    discipline: 'Web Development',
    year: '2026',
    services: 'Full-Stack Web App, Design System, Database Architecture',
    timeline: '8 Weeks · Concept Showcase',
    overview:
      'KaryaFlow replaces fragmented files spread across chats and emails so teams track project velocity, approvals, and billing in one clear workspace.',
    tone: 'visual-blue',
    mockupStyle: 'slate-macbook',
    coverImageUrl: '/work/placeholders/web-placeholder.svg',
    liveUrl: null,
    repoUrl: null,
    stackKeys: ['react', 'typescript', 'tailwindcss', 'vite', 'supabase', 'postgresql'],
    galleryImages: [],
    metrics: [
      { label: 'Onboarding Flow', value: '3x Faster', detail: 'Guided workspace creation to live client board' },
      { label: 'Performance', value: '99/100', detail: 'Fast loading experience across phones and laptops' },
      { label: 'Self-Serve CMS', value: '100% Editable', detail: 'Manage pages and deliverables without coding' },
    ],
    isFictional: true,
    isFeaturedHome: true,
  },
  {
    slug: 'bogor-editorial-portraits',
    name: 'Bogor Editorial Portraits',
    scopeLabel: 'Portrait & Art Direction',
    overviewTitle: 'Character-driven studio and natural-light portraits for founders and creatives.',
    overviewImageUrl: '/work/placeholders/photo-placeholder.svg',
    clientName: 'Personal Series (Dummy)',
    industry: 'Editorial Photography',
    category: 'Digital Experience',
    discipline: 'Photography',
    year: '2026',
    services: 'Portrait Photography, Lighting Direction, Color Grading',
    timeline: 'Ongoing Series · 2026',
    overview:
      'An intimate portrait series balancing crisp studio framing and soft window light to capture authentic expressions without heavy retouching.',
    tone: 'visual-cream',
    mockupStyle: 'none',
    coverImageUrl: '/work/placeholders/photo-placeholder.svg',
    liveUrl: null,
    repoUrl: null,
    stackKeys: ['photoshop', 'figma'],
    galleryImages: [],
    metrics: [
      { label: 'Optics Used', value: '50mm & 85mm', detail: 'Fast prime lenses for shallow editorial depth' },
      { label: 'Color Profile', value: 'Natural Tone', detail: 'Custom Lightroom & Photoshop filmic calibration' },
      { label: 'Final Frames', value: '42 Selects', detail: 'Curated high-resolution editorial deliverables' },
    ],
    isFictional: true,
    isFeaturedHome: true,
  },
  {
    slug: 'selaras-interactive-web',
    name: 'Selaras Interactive Platform',
    scopeLabel: 'Interactive Web & CMS',
    overviewTitle: 'Sub-second marketing platform engineered with React and Supabase RLS.',
    overviewImageUrl: '/work/placeholders/web-placeholder.svg',
    clientName: 'Selaras Digital (Dummy)',
    industry: 'Creative Technology',
    category: 'Web Development',
    discipline: 'Web Development',
    year: '2025',
    services: 'React Architecture, Responsive Engineering, Custom Admin CMS',
    timeline: '6 Weeks · Concept Showcase',
    overview:
      'A lightweight, mobile-first portfolio and publication platform pairing fluid micro-interactions with an integrated WebP image optimizer.',
    tone: 'visual-navy',
    mockupStyle: 'none',
    coverImageUrl: '/work/placeholders/web-placeholder.svg',
    liveUrl: null,
    repoUrl: null,
    stackKeys: ['nextjs', 'typescript', 'tailwindcss', 'vercel', 'git'],
    galleryImages: [],
    metrics: [
      { label: 'Core Web Vitals', value: '0.7s LCP', detail: 'Route-split bundles with WebP asset compression' },
      { label: 'Accessibility', value: 'WCAG AA', detail: 'Full keyboard navigation and reduced-motion support' },
      { label: 'Asset Weight', value: '< 70 KB', detail: 'Client-side cropped & compressed media pipeline' },
    ],
    isFictional: true,
    isFeaturedHome: true,
  },
  {
    slug: 'nusa-brand-identity',
    name: 'Nusa Brand & Product UI',
    scopeLabel: 'Brand Identity & Web UI',
    overviewTitle: 'Cohesive editorial identity and conversion-focused web interface.',
    overviewImageUrl: '/work/placeholders/design-placeholder.svg',
    clientName: 'Nusa Collective (Dummy)',
    industry: 'Lifestyle & Digital Commerce',
    category: 'Digital Experience',
    discipline: 'Design',
    year: '2025',
    services: 'Visual Identity, Art Direction, Product Interface Design',
    timeline: '5 Weeks · Concept Showcase',
    overview:
      'Unifying typography, Swiss grid hierarchy, and clean product storytelling for a modern Indonesian digital lifestyle label.',
    tone: 'visual-violet',
    mockupStyle: 'none',
    coverImageUrl: '/work/placeholders/design-placeholder.svg',
    liveUrl: null,
    repoUrl: null,
    stackKeys: ['figma', 'illustrator', 'photoshop', 'webflow'],
    galleryImages: [],
    metrics: [
      { label: 'Visual Clarity', value: 'Grid System', detail: 'Strict 12-column editorial rhythm across viewports' },
      { label: 'Brand Kit', value: '32 Assets', detail: 'Wordmark, iconography, and social templates' },
      { label: 'Prototype Flow', value: '18 Screens', detail: 'End-to-end discovery to checkout interaction' },
    ],
    isFictional: true,
    isFeaturedHome: false,
  },
  {
    slug: 'quiet-spaces-visual-series',
    name: 'Quiet Spaces Studio Series',
    scopeLabel: 'Workspace & Architecture',
    overviewTitle: 'Documenting creative environments, light, and minimalist workspaces.',
    overviewImageUrl: '/work/placeholders/photo-placeholder.svg',
    clientName: 'Studio Archive (Dummy)',
    industry: 'Architectural & Documentary',
    category: 'Digital Experience',
    discipline: 'Photography',
    year: '2025',
    services: 'Location Photography, Documentary Framing, Post-Production',
    timeline: 'Visual Study · 2025',
    overview:
      'A visual documentation series exploring architectural geometry, everyday studio rituals, and natural morning light across creative workspaces.',
    tone: 'visual-cream',
    mockupStyle: 'none',
    coverImageUrl: '/work/placeholders/photo-placeholder.svg',
    liveUrl: null,
    repoUrl: null,
    stackKeys: ['photoshop', 'illustrator'],
    galleryImages: [],
    metrics: [
      { label: 'Focal Range', value: '24mm · f/2.8', detail: 'Wide architectural framing with clean verticals' },
      { label: 'Capture Format', value: 'RAW 14-bit', detail: 'Preserved highlight roll-off in mixed daylight' },
      { label: 'Curated Set', value: '28 Frames', detail: 'Consistent monochrome & warm neutral grading' },
    ],
    isFictional: true,
    isFeaturedHome: false,
  },
]

const MAGANGHUB_SOCIAL_SECTIONS: CaseStudySection[] = [
  {
    sectionKey: 'feed-carousel-system',
    sectionLabel: '04 / FEED & CAROUSEL SYSTEM',
    heading: 'Interactive Feed & Announcement Series',
    shortSummary: 'Multi-slide editorial carousels for nationwide reach',
    text: 'Designed multi-slide onboarding guides, Live QnA posters, briefing cards, and closing announcements tailored for high save and share rates across Indonesian apprenticeship participants.',
    deliverables: ['Carousel Slides', 'Event Announcements', 'Mobile Feed Previews'],
    galleryColumns: 4,
    images: [
      {
        url: '/media/work/maganghub-feed-01.webp',
        displayMode: 'natural',
        caption: 'AI Assistant MAGANGHUB · Presenter Demo',
      },
      {
        url: '/media/work/maganghub-feed-02.webp',
        displayMode: 'natural',
        caption: 'AI Assistant MAGANGHUB · 3D Robot Promo',
      },
      {
        url: '/media/work/maganghub-feed-03.webp',
        displayMode: 'natural',
        caption: 'Siap Menjadi Penyelenggara · Magang Nasional Batch 2',
      },
      {
        url: '/media/work/maganghub-feed-04.webp',
        displayMode: 'natural',
        caption: 'Larangan Bagi Penyelenggara · Compliance Guide',
      },
      {
        url: '/media/work/maganghub-feed-05.webp',
        displayMode: 'natural',
        caption: 'Final Briefing Pemagangan Nasional · Batch 3',
      },
      {
        url: '/media/work/maganghub-feed-06.webp',
        displayMode: 'natural',
        caption: 'Development of National Apprenticeship Program 2026',
      },
      {
        url: '/media/work/maganghub-feed-07.webp',
        displayMode: 'natural',
        caption: 'Penutupan Pemagangan Nasional · Batch 3',
      },
      {
        url: '/media/work/maganghub-feed-08.webp',
        displayMode: 'natural',
        caption: 'Live QnA Peserta Magang Bareng Profmen',
      },
      {
        url: '/media/work/maganghub-feed-09.webp',
        displayMode: 'natural',
        caption: 'Skillhub Guide · 03 Asesmen Diri',
      },
      {
        url: '/media/work/maganghub-feed-10.webp',
        displayMode: 'natural',
        caption: 'Skillhub Guide · 06 Pendaftaran Berhasil',
      },
      {
        url: '/media/work/maganghub-feed-11.webp',
        displayMode: 'natural',
        caption: 'Skillhub Guide · Proses Seleksi & Wawancara',
      },
      {
        url: '/media/work/maganghub-feed-12.webp',
        displayMode: 'natural',
        caption: 'Skillhub Pelatihan Vokasi Nasional 2026 · Batch 1',
      },
    ],
    isNotice: false,
  },
]

const CASE_STUDY_SECTIONS_BY_SLUG: Record<string, CaseStudySection[]> = {
  'fitlifestyle-health-studio': [
    {
      sectionKey: 'full-platform-page',
      sectionLabel: '03 / FULL PLATFORM PAGE',
      heading: 'Platform Architecture & Interactive Sensor Lab',
      shortSummary: '5 Orbital Pillars, optical HR lab & clinical FAQ flow',
      text: 'Structured the complete /platform experience from the 5 Telemetry Pillars orbital diagram and interactive Rest/Tempo/Sprint sensor switcher to toggleable meal windows, sports-medicine endorsement, clinical FAQ accordions, and weekly dispatch signup.',
      deliverables: ['5 Orbital Pillars', 'Rest / Tempo / Sprint Lab', 'Clinical Endorsement', 'Accordion FAQ'],
      images: [
        {
          url: '/media/work/fitlifestyle-platform-full.webp',
          displayMode: 'full-page',
          caption:
            'Full /platform flow: 5 Telemetry Pillars orbital diagram, live Rest/Tempo/Sprint sensor switcher, meal window toggles, clinical review & FAQ',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'flagship-mvp',
      sectionLabel: '04 / FLAGSHIP MVP (/dashboard)',
      heading: 'Daily Health Check & Smartwatch Studio',
      shortSummary: '4 Watch modes, Recovery Readiness & synced protocols',
      text: 'Engineered an interactive Apple Watch Ultra telemetry hub switching live between Rest, Zone 2, HIIT, and Sleep modes while streaming animated HRV/VO2/SpO2 curves, vascular saturation, daily watch protocols, and training sync schedules.',
      deliverables: ['4 Watch Modes', 'Recovery Readiness Chart', 'Vital Signs', 'Watch Protocols'],
      images: [
        {
          url: '/media/work/fitlifestyle-dashboard-mvp.webp',
          displayMode: 'natural',
          caption:
            'Smartwatch Studio Overview featuring live Watch Mode telemetry, HRV recovery curves, daily checklists & synced training schedule',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'core-features-journal',
      sectionLabel: '05 / CORE FEATURES & JOURNAL',
      heading: 'Health Journal, Nutrition Planner & Cardio GPS',
      shortSummary: 'Full-width protocol library plus 2-column metabolic & GPS tools',
      text: 'Connected a filterable 9-guide clinical Health Journal supporting direct Apply Protocol drawer synchronization with a live Mifflin-St Jeor TDEE nutrition planner and a Karvonen HRR Zone Spectrum paired with interactive GPS running routes.',
      deliverables: ['9 Clinical Protocols', 'TDEE & Meal Timeline', 'Karvonen HRR Scrubber', 'GPS Route Simulator'],
      images: [
        {
          url: '/media/work/fitlifestyle-journal.webp',
          displayMode: 'natural',
          caption:
            'Health Journal (/article): searchable library of 9 clinical guides with 6 full protocol cards per page and Apply Protocol drawer sync',
        },
        {
          url: '/media/work/fitlifestyle-nutrition.webp',
          displayMode: 'natural',
          caption:
            'Metabolic Dial & Fuel Timeline calculating Mifflin-St Jeor TDEE targets across 4 interactive meal slots',
        },
        {
          url: '/media/work/fitlifestyle-cardio.webp',
          displayMode: 'natural',
          caption:
            'Heart Zone Spectrum (Karvonen HRR) scrubber paired with interactive Topographic GPS running routes',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'mobile-architecture',
      sectionLabel: '06 / MOBILE ARCHITECTURE',
      heading: 'Zero-Overflow Handheld Experience',
      shortSummary: '390x844 DPR-2 responsive telemetry & bottom tab rail',
      text: 'Adapted the multi-panel smartwatch dashboard to 390x844 DPR-2 mobile screens with single-column biometric cards, Watch Mode segmented pills, and an ergonomic fixed bottom tab rail for thumb-first navigation.',
      deliverables: ['390x844 Mobile QA', 'Bottom Tab Rail', 'Responsive Telemetry'],
      images: [
        {
          url: '/media/work/fitlifestyle-mobile.webp',
          displayMode: 'mobile',
          caption:
            '390x844 DPR-2 responsive handheld layout preserving stacked vitals and ergonomic mobile navigation',
        },
      ],
      isNotice: false,
    },
  ],
  'web-dev-video-showcase': [
    {
      sectionKey: 'full-landing-page',
      sectionLabel: '03 / FULL LANDING PAGE',
      heading: 'Complete Home Experience',
      shortSummary: 'Uncropped 6-band agency growth showcase',
      text: 'Structured the complete agency landing experience from the Web Development & Performance Marketing hero carousel through brand positioning, interactive 5-column capability strips, client proof logos, agency snapshot, newsletter brief, and enterprise footer.',
      deliverables: ['Hero Switcher', 'Capability Accordion', 'Client Proof Grid', 'Growth Brief CTA'],
      images: [
        {
          url: '/media/work/dexs-home-full.webp',
          displayMode: 'full-page',
          caption:
            'Complete production homepage flow of dexsdigital.com from hero architecture to newsletter brief and agency footer',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'services-ecosystem',
      sectionLabel: '04 / SERVICES ARCHITECTURE',
      heading: 'Strategy, Websites & Paid Acquisition',
      shortSummary: 'Flexible Starter, Growth & Scale performance packages',
      text: 'Organized Web Development, Performance Marketing, SEO/GEO, and Creative Content offerings into scannable tiers connecting custom engineering (landing pages to ERP systems) directly with measurable acquisition funnels.',
      deliverables: ['Custom Websites & ERP', 'Paid Media Funnels', 'Conversion Copywriting'],
      images: [
        {
          url: '/media/work/dexs-services-overview.webp',
          displayMode: 'natural',
          caption: 'Performance Marketing collaboration tiers (Starter, Growth & Scale) customizable to client campaign targets and budgets',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'feature-highlights',
      sectionLabel: '05 / FEATURE HIGHLIGHTS',
      heading: 'Work, About, Insights & Lead Intake',
      shortSummary: '2x2 multi-page platform ecosystem without cropping',
      text: 'Built cohesive subpages across Work showcases, Studio About philosophy, long-form Insights articles, and direct consultation flows styled consistently with Deep Navy (#111827) and Cobalt Signal (#245BDB).',
      deliverables: ['Work Archive', 'Studio About', 'Editorial Insights', 'Direct Contact'],
      images: [
        {
          url: '/media/work/dexs-work.webp',
          displayMode: 'natural',
          caption: 'Work showcase hub designed for case studies and measurable campaign outputs',
        },
        {
          url: '/media/work/dexs-about.webp',
          displayMode: 'natural',
          caption: 'About Dexs Digital presenting integrated strategy, creative content, and paid growth teams',
        },
        {
          url: '/media/work/dexs-insights.webp',
          displayMode: 'natural',
          caption: 'Insights publication hub covering web conversion architecture and growth systems',
        },
        {
          url: '/media/work/dexs-contact.webp',
          displayMode: 'natural',
          caption: 'Direct consultation and lead capture flow built for high-intent B2B inquiries',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'mobile-architecture',
      sectionLabel: '06 / MOBILE ARCHITECTURE',
      heading: 'Zero-Overflow Responsive Mobile',
      shortSummary: '390x844 DPR-2 handheld experience',
      text: 'Calibrated responsive navigation, ID/EN language switcher, touch targets, and stacked capability cards for crisp mobile readability with zero horizontal scroll.',
      deliverables: ['390x844 Mobile QA', 'Bilingual ID/EN', 'Touch Navigation'],
      images: [
        {
          url: '/media/work/dexs-mobile-home.webp',
          displayMode: 'mobile',
          caption: '390x844 DPR-2 mobile responsive homepage layout with ID/EN switcher and conversion hero',
        },
      ],
      isNotice: false,
    },
  ],
  'dexs-admin-showcase': [
    {
      sectionKey: 'full-workspace',
      sectionLabel: '03 / FULL WORKSPACE',
      heading: 'Complete Dashboard Overview',
      shortSummary: 'Real-time KPI cards, lead pipeline & draft queue',
      text: 'Structured the core administrative Overview workspace combining real-time inquiry counters, lead status distribution bars, draft publishing queues, recent inbound briefs, and quick navigation shortcuts inside one clean canvas.',
      deliverables: ['KPI Cards', 'Lead Pipeline Bars', 'Draft Queue', 'Command Palette'],
      images: [
        {
          url: '/media/work/dexs-admin-overview-full.webp',
          displayMode: 'full-page',
          caption:
            'Full vertical Overview workspace displaying inquiry counts, pipeline status distribution, pending drafts & quick module links',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'flagship-module',
      sectionLabel: '04 / FLAGSHIP MODULE (/admin/projects)',
      heading: 'Case Study & Portfolio Builder',
      shortSummary: 'Full CRUD manager for project showcases & case study stages',
      text: 'Engineered a dedicated Projects CMS interface supporting category segmentation, search and publication status filters, tech stack assignment, ordering, and multi-stage case study editing.',
      deliverables: ['Process Builder', 'Tech Stack Picker', 'Draft / Publish', 'Mockup Inspector'],
      images: [
        {
          url: '/media/work/dexs-admin-projects.webp',
          displayMode: 'natural',
          caption:
            'Projects CMS module managing portfolio showcase status, ordering, categories & dynamic stage content',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'core-workspaces',
      sectionLabel: '05 / CORE WORKSPACES',
      heading: 'Leads, Insights, Media Library & Settings',
      shortSummary: '2x2 integrated operations suite without cropping',
      text: 'Connected client lead triage and CSV/PDF reporting with an editorial Insights manager, Supabase Storage media browser, and global site configuration inside a consistent React + Tailwind back-office system.',
      deliverables: ['Leads & CSV/PDF', 'Insights Blog', 'Storage Browser', 'Site Config'],
      images: [
        {
          url: '/media/work/dexs-admin-leads.webp',
          displayMode: 'natural',
          caption: 'Leads & Inquiries triage view with status filters, internal notes & CSV/PDF export',
        },
        {
          url: '/media/work/dexs-admin-insights.webp',
          displayMode: 'natural',
          caption: 'Editorial Insights manager organizing draft/published articles & reading metadata',
        },
        {
          url: '/media/work/dexs-admin-media.webp',
          displayMode: 'natural',
          caption: 'Media Library connected to Supabase public Storage bucket for asset uploads & previews',
        },
        {
          url: '/media/work/dexs-admin-settings.webp',
          displayMode: 'natural',
          caption: 'Site Settings managing brand contacts, WhatsApp defaults, navigation & SEO robots flag',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'mobile-architecture',
      sectionLabel: '06 / MOBILE ARCHITECTURE',
      heading: 'Zero-Overflow Handheld Admin',
      shortSummary: '390x844 DPR-2 responsive navigation & mobile workspace',
      text: 'Calibrated the slide-out navigation drawer trigger, header search, inquiry notification bell, and stacked KPI cards for clean administration on 390x844 mobile screens.',
      deliverables: ['390x844 Mobile QA', 'Slide-Out Drawer', 'Notification Bell'],
      images: [
        {
          url: '/media/work/dexs-admin-mobile.webp',
          displayMode: 'mobile',
          caption: '390x844 DPR-2 responsive Admin view with collapsible sidebar drawer and mobile-ready controls',
        },
      ],
      isNotice: false,
    },
  ],
  'kemnaker-maganghub-lms': [
    {
      sectionKey: 'full-workspace',
      sectionLabel: '03 / FULL WORKSPACE',
      heading: 'Participant Dashboard Overview',
      shortSummary: '72% curriculum analytics, donut chart & weekly study log',
      text: 'Built a single-screen participant command center uniting Continue Learning playback cards, 72% curriculum progress telemetry, pending quiz & assignment deadlines, a 5-module SVG donut chart, Mon–Sun weekly study activity bars, and certificate readiness.',
      deliverables: ['Continue Learning', 'SVG Donut Ring', 'Weekly Study Log', 'Streak & Badges'],
      images: [
        {
          url: '/media/work/maganghub-lms-dashboard-full.webp',
          displayMode: 'full-page',
          caption:
            'Full vertical /participant/dashboard workspace showing curriculum progress, evaluation deadlines, module donut chart, weekly activity bar log & certificate status',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'flagship-module',
      sectionLabel: '04 / FLAGSHIP MODULE (/participant/learning)',
      heading: 'Course Player & Interactive Curriculum',
      shortSummary: 'Embedded lecture playback, discussion tabs & module tracker',
      text: 'Designed the interactive Learning Materials view combining an embedded course video player, completion gating before unlocking evaluation quizzes, structured Summary/Notes/Discussion tabs, and a collapsible accordion syllabus tracking 0/7 module items.',
      deliverables: ['Embedded Video Player', 'Summary & Discussion', 'Attachment Downloads', 'Module Checklist'],
      images: [
        {
          url: '/media/work/maganghub-lms-learning.webp',
          displayMode: 'natural',
          caption:
            'Learning Materials workspace combining embedded video lectures, module completion tracking, instructor notes, Q&A tabs & downloadable PDF/ZIP assets',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'core-workspaces',
      sectionLabel: '05 / CORE WORKSPACES',
      heading: 'Programs, Certificates, Profile & Admin Portal',
      shortSummary: '2x2 multi-role portal views without cropping',
      text: 'Extended the portal ecosystem across training scheme selection with enrollment lock rules, live printable certificate credential previews, a 6-tab participant CV profile, and an administrator analytics dashboard.',
      deliverables: ['Program Lock Flow', 'PDF Certificate Check', '6-Tab Profile CV', 'Admin Dashboard'],
      images: [
        {
          url: '/media/work/maganghub-lms-schemes.webp',
          displayMode: 'natural',
          caption: 'Training Programs directory with search filters and cohort enrollment lock flow',
        },
        {
          url: '/media/work/maganghub-lms-certificate.webp',
          displayMode: 'natural',
          caption: 'Program Certificate workspace with live credential zoom preview & quiz eligibility checklist',
        },
        {
          url: '/media/work/maganghub-lms-profile.webp',
          displayMode: 'natural',
          caption: '6-tab Participant Profile organizing bio, education, work history, BNSP credentials & skills',
        },
        {
          url: '/media/work/maganghub-lms-admin.webp',
          displayMode: 'natural',
          caption: 'Admin MagangHub portal dashboard managing training paths, modules, participants & certificates',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'mobile-architecture',
      sectionLabel: '06 / MOBILE ARCHITECTURE',
      heading: 'Zero-Overflow Handheld Portal',
      shortSummary: '390x844 DPR-2 responsive navigation & stacked analytics',
      text: 'Adapted the sidebar into a responsive slide-out mobile drawer trigger and stacked analytics cards at 390x844 DPR-2 viewports so participants complete lessons and check quiz deadlines seamlessly from mobile devices.',
      deliverables: ['390x844 Mobile QA', 'Slide-Out Drawer', 'Compact Progress'],
      images: [
        {
          url: '/media/work/maganghub-lms-mobile.webp',
          displayMode: 'mobile',
          caption:
            '390x844 DPR-2 mobile responsive layout featuring slide-out navigation drawer trigger and stacked analytics cards',
        },
      ],
      isNotice: false,
    },
  ],
  'terranth-spatial-atelier': [
    {
      sectionKey: 'full-landing-page',
      sectionLabel: '03 / FULL LANDING PAGE',
      heading: 'Complete Home Experience',
      shortSummary: 'Uncropped 6-band editorial home showcase',
      text: 'Engineered a 6-band editorial homepage flow (Hero, Studio Philosophy, Selected Works, Materiality Strip, 4-Phase Process, and Footer) pairing Syne display, Cormorant Garamond serif, Plus Jakarta Sans UI, and JetBrains Mono telemetry.',
      deliverables: ['Next.js 16 App Router', '6-Band Editorial Flow', '4-Voice Typography'],
      images: [
        {
          url: '/media/work/terranth-home-full.webp',
          displayMode: 'full-page',
          caption:
            'Full vertical home flow: Giant Layered Hero, Studio Philosophy, Selected Works, Materiality Strip, 4-Phase Process & Editorial Footer',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'flagship-mvp',
      sectionLabel: '04 / FLAGSHIP MVP (/lab)',
      heading: 'Circadian Light & Material Lab',
      shortSummary: 'Real-time 1900K–6400K calibrator & surface swapper',
      text: 'Built a real-time solar arc scrubber (06:00–23:00) with 5 diurnal presets (from 07:00 Crisp Morning to 22:30 Quiet Nocturne), 4 independent architectural light circuit toggles, and a 3-channel wall/timber/textile swap synced via TerranthContext.',
      deliverables: ['1900K–6400K Scrubber', '4 Light Circuits', 'TerranthContext Sync'],
      images: [
        {
          url: '/media/work/terranth-lab-overview.webp',
          displayMode: 'natural',
          caption:
            'Interactive /lab workspace: real-time 1900K–6400K circadian calibrator, 4 light circuit toggles & 3-channel surface swapper',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'feature-highlights',
      sectionLabel: '05 / FEATURE HIGHLIGHTS',
      heading: 'Monographs, Materials, Estimator & Consultation',
      shortSummary: '2x2 interactive module grid without cropping',
      text: 'Connected pulsing architectural project hotspots and before/after craft sliders with searchable material archive pinning, a real-time 60–1,200 m2 scope investment estimator, and auto-synced consultation dossiers supporting .TXT and .PDF export.',
      deliverables: ['Spatial Hotspots', 'Moodboard Pinning', 'Scope Estimator', 'PDF & TXT Export'],
      images: [
        {
          url: '/media/work/terranth-hotspots.webp',
          displayMode: 'natural',
          caption: 'Monograph interactive pulsing hotspots & raw-to-craft before/after slider',
        },
        {
          url: '/media/work/terranth-materials.webp',
          displayMode: 'natural',
          caption: 'Macro Material Archive with filters, search & Moodboard pinning',
        },
        {
          url: '/media/work/terranth-estimator.webp',
          displayMode: 'natural',
          caption: 'Real-time Scope & Investment Estimator across 60–1,200 m2',
        },
        {
          url: '/media/work/terranth-consultation.webp',
          displayMode: 'natural',
          caption: 'Auto-synced Atelier Dossier & consultation intake with TXT/PDF export',
        },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'mobile-architecture',
      sectionLabel: '06 / MOBILE ARCHITECTURE',
      heading: 'Zero-Overflow Handheld Experience',
      shortSummary: '390x844 DPR-2 responsive device showcase',
      text: 'Calibrated the floating pill navbar collapse, stacked material swatch trays, and touch-friendly lighting controls at 390x844 DPR-2 viewports to guarantee zero horizontal overflow alongside crisp custom print/PDF output.',
      deliverables: ['390x844 Mobile QA', 'Tailwind v4 Tokens', 'Print / Custom PDF'],
      images: [
        {
          url: '/media/work/terranth-mobile-lab.webp',
          displayMode: 'mobile',
          caption:
            '390x844 DPR-2 mobile responsive layout featuring collapsed glass pill nav and stacked circadian swatches',
        },
      ],
      isNotice: false,
    },
  ],
  'maganghub-social-media-1': MAGANGHUB_SOCIAL_SECTIONS,
  'asinan-sedap-social-media': [
    {
      sectionKey: 'feed-carousel-system',
      sectionLabel: '04 / FEED & CAROUSEL SYSTEM',
      heading: 'Culinary Storytelling & Daily Feed Series',
      shortSummary: '15 cohesive F&B creatives balancing local culture and GoFood conversion',
      text: 'Structured 15 standalone feed posts for @asinansedapgedungdalam using bold typography, relatable daily prompts, Bogor cultural references, and clean product photography tailored for Instagram engagement.',
      deliverables: ['15 Feed Posts', 'F&B Art Direction', 'GoFood Funnel Hooks'],
      galleryColumns: 4,
      images: [
        {
          url: '/media/work/asinan-sedap-feed-01.webp',
          displayMode: 'natural',
          caption: 'Alokasi Gaji Tiap Bulan · Culinary Budget Breakdown',
        },
        {
          url: '/media/work/asinan-sedap-feed-02.webp',
          displayMode: 'natural',
          caption: 'Pengen Yang Seger? · Asinan Campur Hook',
        },
        {
          url: '/media/work/asinan-sedap-feed-03.webp',
          displayMode: 'natural',
          caption: 'Update Status: Pengen Asinan · Interactive Pill Card',
        },
        {
          url: '/media/work/asinan-sedap-feed-04.webp',
          displayMode: 'natural',
          caption: 'Kenapa Lagu Lama Selalu Bawa Kenangan? · Nostalgic Reel',
        },
        {
          url: '/media/work/asinan-sedap-feed-05.webp',
          displayMode: 'natural',
          caption: 'Sedia Asinan Sebelum Hujan · Rainy Day Craving',
        },
        {
          url: '/media/work/asinan-sedap-feed-06.webp',
          displayMode: 'natural',
          caption: 'Hal Kecil Yang Dulu Bikin Bahagia · Family Table Series',
        },
        {
          url: '/media/work/asinan-sedap-feed-07.webp',
          displayMode: 'natural',
          caption: 'Kota Bogor Liburan Paling Lengkap · Wisata & Culinary Puzzle',
        },
        {
          url: '/media/work/asinan-sedap-feed-08.webp',
          displayMode: 'natural',
          caption: 'Niatnya Mau Tidur, Malah Scroll Sampai Pagi · Late-Night Hook',
        },
        {
          url: '/media/work/asinan-sedap-feed-09.webp',
          displayMode: 'natural',
          caption: 'Mager Keluar Rumah? · GoFood Convenience & Tote Mockup',
        },
        {
          url: '/media/work/asinan-sedap-feed-10.webp',
          displayMode: 'natural',
          caption: 'Fakta Menarik Tugu Kujang · Bogor Landmark Trivia',
        },
        {
          url: '/media/work/asinan-sedap-feed-11.webp',
          displayMode: 'natural',
          caption: 'POV: Besok Hari Senin · Workplace Engagement Meme',
        },
        {
          url: '/media/work/asinan-sedap-feed-12.webp',
          displayMode: 'natural',
          caption: 'Kesenjangan Sosial · Dialogue Humor & Product Bowl',
        },
        {
          url: '/media/work/asinan-sedap-feed-13.webp',
          displayMode: 'natural',
          caption: 'Rebahan di Rumah vs Jalan-Jalan ke Alam · Poll Visual',
        },
        {
          url: '/media/work/asinan-sedap-feed-14.webp',
          displayMode: 'natural',
          caption: 'Gaada Waktu Lagi · Time-Urgency Cat Craving Card',
        },
        {
          url: '/media/work/asinan-sedap-feed-15.webp',
          displayMode: 'natural',
          caption: 'Fresh Mood! · Asinan Gedung Dalam Red Locker Reveal',
        },
      ],
      isNotice: false,
    },
  ],
  'dexs-social-media': [
    {
      sectionKey: 'feed-carousel-system',
      sectionLabel: '04 / FEED & CAROUSEL SYSTEM',
      heading: 'Performance Agency Campaign Series',
      shortSummary: '14 B2B visual essays, comparisons, and seasonal acquisition hooks',
      text: 'Designed 14 agency Instagram creatives for Dexs Digital Solution combining bold editorial typography, metaphor graphics, SEO vs Google Ads comparisons, and consistent brand attribution frames.',
      deliverables: ['14 Feed Posts', 'B2B Visual Metaphors', 'Conversion Messaging'],
      galleryColumns: 4,
      images: [
        {
          url: '/media/work/dexs-feed-01.webp',
          displayMode: 'natural',
          caption: 'Your 2027 Marketing Plan Starts Now · Editorial Pin Note',
        },
        {
          url: '/media/work/dexs-feed-02.webp',
          displayMode: 'natural',
          caption: 'Be The Answer When They Search · Google Ads Search Benefit',
        },
        {
          url: '/media/work/dexs-feed-03.webp',
          displayMode: 'natural',
          caption: "What's on Your Business's Christmas Wishlist? · Seasonal Lead Hooks",
        },
        {
          url: '/media/work/dexs-feed-04.webp',
          displayMode: 'natural',
          caption: 'Even Santa Needs a Content Calendar · Holiday Content Planning',
        },
        {
          url: '/media/work/dexs-feed-05.webp',
          displayMode: 'natural',
          caption: 'POV: First Monday of 2027 · Workplace Checklist Engagement',
        },
        {
          url: '/media/work/dexs-feed-06.webp',
          displayMode: 'natural',
          caption: 'Website Loading... 3 Seconds Later: Tab Closed · Page Speed Awareness',
        },
        {
          url: '/media/work/dexs-feed-07.webp',
          displayMode: 'natural',
          caption: 'The Year Is Still New So Are Your Opportunities · 3D Puzzle Key',
        },
        {
          url: '/media/work/dexs-feed-08.webp',
          displayMode: 'natural',
          caption: 'Looks Perfect on Desktop, Then You Open It on Mobile · Responsive Web',
        },
        {
          url: '/media/work/dexs-feed-09.webp',
          displayMode: 'natural',
          caption: 'SEO vs Google Ads: Which Team Are You? · Side-by-Side Comparison',
        },
        {
          url: '/media/work/dexs-feed-10.webp',
          displayMode: 'natural',
          caption: 'Stop Posting Without a Strategy · Traffic Light Content Framework',
        },
        {
          url: '/media/work/dexs-feed-11.webp',
          displayMode: 'natural',
          caption: 'Make Your Next Move · Chess Strategy & Pain-Point Poll',
        },
        {
          url: '/media/work/dexs-feed-12.webp',
          displayMode: 'natural',
          caption: 'The Wrong Trend Can Trap Your Brand · Content Strategy Warning',
        },
        {
          url: '/media/work/dexs-feed-13.webp',
          displayMode: 'natural',
          caption: "Whenever There's a Task, AI Is the First Thing We Turn To · Direction Hook",
        },
        {
          url: '/media/work/dexs-feed-14.webp',
          displayMode: 'natural',
          caption: 'Build Your Online Presence, One Step at a Time · SEO Brick Metaphor',
        },
      ],
      isNotice: false,
    },
  ],
  'kinetik-design-system': [
    {
      sectionKey: 'research',
      sectionLabel: '03 / DISCOVERY',
      heading: 'UI Audit & Token Architecture',
      shortSummary: 'Mapping typography, spacing & color scales',
      text: 'Audited fragmented interface screens and unified them into a strict semantic token hierarchy supporting light surfaces and crisp contrast.',
      deliverables: ['Token Inventory', 'Type Scale', 'Contrast Audit'],
      images: [{ url: '/work/placeholders/design-placeholder.svg', caption: 'Primary landing hierarchy and hero visual rhythm' }],
      isNotice: false,
    },
    {
      sectionKey: 'system',
      sectionLabel: '04 / DESIGN SYSTEM',
      heading: 'Modular Component Library',
      shortSummary: 'Accessible cards, pills & navigation patterns',
      text: 'Designed reusable Bento cards, interactive tabs, and responsive navigation rails built to scale across marketing and web app surfaces.',
      deliverables: ['Figma Library', 'Auto-Layout Grid', 'State Variants'],
      images: [{ url: '/work/placeholders/design-placeholder.svg', caption: 'Service discipline switcher and structured cards' }],
      isNotice: false,
    },
    {
      sectionKey: 'handoff',
      sectionLabel: '05 / HANDOFF',
      heading: 'Engineering Parity & Specs',
      shortSummary: 'Direct Tailwind v4 token alignment',
      text: 'Documented spacing, border radii, and responsive breakpoints directly matching Tailwind CSS v4 tokens for frictionless implementation.',
      deliverables: ['Design Specs', 'CSS Variables', 'QA Checklist'],
      images: [],
      isNotice: false,
    },
  ],
  'karyaflow-workspace': [
    {
      sectionKey: 'design',
      sectionLabel: '03 / DESIGN',
      heading: 'UI & UX Design',
      shortSummary: 'Clean user flows & visual screens',
      text: 'Designing a clean, modern layout so visitors immediately understand the product workflow and feel confident navigating on any device.',
      deliverables: ['Wireframes', 'Visual System', 'Mobile Preview'],
      images: [{ url: '/work/placeholders/web-placeholder.svg', caption: 'Unified workspace dashboard overview' }],
      isNotice: false,
    },
    {
      sectionKey: 'development',
      sectionLabel: '04 / DEVELOPMENT',
      heading: 'Development',
      shortSummary: 'Fast build & easy admin updates',
      text: 'Turning approved designs into a fast, responsive React & TypeScript web application backed by Supabase PostgreSQL and Row Level Security.',
      deliverables: ['Responsive Build', 'Admin Dashboard', 'Speed Optimization'],
      images: [{ url: '/work/placeholders/web-placeholder.svg', caption: 'Role-protected admin workspace and content controls' }],
      isNotice: false,
    },
    {
      sectionKey: 'testing-deploy',
      sectionLabel: '05 / LAUNCH',
      heading: 'Testing & Deploy',
      shortSummary: 'Cross-device QA & public launch',
      text: 'Checking every button, form, and mobile viewport thoroughly before shipping to production with clean metadata and SSL.',
      deliverables: ['Cross-Device QA', 'Domain & SSL', 'Live Launch'],
      images: [{ url: '/work/placeholders/web-placeholder.svg', caption: 'Validated lead intake and SEO metadata verification' }],
      isNotice: false,
    },
    {
      sectionKey: 'documentation',
      sectionLabel: '06 / HANDOVER',
      heading: 'Documentation & User Manual',
      shortSummary: 'Visual handbook for the team',
      text: 'Every project concludes with clear documentation so content updates and media uploads remain effortless without touching code.',
      deliverables: ['Project Docs', 'Visual User Manual', 'Team Handover'],
      images: [],
      isNotice: false,
    },
  ],
  'bogor-editorial-portraits': [
    {
      sectionKey: 'direction',
      sectionLabel: '03 / DIRECTION',
      heading: 'Creative Direction & Moodboard',
      shortSummary: 'Wardrobe, framing & natural light plan',
      text: 'Established a calm, minimalist visual language anchored by neutral backgrounds, clean wardrobe tones, and intentional negative space.',
      deliverables: ['Moodboard', 'Shot List', 'Lighting Plan'],
      images: [{ url: '/work/placeholders/photo-placeholder.svg', caption: 'Key editorial portrait in natural directional light' }],
      isNotice: false,
    },
    {
      sectionKey: 'session',
      sectionLabel: '04 / CAPTURE',
      heading: 'On-Location Portrait Session',
      shortSummary: 'Guided posing & candid expression',
      text: 'Directed relaxed portrait sessions using 50mm and 85mm primes to balance crisp facial detail with natural background separation.',
      deliverables: ['50mm & 85mm RAW', 'Tethered Review', 'Expression Selects'],
      images: [
        { url: '/work/placeholders/photo-placeholder.svg', caption: 'Studio portrait frame 01 · relaxed upright posture' },
        { url: '/work/placeholders/photo-placeholder.svg', caption: 'Studio portrait frame 02 · soft window side light' },
      ],
      isNotice: false,
    },
    {
      sectionKey: 'grading',
      sectionLabel: '05 / POST-PRODUCTION',
      heading: 'Color Grading & Curation',
      shortSummary: 'Consistent tonal balance & WebP delivery',
      text: 'Calibrated skin tones and subtle contrast across the full series while preserving natural texture for web and print usage.',
      deliverables: ['Color Profile', 'Retouching', 'WebP Archive'],
      images: [{ url: '/work/placeholders/photo-placeholder.svg', caption: 'Final color-graded series deliverable' }],
      isNotice: false,
    },
  ],
  'selaras-interactive-web': [
    {
      sectionKey: 'architecture',
      sectionLabel: '03 / ARCHITECTURE',
      heading: 'Frontend & Route Splitting',
      shortSummary: 'Lean bundles & responsive bento grids',
      text: 'Structured lazy-loaded routes and modular UI primitives to keep initial JavaScript lean and viewport transitions smooth.',
      deliverables: ['Route Splitting', 'Bento Layout', 'TypeScript Strict'],
      images: [{ url: '/work/placeholders/web-placeholder.svg', caption: 'Interactive module architecture and state flow' }],
      isNotice: false,
    },
    {
      sectionKey: 'responsive',
      sectionLabel: '04 / RESPONSIVE QA',
      heading: 'Mobile-First Verification',
      shortSummary: 'Zero overflow across 390px–1440px screens',
      text: 'Tested fluid typography, touch targets, and image aspect ratios across mobile and desktop viewports for consistent readability.',
      deliverables: ['390px Mobile QA', 'WebP Compression', 'Keyboard A11y'],
      images: [{ url: '/work/placeholders/web-placeholder.svg', caption: 'Responsive layout calibration across viewports' }],
      isNotice: false,
    },
  ],
  'nusa-brand-identity': [
    {
      sectionKey: 'identity',
      sectionLabel: '03 / IDENTITY',
      heading: 'Typography & Visual Grid',
      shortSummary: 'Editorial balance & minimal accents',
      text: 'Combined Manrope display headlines with Inter body text inside clean card grids to keep dense information effortless to scan.',
      deliverables: ['Type Hierarchy', 'Grid Rules', 'Color Palette'],
      images: [{ url: '/work/placeholders/design-placeholder.svg', caption: 'Case study archive grid exploration' }],
      isNotice: false,
    },
    {
      sectionKey: 'editorial',
      sectionLabel: '04 / PRODUCT UI',
      heading: 'Editorial Reading & Card Experience',
      shortSummary: 'Structured article & showcase layouts',
      text: 'Crafted calm article reading layouts and metadata pills designed to elevate long-form storytelling and product clarity.',
      deliverables: ['Reading Layout', 'Metadata Pills', 'UI Kit'],
      images: [{ url: '/work/placeholders/design-placeholder.svg', caption: 'Long-form reading interface and metadata framing' }],
      isNotice: false,
    },
  ],
  'quiet-spaces-visual-series': [
    {
      sectionKey: 'scouting',
      sectionLabel: '03 / VISUAL STUDY',
      heading: 'Light & Workspace Geometry',
      shortSummary: 'Observing morning light & clean lines',
      text: 'Mapped key studio angles during morning daylight hours to emphasize architectural lines, material textures, and workspace calm.',
      deliverables: ['Light Study', '24mm Wide Framing', 'Composition Notes'],
      images: [{ url: '/work/placeholders/photo-placeholder.svg', caption: 'Main studio workspace in balanced natural light' }],
      isNotice: false,
    },
    {
      sectionKey: 'sequence',
      sectionLabel: '04 / CURATION',
      heading: 'Contact Sheet & Sequencing',
      shortSummary: 'Cohesive narrative across 28 frames',
      text: 'Sequenced wide environmental shots alongside candid detail frames to tell a unified story of craft and quiet focus.',
      deliverables: ['Contact Sheet', 'Tonal Grading', 'Gallery Export'],
      images: [
        { url: '/work/placeholders/photo-placeholder.svg', caption: 'Environmental portrait inside studio frame' },
        { url: '/work/placeholders/photo-placeholder.svg', caption: 'Collaborative moment captured in natural light' },
        { url: '/work/placeholders/photo-placeholder.svg', caption: 'Closing frame of the workspace visual series' },
      ],
      isNotice: false,
    },
  ],
}

export function buildCaseStudySections(project: Project): CaseStudySection[] {
  const customSections = CASE_STUDY_SECTIONS_BY_SLUG[project.slug]
  if (customSections) {
    return customSections.map((section) => ({
      ...section,
      deliverables: section.deliverables ? [...section.deliverables] : [],
      images: section.images ? section.images.map((img) => ({ ...img })) : [],
    }))
  }

  return CASE_STUDY_SECTIONS_BY_SLUG['karyaflow-workspace'].map((section) => ({
    ...section,
    deliverables: section.deliverables ? [...section.deliverables] : [],
    images: [],
  }))
}
