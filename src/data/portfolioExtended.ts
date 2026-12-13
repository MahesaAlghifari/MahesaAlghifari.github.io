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
  tagline: 'Multidisciplinary Designer & Developer — visual craft, UI/UX & end-to-end web.',
  studioNote:
    'Detail-oriented Designer, Web & AI Engineer crafting visual communication, intuitive UI/UX, and AI-powered web solutions—end-to-end from concept and design to API integration and testing.',
  portraitUrl: '/media/team/mahesa-alghifari-cutout.webp',
  portraitCaption: 'Mahesa Alghifari — Bogor, ID',
  highlights: [
    { value: '4+ Yrs', label: 'Total Experience', note: '2020–2026 Cross-Functional' },
    { value: '15+', label: 'Total Project', note: 'Web Apps, AI Workflows & UI/UX' },
    { value: '5 Roles', label: 'Track Record', note: 'Ministry, EdTech, Agency, Property & Teaching' },
    { value: 'Jabodetabek', label: 'Availability', note: 'On-Site, Hybrid & Remote Ready' },
  ],
}

export const EXPERIENCE_ROWS: ExperienceRow[] = [
  {
    period: 'Nov 2025 – Aug 2026',
    durationLabel: '10 Months',
    spanPercent: 95,
    role: 'Designer & Web Developer',
    place: 'Kementerian Ketenagakerjaan RI · South Jakarta',
    discipline: 'Design',
    summary:
      'Designed social branding and ministry-level digital and print campaign assets—growing Instagram from 9,000 to 160,000 followers (+1,600%)—and contributed to UI/UX design and web development for a nationwide apprenticeship alumni Learning Management System (LMS).',
    outcome: '9K → 160K Instagram Followers (+1,600%) & Alumni LMS Design + Web',
  },
  {
    period: 'Aug 2025 – Aug 2026',
    durationLabel: '1 Year',
    spanPercent: 95,
    role: 'UI/UX Designer & Frontend Developer',
    place: 'Eduprima & IBI Kesatuan Bogor · Bogor',
    discipline: 'Web Development',
    summary:
      'Designed UI/UX flows and built frontend interfaces for a web-based early childhood school information system in a collaborative team—developing interactive administrative dashboards, user data management views, academic activity tracking, and learning analytics.',
    outcome: 'UI/UX Design, Admin Dashboards & Learning Analytics Frontend',
  },
  {
    period: 'Aug 2024 – Aug 2025',
    durationLabel: '1 Year',
    spanPercent: 85,
    role: 'Teaching Assistant (Multimedia & Web Programming)',
    place: 'Yayasan Kesatuan · Bogor',
    discipline: 'Web Development',
    summary:
      'Mentored practicum sessions and evaluated student projects across multimedia & UI/UX slicing, responsive Bootstrap and Tailwind CSS layouts, Laravel CRUD applications, and MERN Stack fundamentals.',
    outcome: 'Multimedia, UI/UX Slicing, Tailwind, Laravel CRUD & MERN Mentoring',
  },
  {
    period: 'Sep 2022 – Feb 2023',
    durationLabel: '6 Months',
    spanPercent: 65,
    role: 'UI/UX Designer',
    place: 'SLB Bogor & IBI Kesatuan Bogor · Bogor',
    discipline: 'Design',
    summary:
      'Designed the interface and user flow of a web-based Augmentative and Alternative Communication (AAC) therapy application supporting children with ASD and ADHD through image- and text-to-speech interaction.',
    outcome: 'Accessible AAC Therapy Web App UI/UX (Image & Text-to-Speech)',
  },
  {
    period: 'Feb 2020 – Mar 2021',
    durationLabel: '1 Year 2 Months',
    spanPercent: 80,
    role: 'Graphic & Social Media Designer',
    place: 'Second Green Studio Agency · Bogor',
    discipline: 'Design',
    summary:
      'Formulated monthly content calendars, designed visual assets, and wrote brand-aligned copywriting—systematically scheduling and publishing content to maintain brand consistency and improve client digital communications.',
    outcome: 'Brand Consistency, Content Calendars & Client Digital Growth',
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
    title: 'Design / UI/UX',
    shortTag: 'Tokens & Swiss Grids',
    metric: '48+ UI Kits',
    focusNote: 'Strict typographic rhythm, modular spacing scales & crisp visual systems.',
    deliverables: ['Design Tokens', 'Editorial UI', 'Figma Systems', 'Art Direction'],
    stackKeys: ['illustrator', 'photoshop', 'figma', 'whimsical', 'canva', 'notion'],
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
      'laravel',
      'tailwindcss',
      'bootstrap',
      'vite',
      'nextjs',
      'supabase',
      'git',
      'github',
      'vscode',
      'antigravity',
      'html5',
      'javascript',
      'typescript',
      'nodejs',
      'phpmyadmin',
      'postgresql',
    ],
  },
  {
    code: '03',
    discipline: 'Photography',
    title: 'Photographer',
    shortTag: 'Portraits & Space',
    metric: 'Light & Tone',
    focusNote: 'Unforced human expression shaped by natural window light & calibrated grading.',
    deliverables: ['Founder Portraits', 'Studio Studies', 'Light Direction', 'Tonal Grading'],
    stackKeys: ['lightroom', 'capcut', 'sony', 'canon', 'nikon'],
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
