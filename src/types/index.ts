export type ProjectTone = 'visual-blue' | 'visual-cream' | 'visual-navy' | 'visual-violet'

export type ProjectMockupStyle =
  | 'none'
  | 'slate-macbook'
  | 'studio-glass'
  | 'volcanic-laptop'
  | 'neon-tablet'
  | 'graphite-laptop'

export type MockupFitMode = 'fill' | 'fit' | 'crop'

export type ProjectCategory = 'Web Development' | 'Performance Marketing' | 'Digital Experience'

export type ProjectDiscipline = 'Design' | 'Web Development' | 'Photography'

export type ProjectStackKey =
  // Programming & Markup (12)
  | 'typescript'
  | 'javascript'
  | 'html5'
  | 'css3'
  | 'php'
  | 'python'
  | 'sql'
  | 'go'
  | 'rust'
  | 'java'
  | 'csharp'
  | 'sass'
  // Frameworks & Libraries (15)
  | 'react'
  | 'nextjs'
  | 'tailwindcss'
  | 'vite'
  | 'bootstrap'
  | 'laravel'
  | 'wordpress'
  | 'prisma'
  | 'vuejs'
  | 'nuxtjs'
  | 'svelte'
  | 'astro'
  | 'express'
  | 'nestjs'
  | 'django'
  | 'shopify'
  // Backend, Database & Hosting (18)
  | 'nodejs'
  | 'supabase'
  | 'postgresql'
  | 'phpmyadmin'
  | 'vercel'
  | 'git'
  | 'github'
  | 'vscode'
  | 'antigravity'
  | 'chatgpt'
  | 'gemini'
  | 'claude'
  | 'mysql'
  | 'mongodb'
  | 'redis'
  | 'firebase'
  | 'cloudflare'
  | 'docker'
  | 'aws'
  | 'netlify'
  // Design & Prototyping (17)
  | 'figma'
  | 'framer'
  | 'webflow'
  | 'whimsical'
  | 'notion'
  | 'sketch'
  | 'adobe-xd'
  | 'photoshop'
  | 'illustrator'
  | 'lightroom'
  | 'capture-one'
  | 'capcut'
  | 'sony'
  | 'canon'
  | 'nikon'
  | 'canva'
  // Paid Media Channels (7)
  | 'meta-ads'
  | 'google-ads'
  | 'tiktok-ads'
  | 'youtube-ads'
  | 'linkedin-ads'
  | 'pinterest-ads'
  | 'shopee-ads'
  // Analytics, Tracking & CRM (10)
  | 'ga4'
  | 'gtm'
  | 'looker-studio'
  | 'hubspot'
  | 'hotjar'
  | 'semrush'
  | 'ahrefs'
  | 'klaviyo'
  | 'mailchimp'
  | 'mixpanel'

export interface ProjectGalleryImage {
  url: string
  caption?: string
  displayMode?: 'default' | 'full-page' | 'mobile' | 'natural'
  mockupStyle?: ProjectMockupStyle
  mockupFit?: MockupFitMode
  backdropText?: string
  backdropMetaLeft?: string
  backdropMetaRight?: string
}

export interface ProjectBrandSwatch {
  name: string
  hex: string
  role: string
  darkText?: boolean
}

export interface ProjectTypographyNote {
  family: string
  role: string
  sample: string
}

export interface ProjectMetric {
  label: string
  value: string
  detail?: string
}

export interface CaseStudySection {
  sectionKey: string
  sectionLabel: string
  heading: string
  shortSummary?: string | null
  text: string
  deliverables?: string[]
  images?: ProjectGalleryImage[]
  galleryColumns?: 2 | 3 | 4
  isNotice?: boolean
}

export interface Project {
  slug: string
  name: string
  industry: string
  category: ProjectCategory
  discipline?: ProjectDiscipline
  hideProcessSection?: boolean
  year?: string
  services: string
  overview: string
  tone: ProjectTone
  mockupStyle?: ProjectMockupStyle
  mockupFit?: MockupFitMode | null
  backdropText?: string | null
  backdropMetaLeft?: string | null
  backdropMetaRight?: string | null
  coverImageUrl?: string | null
  videoUrl?: string | null
  preferVideoModal?: boolean
  scopeLabel?: string | null
  overviewTitle?: string | null
  overviewImageUrl?: string | null
  clientName?: string | null
  timeline?: string | null
  liveUrl?: string | null
  repoUrl?: string | null
  stackKeys: ProjectStackKey[]
  galleryImages: ProjectGalleryImage[]
  metrics: ProjectMetric[]
  brandPalette?: ProjectBrandSwatch[]
  typographyNotes?: ProjectTypographyNote[]
  isFictional: boolean
  isFeaturedHome?: boolean
}

export interface ProjectDetail extends Project {
  sections: CaseStudySection[]
  related: Project[]
}

export interface NavItem {
  label: string
  to: string
}

export interface SocialLink {
  label: string
  href: string
}

export interface SiteSettings {
  siteName: string
  tagline: string
  officeAddress?: string
  contactEmail: string
  whatsappNumber?: string
  whatsappMessage?: string
  responseTimeText: string
  copyrightStartYear: number
  workDisclaimer?: string
  robotsIndex?: boolean
  navLinks: NavItem[]
  footerServices: NavItem[]
  footerCompany: NavItem[]
  socialLinks: SocialLink[]
  legalLinks: SocialLink[]
}

export type PublishStatus = 'draft' | 'published' | 'archived'

export interface AdminSession {
  userId: string
  email: string
  role: string
}

export interface AdminCaseStudySectionInput {
  id?: string
  sectionKey: string
  sectionLabel: string
  heading: string
  shortSummary?: string | null
  text: string
  deliverables?: string[]
  images?: ProjectGalleryImage[]
  isNotice: boolean
}

export interface AdminProject {
  id: string
  slug: string
  name: string
  industry: string
  category: ProjectCategory
  discipline?: ProjectDiscipline
  services: string
  overview: string
  tone: ProjectTone
  mockupStyle?: ProjectMockupStyle
  mockupFit?: MockupFitMode | null
  backdropText?: string | null
  backdropMetaLeft?: string | null
  backdropMetaRight?: string | null
  coverImageUrl: string | null
  scopeLabel?: string | null
  overviewTitle?: string | null
  overviewImageUrl?: string | null
  clientName?: string | null
  timeline?: string | null
  liveUrl?: string | null
  repoUrl?: string | null
  stackKeys: ProjectStackKey[]
  galleryImages: ProjectGalleryImage[]
  metrics: ProjectMetric[]
  isFictional: boolean
  isFeaturedHome: boolean
  status: PublishStatus
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export interface AdminProjectInput {
  id?: string
  slug: string
  name: string
  industry: string
  category: ProjectCategory
  discipline?: ProjectDiscipline
  services: string
  overview: string
  tone: ProjectTone
  mockupStyle?: ProjectMockupStyle
  mockupFit?: MockupFitMode | null
  backdropText?: string | null
  backdropMetaLeft?: string | null
  backdropMetaRight?: string | null
  coverImageUrl: string | null
  scopeLabel?: string | null
  overviewTitle?: string | null
  overviewImageUrl?: string | null
  clientName?: string | null
  timeline?: string | null
  liveUrl?: string | null
  repoUrl?: string | null
  stackKeys: ProjectStackKey[]
  galleryImages: ProjectGalleryImage[]
  metrics: ProjectMetric[]
  isFictional: boolean
  isFeaturedHome: boolean
  status: PublishStatus
  sortOrder: number
}

export type AdminMediaFolder = 'projects' | 'partners' | 'certificates' | 'profile' | 'general'

export interface AdminMediaItem {
  name: string
  path: string
  folder: AdminMediaFolder
  publicUrl: string
  sizeBytes: number
  createdAt: string
}

export type PartnerLogoShape = 'square' | 'wide'

export interface PartnerLogoRecord {
  id: string
  slug: string
  name: string
  shortLabel: string
  shape: PartnerLogoShape
  imageUrl: string
  darkImageUrl: string | null
  sortOrder: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface PartnerLogoInput {
  id?: string
  slug: string
  name: string
  shortLabel: string
  shape: PartnerLogoShape
  imageUrl: string
  darkImageUrl?: string | null
  sortOrder: number
  isActive: boolean
}

export interface CertificationRecord {
  id: string
  title: string
  issuer: string
  period: string
  location: string
  summary: string
  imageUrl: string
  sortOrder: number
  isPublished: boolean
  createdAt: string
  updatedAt: string
}

export interface CertificationInput {
  id?: string
  title: string
  issuer: string
  period: string
  location: string
  summary: string
  imageUrl: string
  sortOrder: number
  isPublished: boolean
}

export type PortfolioSectionKey =
  | 'about_snapshot'
  | 'work_experience'
  | 'project_experience'
  | 'awards'
  | 'education_org'
  | 'core_skills'
  | 'disciplines'
  | 'manifesto'

export interface AdminOverviewStats {
  totalProjects: number
  publishedProjects: number
  draftProjects: number
  featuredProjects: number
  designCount: number
  webCount: number
  photoCount: number
  activePartnersCount: number
  certificationsCount: number
  recentProjects: AdminProject[]
  draftItems: Array<{ type: 'project'; id: string; title: string; updatedAt: string }>
}
