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
  hidden?: boolean
  logoUrl?: string
  darkLogoUrl?: string
  logoShape?: 'square' | 'wide'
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

export const EXPERIENCE_ROWS: ExperienceRow[] = [
  {
    period: 'Nov 2025 – Aug 2026',
    durationLabel: '10 Months',
    spanPercent: 95,
    role: 'Designer & Frontend Developer',
    place: 'Kementerian Ketenagakerjaan RI · South Jakarta',
    discipline: 'Design',
    summary:
      'Designed social branding and ministry-level digital and print campaign assets, growing Instagram from 9,000 to 160,000 followers (+1,600%), while designing UI/UX flows and developing the frontend for a nationwide apprenticeship alumni Learning Management System (LMS).',
    outcome: '9K → 160K Instagram Followers (+1,600%) & Alumni LMS Design + Web',
    logoUrl: '/media/partners/kemnaker.svg',
    darkLogoUrl: '/media/partners/kemnaker-dark.svg',
    logoShape: 'square',
  },
  {
    period: 'Aug 2024 – Aug 2025',
    durationLabel: '1 Year',
    spanPercent: 85,
    role: 'Teaching Assistant (Multimedia & Web Programming)',
    place: 'Yayasan Kesatuan · Bogor',
    discipline: 'Web Development',
    summary:
      'Mentored practicum sessions and evaluated student assignments covering multimedia production, OBS Studio multiplatform live streaming workflows across Instagram, YouTube, and Facebook, UI/UX slicing, responsive Bootstrap and Tailwind CSS layouts, Laravel CRUD applications, and MERN Stack fundamentals.',
    outcome: 'OBS Multiplatform Live Streaming (IG/YT/FB), UI/UX Slicing, Tailwind, Laravel & MERN Mentoring',
    logoUrl: '/media/partners/ibi-kesatuan-bogor.webp',
    logoShape: 'square',
  },
  {
    period: 'Oct 2021 – Jul 2022',
    durationLabel: '10 Months',
    spanPercent: 70,
    role: 'Graphic Designer',
    place: 'PT Saudagar Property Syariah · Bogor',
    discipline: 'Design',
    summary:
      'Developed monthly content calendars and visual strategies, designing digital and print marketing materials to keep housing listings consistent and support property sales targets.',
    outcome: 'Consistent Brand Promotion & Sales Campaign Support',
    logoUrl: '/media/partners/saudagar-properti-syariah.webp',
    logoShape: 'square',
  },
  {
    period: 'Mar 2021 – Aug 2021',
    durationLabel: '6 Months',
    spanPercent: 72,
    role: 'Graphic Designer',
    place: 'CV Baretta Cemerlang',
    discipline: 'Design',
    summary:
      'Planned monthly content calendars, designed promotional graphics, shot product photography, assisted with video content production, and scheduled social media posts to keep brand publishing consistent.',
    outcome: 'Content Calendars, Product Photography, Video Support & Scheduled Publishing',
    hidden: true,
  },
  {
    period: 'Feb 2020 – Apr 2021',
    durationLabel: '1 Year 3 Months',
    spanPercent: 80,
    role: 'Graphic Designer',
    place: 'Second Green Studio Agency · Bogor',
    discipline: 'Design',
    summary:
      'Formulated monthly content calendars, designed visual assets, and wrote brand-aligned copywriting, systematically scheduling and publishing content to strengthen client digital communications.',
    outcome: 'Brand Consistency, Content Calendars & Client Digital Growth',
    logoUrl: '/media/partners/dexs-digital.webp',
    logoShape: 'wide',
  },
  {
    period: 'Oct 2018 – Dec 2018',
    durationLabel: '3 Months',
    spanPercent: 60,
    role: 'Graphic Designer',
    place: 'Kementerian Pendidikan dan Kebudayaan RI · Central Jakarta',
    discipline: 'Design',
    summary:
      'Collaborated on visual content creation projects at Kementerian Pendidikan dan Kebudayaan RI, producing graphic assets to support public communication initiatives.',
    outcome: 'Public Communication Visual Assets & Editorial Content Support',
    logoUrl: '/media/partners/kemdikbud.svg',
    logoShape: 'square',
  },
]

export const VISIBLE_EXPERIENCE_ROWS: ExperienceRow[] = EXPERIENCE_ROWS.filter((row) => !row.hidden)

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
    {
      value: `${VISIBLE_EXPERIENCE_ROWS.length} Roles`,
      label: 'Track Record',
      note: 'Ministry, EdTech, Agency, Property & Teaching',
    },
    { value: 'Jabodetabek', label: 'Availability', note: 'On-Site, Hybrid & Remote Ready' },
  ],
}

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
    title: 'Graphic Design',
    shortTag: 'Brand & Visual Content',
    metric: 'Visual Systems',
    focusNote: 'Brand identity, social media content, editorial layouts, event branding, marketing tools.',
    deliverables: ['Brand Identity', 'Social Media Content', 'Editorial Layouts', 'Event Branding', 'Marketing Tools'],
    stackKeys: ['illustrator', 'photoshop', 'canva'],
  },
  {
    code: '02',
    discipline: 'Design',
    title: 'UI/UX Design',
    shortTag: 'Systems & Product UI',
    metric: '48+ UI Kits',
    focusNote: 'Design systems, user flows, wireframes, visual UI design, interactive prototyping, UI slicing.',
    deliverables: [
      'Design Systems',
      'User Flows',
      'Wireframes',
      'Visual UI Design',
      'Interactive Prototyping',
      'UI Slicing',
    ],
    stackKeys: ['figma', 'whimsical', 'notion'],
  },
  {
    code: '03',
    discipline: 'Web Development',
    title: 'Web Development',
    shortTag: 'Web & Digital Products',
    metric: '99 Perf Score',
    focusNote: 'Responsive websites, interactive web apps, custom dashboards, seamless API integrations.',
    deliverables: ['Responsive Websites', 'Interactive Web Apps', 'Custom Dashboards', 'API Integrations'],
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
    issuer: 'FundEx × Rakamin Academy',
    period: 'Dec 2023 – Jan 2024',
    location: 'Online',
    summary:
      'Completed the FundEx UI/UX Designer Project-Based Internship in Figma covering UI/UX fundamentals, user and product research, and wireframing (Credential: 190199IAPMGIF112024).',
    imageUrl: '/media/certificates/fundex-uiux-2024.webp',
  },
  {
    title: 'Full Stack Web Development × MSIB Program',
    issuer: 'Rakamin Academy (PT Rakamin Kolektif Madani)',
    period: 'Aug 2023 – Dec 2023',
    location: 'Jakarta',
    summary:
      'Completed the Kampus Merdeka MSIB Certified Independent Study intensive bootcamp across HTML/CSS, JavaScript, React/Next.js, Node.js, Express, databases, REST APIs, and CI/CD (ID: 6516910).',
    imageUrl: '/media/certificates/rakamin-msib-2023.webp',
  },
  {
    title: 'Junior Web Developer (BNSP)',
    issuer: 'LSP BPPTIK (Indonesian Professional Certification Authority)',
    period: 'Aug 2023',
    location: 'Bekasi',
    summary:
      'Certified across 6 SKKNI competency units covering UI implementation, structured programming, resource organization, guidelines adherence, and library integration (Reg. TIK.1389.1992.2023).',
    imageUrl: '/media/certificates/bnsp-jwd-2023.webp',
  },
  {
    title: 'MikroTik Certified Network Associate (MTCNA)',
    issuer: 'Mikrotikls SIA',
    period: 'Aug 2023',
    location: 'Online',
    summary:
      'Recognised as a MikroTik Certified Network Associate after completing RouterOS networking training and official certification requirements (Cert. No. 2308NA0472).',
    imageUrl: '/media/certificates/mikrotik-mtcna-2023.webp',
  },
  {
    title: 'Junior Web Developer (VSGA)',
    issuer: 'Kominfo (Vocational School Graduate Academy)',
    period: 'May 2023 – Jun 2023',
    location: 'Jakarta',
    summary:
      'Completed 67 training hours in the Vocational School Graduate Academy (Digital Talent Scholarship) covering structured programming, guidelines & best practices, pre-existing libraries, and UI implementation (No. 1936376860-39/VSGA/BLSDM.Kominfo/2023).',
    imageUrl: '/media/certificates/kominfo-vsga-jwd-2023.webp',
  },
  {
    title: 'Intermediate Multimedia Designer (BNSP)',
    issuer: 'LSP Komputer (Indonesian Professional Certification Authority)',
    period: 'Aug 2020',
    location: 'Jakarta',
    summary:
      'Certified in IT Multimedia with qualification as Intermediate Multimedia Designer (Desainer Multimedia Madya) under BNSP national standards (Reg. ICT 294 0008505 2020).',
    imageUrl: '/media/certificates/bnsp-multimedia-2020.webp',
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
    name: 'Bestari Property',
    mode: 'Graphic Designer',
    summary:
      'Developed monthly content calendars and visual strategies, designing digital and print-ready marketing content for housing promotions that grew Instagram impressions by 163.5% (9.7K) and overall content engagement by 190%.',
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

/** Splits a parenthetical role subtitle (e.g. "(Multimedia & Web Programming)") onto a second line. */
export function splitRoleSubtitle(role: string): [string, string | null] {
  const match = role.match(/^(.+?)\s*(\(.+\))$/)
  return match ? [match[1], match[2]] : [role, null]
}
