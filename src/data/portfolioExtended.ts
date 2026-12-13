import { resolveProjectDiscipline } from '@/data/projects'
import type { Project, ProjectDiscipline, ProjectStackKey } from '@/types'

export interface DisciplineVisualPillar {
  code: string
  discipline: ProjectDiscipline
  title: string
  shortTag: string
  metric: string
  stackKeys: ProjectStackKey[]
}

export interface CameraGearItem {
  id: string
  name: string
  spec: string
  kind: 'camera' | 'lens' | 'aperture' | 'monitor'
}

export interface AboutHighlight {
  iconKey: 'clock' | 'layers' | 'map' | 'aperture'
  value: string
  label: string
}

export interface AboutSnapshot {
  headline: string
  tagline: string
  portraitUrl: string
  portraitCaption: string
  highlights: AboutHighlight[]
}

export interface ExperienceRow {
  period: string
  role: string
  place: string
  discipline: ProjectDiscipline
  stackKeys: ProjectStackKey[]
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
  portraitUrl: '/media/team/mahesa-alghifari.webp',
  portraitCaption: 'Mahesa Alghifari — Bogor, ID',
  highlights: [
    { iconKey: 'clock', value: '4+ Yrs', label: 'Experience' },
    { iconKey: 'layers', value: '24+', label: 'Projects' },
    { iconKey: 'map', value: 'Bogor, ID', label: 'Base' },
    { iconKey: 'aperture', value: '35mm', label: 'Prime' },
  ],
}

export const EXPERIENCE_ROWS: ExperienceRow[] = [
  {
    period: '2025 — Present',
    role: 'Lead Designer & Web Dev',
    place: 'Independent Studio',
    discipline: 'Design',
    stackKeys: ['figma', 'react', 'typescript'],
  },
  {
    period: '2024 — 2025',
    role: 'Frontend & Design Systems',
    place: 'Dexs Digital',
    discipline: 'Web Development',
    stackKeys: ['react', 'tailwindcss', 'supabase'],
  },
  {
    period: '2023 — 2024',
    role: 'Editorial & Portrait Photo',
    place: 'Jabodetabek Commissions',
    discipline: 'Photography',
    stackKeys: ['photoshop', 'illustrator'],
  },
  {
    period: '2022 — 2023',
    role: 'UI/UX & Interactive Web',
    place: 'Creative Practice',
    discipline: 'Design',
    stackKeys: ['figma', 'nextjs', 'framer'],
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
    stackKeys: ['figma', 'framer', 'illustrator', 'photoshop'],
  },
  {
    code: '02',
    discipline: 'Web Development',
    title: 'Web Engineering',
    shortTag: 'React & TypeScript',
    metric: '99 Perf Score',
    stackKeys: ['react', 'typescript', 'tailwindcss', 'nextjs', 'supabase', 'nodejs'],
  },
  {
    code: '03',
    discipline: 'Photography',
    title: 'Editorial Photo',
    shortTag: 'Portraits & Space',
    metric: '35mm / 85mm',
    stackKeys: ['photoshop', 'illustrator'],
  },
]

export const STACK_VISUAL_KEYS: ProjectStackKey[] = [
  'figma',
  'photoshop',
  'illustrator',
  'framer',
  'react',
  'typescript',
  'tailwindcss',
  'nextjs',
  'vite',
  'supabase',
  'nodejs',
  'postgresql',
  'git',
  'vercel',
]

export const CAMERA_GEAR_ITEMS: CameraGearItem[] = [
  { id: 'gear-01', name: 'Sony A7 IV', spec: '33MP Full Frame', kind: 'camera' },
  { id: 'gear-02', name: '35mm f/1.4 GM', spec: 'Story & Space', kind: 'lens' },
  { id: 'gear-03', name: '85mm f/1.8', spec: 'Portrait Prime', kind: 'aperture' },
  { id: 'gear-04', name: '50mm f/1.4', spec: 'Natural Light', kind: 'lens' },
  { id: 'gear-05', name: 'Lightroom', spec: 'Color Grade', kind: 'monitor' },
  { id: 'gear-06', name: 'Capture One', spec: 'Tethered RAW', kind: 'monitor' },
]

const CURATED_ORDER: ProjectDiscipline[] = ['Design', 'Web Development', 'Photography']

export function getVisibleWorkProjects(
  projects: Project[],
  filter: 'All' | ProjectDiscipline,
): Project[] {
  if (filter !== 'All') {
    return projects.filter((project) => resolveProjectDiscipline(project) === filter)
  }
  const picked: Project[] = []
  for (const discipline of CURATED_ORDER) {
    const match = projects.find((project) => resolveProjectDiscipline(project) === discipline)
    if (match) picked.push(match)
  }
  return picked.length > 0 ? picked : projects.slice(0, 3)
}
