import type { ProjectDiscipline } from '@/types'

export interface DisciplinePillar {
  code: string
  discipline: ProjectDiscipline
  title: string
  tagline: string
  description: string
  deliverables: string[]
  tools: string[]
  previewImage: string
}

export interface CreativeProcessStep {
  step: string
  title: string
  summary: string
  output: string
}

export interface ExperienceItem {
  period: string
  role: string
  context: string
  highlight: string
}

export interface ExhibitionFrame {
  id: string
  frameCode: string
  src: string
  title: string
  caption: string
  camera: string
  exif: string
  location: string
}

export interface ClientNote {
  id: string
  quote: string
  author: string
  role: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const DISCIPLINE_PILLARS: DisciplinePillar[] = [
  {
    code: '01',
    discipline: 'Design',
    title: 'UI/UX & Brand Design',
    tagline: 'Editorial grids, design tokens & brand clarity',
    description:
      'Shaping visual systems that reduce cognitive friction — from typography scales and Figma component libraries to conversion-ready marketing interfaces.',
    deliverables: [
      'Design Systems & Semantic Tokens',
      'Web & SaaS Product UI/UX',
      'Interactive Figma Prototypes',
      'Visual Identity & Editorial Direction',
    ],
    tools: ['Figma', 'Illustrator', 'Photoshop', 'Framer'],
    previewImage: '/work/dexs-digital/design-1-home.webp',
  },
  {
    code: '02',
    discipline: 'Web Development',
    title: 'Full-Stack Web Dev',
    tagline: 'Fast, accessible & maintainable web engineering',
    description:
      'Translating complex layouts into strict TypeScript, React, and Tailwind CSS applications backed by Supabase auth, RLS, and optimized WebP media pipelines.',
    deliverables: [
      'React + TypeScript SPA & Landing Sites',
      'Supabase PostgreSQL & RLS Architecture',
      'Custom Admin CMS & Media Dashboards',
      'Core Web Vitals & Responsive QA',
    ],
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Supabase', 'Node.js'],
    previewImage: '/work/dexs-digital/cover-overview.webp',
  },
  {
    code: '03',
    discipline: 'Photography',
    title: 'Editorial & Commercial Photography',
    tagline: 'Natural light portraits & spatial storytelling',
    description:
      'Producing restrained, authentic imagery for founders, studios, and architectural spaces with disciplined prime-lens framing and consistent tonal grading.',
    deliverables: [
      'Founder & Creative Portraits',
      'Architectural & Studio Documentation',
      'Editorial Campaign Framing',
      'RAW Curation & WebP Color Grading',
    ],
    tools: ['Sony A7 IV (Dummy)', 'FE 35mm f/1.4 GM', 'FE 85mm f/1.8', 'Lightroom Classic', 'Capture One'],
    previewImage: '/media/studio/partner-portrait.webp',
  },
]

export const CREATIVE_PROCESS: CreativeProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    summary: 'Clarify audience goals, visual references, technical constraints, and creative brief before opening any tool.',
    output: 'Scope & Architecture Brief',
  },
  {
    step: '02',
    title: 'Design',
    summary: 'Establish typographic hierarchy, responsive wireframes, and cohesive UI tokens tested early across viewports.',
    output: 'Figma System & Specs',
  },
  {
    step: '03',
    title: 'Build',
    summary: 'Implement modular React + TypeScript components, Supabase schemas, keyboard accessibility, and sub-second assets.',
    output: 'Production Code & QA',
  },
  {
    step: '04',
    title: 'Capture',
    summary: 'Direct on-location photography, select high-impact frames, and grade color profiles ready for web and print.',
    output: 'Curated WebP & Print Archive',
  },
]

export const TOOLS_INVENTORY = {
  designAndEngineering: [
    'Figma',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Next.js',
    'Supabase',
    'Node.js',
  ],
  photographyAndOptics: [
    'Sony A7 IV (Dummy)',
    'FE 35mm f/1.4 GM',
    'FE 85mm f/1.8',
    'Lightroom Classic',
    'Capture One',
  ],
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: '2025 — 2026',
    role: 'Independent Product Designer, Web Engineer & Photographer',
    context: 'Bogor, Indonesia · Freelance & Collaborations',
    highlight:
      'Leading end-to-end digital builds and visual direction for studios, B2B teams, and creative brands.',
  },
  {
    period: '2024 — 2025',
    role: 'Frontend Lead & Design Systems Specialist',
    context: 'Digital Product Studio (Dummy)',
    highlight:
      'Architected React + Tailwind CSS component libraries and Supabase-backed CMS platforms across 12+ launches.',
  },
  {
    period: '2023 — 2024',
    role: 'Editorial Portrait & Workspace Photographer',
    context: 'Selected Commissions · Jakarta & Bogor',
    highlight:
      'Produced natural-light founder portraits and architectural workspace studies for company profiles and press kits.',
  },
  {
    period: '2022 — 2023',
    role: 'UI/UX Designer & Creative Technologist',
    context: 'Early Studio Practice',
    highlight:
      'Focused on responsive landing pages, micro-interactions, and clean brand identity systems.',
  },
]

export const PHOTOGRAPHY_EXHIBITION_FRAMES: ExhibitionFrame[] = [
  {
    id: 'frame-01',
    frameCode: 'EXP 01 / 06',
    src: '/media/studio/studio-workspace.webp',
    title: 'Morning Workspace Geometry',
    caption: 'Natural morning window illumination across studio desk lines.',
    camera: 'Sony A7 IV (Dummy) · FE 35mm f/1.4 GM',
    exif: '35mm · f/2.0 · 1/250s · ISO 200',
    location: 'Bogor Studio',
  },
  {
    id: 'frame-02',
    frameCode: 'EXP 02 / 06',
    src: '/media/studio/partner-portrait.webp',
    title: 'Quiet Direction Portrait',
    caption: 'Restrained founder portrait balancing crisp catchlights and calm tone.',
    camera: 'Sony A7 IV (Dummy) · FE 85mm f/1.8',
    exif: '85mm · f/1.8 · 1/320s · ISO 160',
    location: 'Natural Light',
  },
  {
    id: 'frame-03',
    frameCode: 'EXP 03 / 06',
    src: '/media/studio/team-1.webp',
    title: 'Editorial Portrait Study I',
    caption: 'Clean upright framing tailored for digital profile and press use.',
    camera: 'Sony A7 IV (Dummy) · FE 85mm f/1.8',
    exif: '85mm · f/2.0 · 1/400s · ISO 200',
    location: 'Studio Session',
  },
  {
    id: 'frame-04',
    frameCode: 'EXP 04 / 06',
    src: '/media/studio/team-2.webp',
    title: 'Editorial Portrait Study II',
    caption: 'Soft side-lit composition emphasizing natural texture over heavy edits.',
    camera: 'Sony A7 IV (Dummy) · FE 35mm f/1.4 GM',
    exif: '35mm · f/1.8 · 1/250s · ISO 250',
    location: 'Bogor, ID',
  },
  {
    id: 'frame-05',
    frameCode: 'EXP 05 / 06',
    src: '/media/studio/team-3.webp',
    title: 'Architectural Frame & Tone',
    caption: 'Spatial depth study capturing everyday studio focus.',
    camera: 'Sony A7 IV (Dummy) · FE 35mm f/1.4 GM',
    exif: '35mm · f/2.8 · 1/160s · ISO 100',
    location: 'Studio Archive',
  },
  {
    id: 'frame-06',
    frameCode: 'EXP 06 / 06',
    src: '/media/team/mahesa-alghifari.webp',
    title: 'Self-Portrait & Monolith Tone',
    caption: 'Key monochrome-leaning portrait study for personal identity.',
    camera: 'Sony A7 IV (Dummy) · FE 85mm f/1.8',
    exif: '85mm · f/2.2 · 1/200s · ISO 160',
    location: 'Bogor, ID',
  },
]

export const CLIENT_NOTES: ClientNote[] = [
  {
    id: 'note-01',
    quote:
      'Mahesa bridged our design system and production React codebase without a single handoff gap — every breakpoint shipped crisp and fast.',
    author: 'Raka Pratama (Dummy)',
    role: 'Product Lead, KaryaFlow Studio',
  },
  {
    id: 'note-02',
    quote:
      'Having one creative handle both our web interface and editorial photography kept the brand voice remarkably unified from day one.',
    author: 'Nadia Kusuma (Dummy)',
    role: 'Creative Director, Nusa Collective',
  },
]

export const PORTFOLIO_FAQS: FaqItem[] = [
  {
    id: 'faq-01',
    question: 'Can we collaborate across design, development, and photography together?',
    answer:
      'Yes. Many clients engage me end-to-end — from UI/UX architecture and React implementation through custom portrait or workspace photography.',
  },
  {
    id: 'faq-02',
    question: 'What is a typical project timeline?',
    answer:
      'Focused landing sites or design sprints take 2–3 weeks, while full-stack web apps with custom admin dashboards typically run 4–8 weeks.',
  },
  {
    id: 'faq-03',
    question: 'Are you available for remote work outside Bogor or Indonesia?',
    answer:
      'Design and web development collaborations are 100% remote-friendly worldwide (WIB / GMT+7), with on-location photography around Jabodetabek and Bandung.',
  },
]
