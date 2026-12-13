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
  headline: 'Design. Code. Deliver.',
  tagline: 'Multidisciplinary Designer & Developer.',
  studioNote:
    'Detail-oriented Designer and Developer crafting visual communication, intuitive UI/UX systems, and functional web solutions, built end-to-end from concept and design to API integration and testing.',
  portraitUrl: '/media/team/mahesa-alghifari-cutout.webp',
  portraitCaption: 'Mahesa Alghifari · Bogor, ID',
  highlights: [
    { value: '4+ Yrs', label: 'Total Experience', note: '2020–2026 Cross-Functional' },
    { value: '15+', label: 'Total Project', note: 'Web Apps, UI/UX & Brand Systems' },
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
      'Designed social branding and ministry-level digital and print campaign assets, growing Instagram from 9,000 to 160,000 followers (+1,600%), and contributed to UI/UX design and web development for a nationwide apprenticeship alumni Learning Management System (LMS).',
    outcome: '9K → 160K Instagram Followers (+1,600%) & Alumni LMS Design + Web',
  },
  {
    period: 'Feb 2025 – May 2025',
    durationLabel: '4 Months',
    spanPercent: 75,
    role: 'Graphic Designer',
    place: 'Bestari Property · Bogor',
    discipline: 'Design',
    summary:
      'Developed monthly content calendars and visual strategies, designing digital and print-ready marketing content for housing promotions.',
    outcome: '+163.5% Instagram Impressions (9.7K) & +190% Content Engagement',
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
    period: 'Oct 2021 – May 2022',
    durationLabel: '8 Months',
    spanPercent: 70,
    role: 'Graphic & Social Media Designer',
    place: 'PT Saudagar Property Syariah · Bogor',
    discipline: 'Design',
    summary:
      'Formulated monthly content calendars and visual strategies, designing marketing materials for social media and print platforms to maintain consistent housing listing and project promotions and support sales targets.',
    outcome: 'Consistent Brand Promotion & Sales Campaign Support',
  },
  {
    period: 'Feb 2020 – May 2021',
    durationLabel: '1 Year 4 Months',
    spanPercent: 80,
    role: 'Graphic & Social Media Designer',
    place: 'Second Green Studio Agency · Bogor',
    discipline: 'Design',
    summary:
      'Formulated monthly content calendars, designed visual assets, and wrote brand-aligned copywriting, systematically scheduling and publishing content to maintain brand consistency and improve client digital communications.',
    outcome: 'Brand Consistency, Content Calendars & Client Digital Growth',
  },
]

export const HIGHLIGHT_STATEMENTS: HighlightStatements = {
  manifesto:
    'Design sharpens the message. Code delivers the speed. Systems make it scale.',
  lines: [
    {
      tag: '01',
      discipline: 'Design',
      text: 'Clarity first: every pixel earns its place.',
    },
    {
      tag: '02',
      discipline: 'Web Development',
      text: 'Fast by default, built for real-world performance.',
    },
    {
      tag: '03',
      discipline: 'Web Development',
      text: 'End-to-end craft, from visual concept to tested production.',
    },
  ],
}

export const DISCIPLINE_PILLARS: DisciplineVisualPillar[] = [
  {
    code: '01',
    discipline: 'Design',
    title: 'Graphic Designer',
    shortTag: 'Brand & Visual Content',
    metric: 'Visual Systems',
    focusNote: 'Brand identity, social campaign visuals, editorial layouts & print-ready promotional assets.',
    deliverables: ['Brand Identity', 'Social Visuals', 'Art Direction', 'Print Assets'],
    stackKeys: ['illustrator', 'photoshop', 'canva'],
  },
  {
    code: '02',
    discipline: 'Design',
    title: 'UI/UX Designer',
    shortTag: 'Systems & Product UI',
    metric: '48+ UI Kits',
    focusNote: 'User flows, wireframes, modular design tokens & intuitive web and mobile interfaces.',
    deliverables: ['Design Tokens', 'Figma Systems', 'Wireframes', 'Interactive Prototypes'],
    stackKeys: ['figma', 'whimsical', 'notion'],
  },
  {
    code: '03',
    discipline: 'Web Development',
    title: 'Web Engineering',
    shortTag: 'React & TypeScript',
    metric: '99 Perf Score',
    focusNote: 'Zero-bloat React & full-stack interfaces wired cleanly to APIs, databases & edge deploys.',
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
      'chatgpt',
      'gemini',
      'claude',
      'html5',
      'javascript',
      'typescript',
      'nodejs',
      'phpmyadmin',
      'postgresql',
    ],
  },
  {
    code: '04',
    discipline: 'Photography',
    title: 'Photographer',
    shortTag: 'Portraits & Space',
    metric: 'Light & Tone',
    focusNote: 'Unforced human expression shaped by natural window light & calibrated grading.',
    deliverables: ['Founder Portraits', 'Studio Studies', 'Light Direction', 'Tonal Grading'],
    stackKeys: ['lightroom', 'capcut', 'sony', 'canon', 'nikon'],
  },
]

export interface EducationInfo {
  degree: string
  institution: string
  period: string
  location: string
  gpa: string
  highlights: string[]
}

export interface OrganizationalInfo {
  organization: string
  role: string
  period: string
  location: string
  summary: string
}

export interface AwardItem {
  rank: string
  title: string
  organizer: string
  period: string
  mode: string
  project: string
  summary: string
}

export interface CertificationItem {
  title: string
  issuer: string
  period: string
  location: string
  summary: string
  // TODO: replace with real certificate image
  imageUrl: string
}

export interface ProjectExperienceItem {
  name: string
  mode: string
  summary: string
  points?: string[]
}

export interface CoreSkillGroup {
  category: string
  items: string[]
}

export const ABOUT_FULL_BIO =
  'A multidisciplinary, detail-oriented Designer and Developer with experience in visual communication, UI/UX design, and web development. Skilled in creating engaging visual content, developing intuitive user interfaces, and building functional digital solutions, managing end-to-end projects from concept and design to programming, API integration, and testing.'

export const EDUCATION_INFO: EducationInfo = {
  degree: 'Bachelor of Information Technology',
  institution: 'Institut Bisnis dan Informatika Kesatuan',
  period: 'Sep 2021 – Nov 2025',
  location: 'Bogor',
  gpa: '3.63 / 4.00',
  highlights: [
    'Outstanding Achievement Scholarship Recipient (selected 1 of 30 from 1,400+ applicants)',
    'Active participant in PKM (Student Creativity Program) research activities',
  ],
}

export const ORGANIZATIONAL_INFO: OrganizationalInfo = {
  organization: 'Information Technology Student Association',
  role: 'Head of Creative Communication Division',
  period: 'Feb 2022 – Feb 2024',
  location: 'Bogor',
  summary:
    'Developed visual content strategies to strengthen brand awareness and led the creative communication team in producing consistent, targeted social media assets across divisions.',
}

export const AWARDS_LIST: AwardItem[] = [
  {
    rank: '3rd Place',
    title: 'UI/UX Design Competition · Smart IT Fest 2024',
    organizer: 'Universitas Sebelas Maret',
    period: 'Sep 2024',
    mode: 'Online',
    project: 'Smart Farm Mobile App',
    summary:
      'Conceptualized and designed a user-centric UI/UX for the Smart Farm mobile application empowering farmers to monitor and manage agricultural land operations in real time.',
  },
  {
    rank: 'Top 5 Nominee',
    title: 'Web Design Competition · CROWD IT Competition 2023',
    organizer: 'Institut Bisnis dan Informatika Kesatuan',
    period: 'Nov 2023',
    mode: 'Bogor',
    project: 'Fit Lifestyle Platform',
    summary:
      'Designed the UI/UX for the Fit Lifestyle interactive health and physical activity tracking web platform.',
  },
]

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    title: 'UI/UX Designer (Project-Based Internship)',
    issuer: 'FundEx.id',
    period: 'Dec 2024',
    location: 'Online',
    summary:
      'Completed an end-to-end UI sprint in Figma, delivering structured wireframes, a scalable mini design system, and interactive high-fidelity mobile UI designs.',
    // TODO: replace with real certificate image
    imageUrl: '/work/placeholders/certificate-placeholder.svg',
  },
  {
    title: 'Full Stack Web Development × MSIB Program',
    issuer: 'Rakamin Academy (Certified Independent Study)',
    period: 'Aug 2024 – Dec 2024',
    location: 'Online',
    summary:
      'Completed the MSIB Certified Independent Study program with hands-on experience across frontend, backend, databases, and API integration.',
    // TODO: replace with real certificate image
    imageUrl: '/work/placeholders/certificate-placeholder.svg',
  },
  {
    title: 'Junior Web Developer (BNSP)',
    issuer: 'BPPTIK Cikarang (National Professional Certification Institution)',
    period: 'Aug 2023',
    location: 'Bekasi',
    summary:
      'Completed 6 national competency units validating functional expertise as a Junior Web Developer.',
    // TODO: replace with real certificate image
    imageUrl: '/work/placeholders/certificate-placeholder.svg',
  },
]

export const PROJECT_EXPERIENCE_LIST: ProjectExperienceItem[] = [
  {
    name: 'SUN89 Birojasa',
    mode: 'Designer & Fullstack Developer',
    summary:
      'Developed an integrated digital service system for a vehicle documentation company covering both internal back-office operations and a customer-facing web platform.',
    points: [
      'System Planning & Design: Analyzed business requirements, defined workflows, designed UI/UX, and authored technical documentation for both platforms.',
      'Development, Integration & Testing: Built the back-office and customer-facing web platforms, wrote user manuals, integrated APIs between systems, and executed manual testing & debugging.',
    ],
  },
  {
    name: 'Eduprima & IBI Kesatuan Bogor',
    mode: 'UI/UX Designer & Frontend Developer',
    summary:
      'Designed UI/UX flows and built frontend interfaces for a web-based early childhood school information system in a collaborative team, developing interactive administrative dashboards, user data management views, academic activity tracking, and learning analytics.',
  },
  {
    name: 'SLB Bogor & IBI Kesatuan Bogor',
    mode: 'UI/UX Designer',
    summary:
      'Designed the interface and user flow of a web-based Augmentative and Alternative Communication (AAC) therapy application supporting children with Autism Spectrum Disorder (ASD) and ADHD through image- and text-to-speech interaction.',
  },
]

export const CORE_SKILL_GROUPS: CoreSkillGroup[] = [
  {
    category: 'Design Skills',
    items: ['UX Research', 'Design System', 'Layouting', 'Typography', 'Wireframing & Prototyping'],
  },
  {
    category: 'Development Skills',
    items: ['Frontend Development', 'Software Testing', 'API Integration', 'Responsive Web'],
  },
  {
    category: 'Additional Stack & Workflow',
    items: ['Postman', 'XAMPP', 'SQLite', 'Trello', 'Microsoft Office'],
  },
]

const CURATED_ORDER: ProjectDiscipline[] = ['Design', 'Web Development', 'Photography']

export function getVisibleWorkProjects(
  projects: Project[],
  filter: 'All' | ProjectDiscipline,
  curatedCount = 4,
  allowedDisciplines?: ProjectDiscipline[],
): Project[] {
  const pool =
    allowedDisciplines && allowedDisciplines.length > 0
      ? projects.filter((project) => allowedDisciplines.includes(resolveProjectDiscipline(project)))
      : projects

  if (filter !== 'All') {
    return pool.filter((project) => resolveProjectDiscipline(project) === filter)
  }
  const order =
    allowedDisciplines && allowedDisciplines.length > 0
      ? CURATED_ORDER.filter((discipline) => allowedDisciplines.includes(discipline))
      : CURATED_ORDER
  const picked: Project[] = []
  for (const discipline of order) {
    const match = pool.find((project) => resolveProjectDiscipline(project) === discipline)
    if (match) picked.push(match)
  }
  for (const project of pool) {
    if (picked.length >= curatedCount) break
    if (!picked.some((item) => item.slug === project.slug)) {
      picked.push(project)
    }
  }
  return picked.length > 0 ? picked.slice(0, curatedCount) : pool.slice(0, curatedCount)
}

export interface PartnerLogoItem {
  id: string
  name: string
  shortLabel: string
  shape: 'square' | 'wide'
  imageUrl: string
  darkImageUrl?: string
}

export const PARTNER_LOGOS: PartnerLogoItem[] = [
  {
    id: 'kemdikbud',
    name: 'Kemdikbud RI',
    shortLabel: 'Kemdikbud RI',
    shape: 'square',
    imageUrl: '/media/partners/kemdikbud.svg',
  },
  {
    id: 'kemnaker',
    name: 'Kemnaker RI',
    shortLabel: 'Kemnaker RI',
    shape: 'square',
    imageUrl: '/media/partners/kemnaker.svg',
    darkImageUrl: '/media/partners/kemnaker-dark.svg',
  },
  {
    id: 'ibi-kesatuan-bogor',
    name: 'IBI Kesatuan Bogor',
    shortLabel: 'IBI Kesatuan',
    shape: 'square',
    imageUrl: '/media/partners/ibi-kesatuan-bogor.webp',
  },
  {
    id: 'saudagar-properti-syariah',
    name: 'Saudagar Properti Syariah',
    shortLabel: 'Saudagar Properti',
    shape: 'square',
    imageUrl: '/media/partners/saudagar-properti-syariah.webp',
  },
  {
    id: 'antuisi-studio',
    name: 'Antuisi Studio',
    shortLabel: 'Antuisi Studio',
    shape: 'square',
    imageUrl: '/media/partners/antuisi-studio.webp',
    darkImageUrl: '/media/partners/antuisi-studio-dark.webp',
  },
  {
    id: 'sekolah-ss',
    name: 'Sekolah SS',
    shortLabel: 'Sekolah SS',
    shape: 'square',
    imageUrl: '/media/partners/sekolah-ss.webp',
    darkImageUrl: '/media/partners/sekolah-ss-dark.webp',
  },
  {
    id: 'asinan-sedap-gedung-dalam',
    name: 'Asinan Sedap Gedung Dalam',
    shortLabel: 'Asinan Sedap',
    shape: 'square',
    imageUrl: '/media/partners/asinan-sedap-gedung-dalam.webp',
    darkImageUrl: '/media/partners/asinan-sedap-gedung-dalam-dark.webp',
  },
  {
    id: 'pawon-arep',
    name: 'Pawon Arep',
    shortLabel: 'Pawon Arep',
    shape: 'square',
    imageUrl: '/media/partners/pawon-arep.webp',
  },
  {
    id: 'pertamina-patra-niaga',
    name: 'Pertamina Patra Niaga',
    shortLabel: 'Pertamina Patra Niaga',
    shape: 'wide',
    imageUrl: '/media/partners/pertamina-patra-niaga.svg',
    darkImageUrl: '/media/partners/pertamina-patra-niaga-dark.svg',
  },
  {
    id: 'klevv-indonesia',
    name: 'Klevv Indonesia',
    shortLabel: 'KLEVV Indonesia',
    shape: 'wide',
    imageUrl: '/media/partners/klevv.svg',
    darkImageUrl: '/media/partners/klevv-dark.svg',
  },
  {
    id: 'bestari-property',
    name: 'Bestari Property',
    shortLabel: 'Bestari Property',
    shape: 'wide',
    imageUrl: '/media/partners/bestari-property.webp',
    darkImageUrl: '/media/partners/bestari-property-dark.webp',
  },
  {
    id: 'sun89-birojasa',
    name: 'SUN89 BiroJasa',
    shortLabel: 'SUN89 BiroJasa',
    shape: 'wide',
    imageUrl: '/media/partners/sun89-birojasa.webp',
    darkImageUrl: '/media/partners/sun89-birojasa-dark.webp',
  },
  {
    id: 'greenleaf-property',
    name: 'Greenleaf Indonesian Property',
    shortLabel: 'Greenleaf Property',
    shape: 'wide',
    imageUrl: '/media/partners/greenleaf-property.webp',
    darkImageUrl: '/media/partners/greenleaf-property-dark.webp',
  },
  {
    id: 'dexs-digital',
    name: 'DEXS Digital',
    shortLabel: 'DEXS',
    shape: 'wide',
    imageUrl: '/media/partners/dexs-digital.webp',
  },
]
