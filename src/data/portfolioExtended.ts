import { resolveProjectDiscipline } from '@/data/projects'
import type { Project, ProjectDiscipline, ProjectStackKey } from '@/types'

export interface DisciplineVisualPillar {
  code: string
  discipline: ProjectDiscipline
  title: string
  shortTag: string
  metric: string
  focusNote: string
  deliverables: string[]
  stackKeys: ProjectStackKey[]
  toolLabels?: string[]
}

export interface AboutHighlight {
  value: string
  label: string
  note: string
}

export interface AboutSnapshot {
  headline: string
  tagline: string
  studioNote: string
  portraitUrl: string
  portraitCaption: string
  highlights: AboutHighlight[]
}

export interface ExperienceRow {
  period: string
  durationLabel: string
  spanPercent: number
  role: string
  place: string
  discipline: ProjectDiscipline
  summary: string
  outcome: string
}

export interface HighlightLine {
  tag: string
  discipline: ProjectDiscipline
  text: string
}

export interface HighlightStatements {
  manifesto: string
  lines: HighlightLine[]
}

export const ABOUT_SNAPSHOT: AboutSnapshot = {
  headline: 'Design. Code. Capture.',
  tagline: 'Bogor-based creative blending interfaces, code, and photography.',
  studioNote:
    'Working across interface systems, strict TypeScript frontends, and natural-light studio framing — without handoff gaps.',
  portraitUrl: '/media/team/mahesa-alghifari-cutout.png',
  portraitCaption: 'Mahesa Alghifari — Bogor, ID',
  highlights: [
    { value: '4+ Yrs', label: 'Practice', note: 'Product & Visual Craft' },
    { value: '24+', label: 'Launches', note: 'Shipped End-to-End' },
    { value: '6.59°S', label: 'Bogor, ID', note: 'GMT+7 · Remote Ready' },
    { value: '35mm', label: 'Prime', note: 'Natural Light Framing' },
  ],
}

export const EXPERIENCE_ROWS: ExperienceRow[] = [
  {
    period: '2025 — NOW',
    durationLabel: 'Current',
    spanPercent: 100,
    role: 'Lead Designer & Web Dev',
    place: 'Independent Studio · Bogor',
    discipline: 'Design',
    summary:
      'Leading end-to-end digital product architecture from semantic Figma token libraries to strict React & TypeScript production builds.',
    outcome: 'Architecture, Figma systems & production React delivery',
  },
  {
    period: '2024 — 2025',
    durationLabel: '1.5 Yrs',
    spanPercent: 82,
    role: 'Frontend & Design Systems',
    place: 'Dexs Digital',
    discipline: 'Web Development',
    summary:
      'Engineered reusable UI systems, Supabase Row Level Security CMS dashboards, and automated WebP asset optimization pipelines.',
    outcome: 'Modular UI libraries, CMS workflows & WebP optimization',
  },
  {
    period: '2023 — 2024',
    durationLabel: '1 Yr',
    spanPercent: 64,
    role: 'Editorial & Portrait Photo',
    place: 'Jabodetabek Commissions',
    discipline: 'Photography',
    summary:
      'Directed natural-light founder portraits and architectural workspace series with calibrated Lightroom & filmic tonal grading.',
    outcome: 'Founder portraits, spatial studies & filmic color grading',
  },
  {
    period: '2022 — 2023',
    durationLabel: '1 Yr',
    spanPercent: 48,
    role: 'UI/UX & Interactive Web',
    place: 'Creative Practice',
    discipline: 'Design',
    summary:
      'Crafted Swiss-grid editorial websites, accessible keyboard interactions, and clean brand identities for emerging teams.',
    outcome: 'Swiss editorial grids & responsive landing systems',
  },
]

export const HIGHLIGHT_STATEMENTS: HighlightStatements = {
  manifesto:
    'Design sharpens the message. Code delivers the speed. Photography freezes the truth.',
  lines: [
    {
      tag: '01',
      discipline: 'Design',
      text: 'Clarity first — every pixel earns its place.',
    },
    {
      tag: '02',
      discipline: 'Web Development',
      text: 'Fast by default — built for real-world performance.',
    },
    {
      tag: '03',
      discipline: 'Photography',
      text: 'Honest framing — light, contrast, and human presence.',
    },
  ],
}

export const DISCIPLINE_PILLARS: DisciplineVisualPillar[] = [
  {
    code: '01',
    discipline: 'Design',
    title: 'UI/UX & Brand',
    shortTag: 'Tokens & Swiss Grids',
    metric: '48+ UI Kits',
    focusNote: 'Strict typographic rhythm, modular spacing scales & crisp visual systems.',
    deliverables: ['Design Tokens', 'Editorial UI', 'Figma Systems', 'Art Direction'],
    stackKeys: ['figma', 'framer', 'webflow', 'photoshop', 'illustrator'],
  },
  {
    code: '02',
    discipline: 'Web Development',
    title: 'Web Engineering',
    shortTag: 'React & TypeScript',
    metric: '99 Perf Score',
    focusNote: 'Zero-bloat React interfaces wired cleanly to Supabase, auth & edge deploys.',
    deliverables: ['TypeScript SPA', 'Tailwind Systems', 'Supabase RLS', 'Performance QA'],
    stackKeys: [
      'react',
      'typescript',
      'nextjs',
      'tailwindcss',
      'vite',
      'nodejs',
      'supabase',
      'postgresql',
      'git',
      'vercel',
    ],
  },
  {
    code: '03',
    discipline: 'Photography',
    title: 'Editorial Photo',
    shortTag: 'Portraits & Space',
    metric: 'Light & Tone',
    focusNote: 'Unforced human expression shaped by natural window light & calibrated grading.',
    deliverables: ['Founder Portraits', 'Studio Studies', 'Light Direction', 'Tonal Grading'],
    stackKeys: ['photoshop', 'illustrator'],
    toolLabels: ['Lightroom Classic', 'Capture One', 'Color Grading'],
  },
]

const CURATED_ORDER: ProjectDiscipline[] = ['Design', 'Web Development', 'Photography']

export function getVisibleWorkProjects(
  projects: Project[],
  filter: 'All' | ProjectDiscipline,
  curatedCount = 4,
): Project[] {
  if (filter !== 'All') {
    return projects.filter((project) => resolveProjectDiscipline(project) === filter)
  }
  const picked: Project[] = []
  for (const discipline of CURATED_ORDER) {
    const match = projects.find((project) => resolveProjectDiscipline(project) === discipline)
    if (match) picked.push(match)
  }
  for (const project of projects) {
    if (picked.length >= curatedCount) break
    if (!picked.some((item) => item.slug === project.slug)) {
      picked.push(project)
    }
  }
  return picked.length > 0 ? picked.slice(0, curatedCount) : projects.slice(0, curatedCount)
}
