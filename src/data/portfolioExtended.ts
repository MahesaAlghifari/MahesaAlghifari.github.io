import type { ProjectDiscipline, ProjectStackKey } from '@/types'

export interface DisciplineVisualPillar {
  code: string
  discipline: ProjectDiscipline
  title: string
  shortTag: string
  metric: string
  stackKeys: ProjectStackKey[]
}

export interface ProcessVisualStep {
  step: string
  title: string
  microLabel: string
  iconKey: 'compass' | 'layers' | 'terminal' | 'aperture'
  image: string
}

export interface CameraGearItem {
  id: string
  name: string
  spec: string
  kind: 'camera' | 'lens' | 'aperture' | 'monitor'
}

export interface ExhibitionFrame {
  id: string
  frameCode: string
  src: string
  title: string
  exif: string
  location: string
}

export interface AboutHighlight {
  iconKey: 'clock' | 'layers' | 'map' | 'aperture'
  value: string
  label: string
}

export interface AboutSnapshot {
  headline: string
  tagline: string
  images: readonly [string, string]
  highlights: AboutHighlight[]
}

export interface ExperienceRow {
  period: string
  role: string
  place: string
  discipline: ProjectDiscipline
  stackKeys: ProjectStackKey[]
}

export const ABOUT_SNAPSHOT: AboutSnapshot = {
  headline: 'Design. Code. Capture.',
  tagline: 'Bogor-based creative blending interfaces, code, and photography.',
  images: ['/media/team/mahesa-alghifari.webp', '/media/studio/partner-portrait.webp'],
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

export const CREATIVE_PROCESS: ProcessVisualStep[] = [
  {
    step: '01',
    title: 'Discover',
    microLabel: 'Brief & Audit',
    iconKey: 'compass',
    image: '/work/dexs-digital/design-2-services.webp',
  },
  {
    step: '02',
    title: 'Design',
    microLabel: 'Grid & Tokens',
    iconKey: 'layers',
    image: '/work/dexs-digital/design-3-work.webp',
  },
  {
    step: '03',
    title: 'Build',
    microLabel: 'React & DB',
    iconKey: 'terminal',
    image: '/work/dexs-digital/dev-1-interactive-deliver.webp',
  },
  {
    step: '04',
    title: 'Capture',
    microLabel: 'RAW & Grade',
    iconKey: 'aperture',
    image: '/media/studio/studio-workspace.webp',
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

export const PHOTOGRAPHY_EXHIBITION_FRAMES: ExhibitionFrame[] = [
  {
    id: 'frame-01',
    frameCode: 'EXP 01',
    src: '/media/studio/studio-workspace.webp',
    title: 'Workspace Light',
    exif: '35mm · f/2.0',
    location: 'Bogor Studio',
  },
  {
    id: 'frame-02',
    frameCode: 'EXP 02',
    src: '/media/studio/partner-portrait.webp',
    title: 'Founder Portrait',
    exif: '85mm · f/1.8',
    location: 'Natural Light',
  },
  {
    id: 'frame-03',
    frameCode: 'EXP 03',
    src: '/media/studio/team-1.webp',
    title: 'Studio Frame I',
    exif: '85mm · f/2.0',
    location: 'Bogor, ID',
  },
  {
    id: 'frame-04',
    frameCode: 'EXP 04',
    src: '/media/studio/team-2.webp',
    title: 'Studio Frame II',
    exif: '35mm · f/1.8',
    location: 'Window Light',
  },
  {
    id: 'frame-05',
    frameCode: 'EXP 05',
    src: '/media/studio/team-3.webp',
    title: 'Space Geometry',
    exif: '24mm · f/2.8',
    location: 'Studio',
  },
  {
    id: 'frame-06',
    frameCode: 'EXP 06',
    src: '/media/studio/team-4.webp',
    title: 'Environmental Study',
    exif: '35mm · f/2.2',
    location: 'Bogor Studio',
  },
  {
    id: 'frame-07',
    frameCode: 'EXP 07',
    src: '/media/studio/team-5.webp',
    title: 'Session Notes',
    exif: '50mm · f/1.8',
    location: 'Jakarta',
  },
  {
    id: 'frame-08',
    frameCode: 'EXP 08',
    src: '/media/team/mahesa-alghifari.webp',
    title: 'Self Monolith',
    exif: '85mm · f/2.2',
    location: 'Bogor, ID',
  },
]

export const VISUAL_COLLAGE_ASSETS = {
  portrait: '/media/team/mahesa-alghifari.webp',
  studioBw: '/media/studio/studio-workspace.webp',
  uiShowcase: '/work/dexs-digital/design-1-home.webp',
  devDashboard: '/work/dexs-digital/dev-2-admin-gateway.webp',
  responsiveGrid: '/work/dexs-digital/dev-3-responsive-system.webp',
  launchView: '/work/dexs-digital/launch-1-contact-seo.webp',
} as const
