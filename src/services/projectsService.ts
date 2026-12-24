import {
  buildCaseStudySections,
  PROJECTS,
  resolveProjectDiscipline,
  TEMPORARY_DESIGN_PROJECTS,
  TEMPORARY_WEB_DEV_PROJECTS,
  TERRANTH_WEB_DEV_PROJECT,
} from '@/data/projects'
import { hasSupabase, supabase } from '@/lib/supabase'
import type { Project, ProjectCategory, ProjectDetail, ProjectDiscipline } from '@/types'
import type { Database } from '@/types/database'
import { sanitizeBackdropMeta, sanitizeBackdropText, sanitizeMockupFit } from '@/utils/homography'
import { parseDeliverables, parseGalleryImages, parseMetrics, parseStackKeys } from '@/utils/projectParsers'

const VALID_CATEGORIES = new Set<ProjectCategory>([
  'Web Development',
  'Performance Marketing',
  'Digital Experience',
])

function isProjectCategory(value: string): value is ProjectCategory {
  return VALID_CATEGORIES.has(value as ProjectCategory)
}

type ProjectRow = Database['public']['Tables']['projects']['Row']
type SectionRow = Database['public']['Tables']['case_study_sections']['Row']

function resolveDiscipline(
  discipline: ProjectRow['discipline'],
  category: ProjectCategory,
): ProjectDiscipline {
  if (discipline === 'Design' || discipline === 'Web Development' || discipline === 'Photography') {
    return discipline
  }
  return category === 'Web Development' ? 'Web Development' : 'Design'
}

function mapProjectRow(row: ProjectRow): Project {
  return {
    slug: row.slug,
    name: row.name,
    industry: row.industry,
    category: row.category,
    discipline: resolveDiscipline(row.discipline, row.category),
    services: row.services,
    overview: row.overview,
    tone: row.tone,
    mockupStyle: row.mockup_style ?? 'none',
    mockupFit: sanitizeMockupFit(row.mockup_fit),
    backdropText: row.mockup_backdrop_text ? sanitizeBackdropText(row.mockup_backdrop_text) : null,
    backdropMetaLeft: row.mockup_backdrop_left ? sanitizeBackdropMeta(row.mockup_backdrop_left) : null,
    backdropMetaRight: row.mockup_backdrop_right ? sanitizeBackdropMeta(row.mockup_backdrop_right) : null,
    coverImageUrl: row.cover_image_url,
    scopeLabel: row.scope_label,
    overviewTitle: row.overview_title,
    overviewImageUrl: row.overview_image_url,
    clientName: row.client_name,
    timeline: row.timeline,
    liveUrl: row.live_url,
    repoUrl: row.repo_url,
    stackKeys: parseStackKeys(row.stack_keys),
    galleryImages: parseGalleryImages(row.gallery_images),
    metrics: parseMetrics(row.metrics),
    isFictional: row.is_fictional,
    isFeaturedHome: row.is_featured_home,
  }
}

const FALLBACK_DETAIL_PROJECTS: Project[] = [
  ...TEMPORARY_DESIGN_PROJECTS,
  ...TEMPORARY_WEB_DEV_PROJECTS,
  ...PROJECTS,
]

function includeTemporaryShowcases(items: Project[], category?: string): Project[] {
  const allowsDesign = !category || category === 'All Projects' || category === 'Digital Experience'
  const allowsWebDev = !category || category === 'All Projects' || category === 'Web Development'

  const existingSlugs = new Set(items.map((project) => project.slug))
  const hasWebDev = items.some((project) => resolveProjectDiscipline(project) === 'Web Development')

  const extras: Project[] = []
  if (allowsDesign) {
    for (const designProject of TEMPORARY_DESIGN_PROJECTS) {
      if (!existingSlugs.has(designProject.slug)) {
        extras.push(designProject)
        existingSlugs.add(designProject.slug)
      }
    }
  }
  if (allowsWebDev && !hasWebDev) {
    for (const webProject of TEMPORARY_WEB_DEV_PROJECTS) {
      if (!existingSlugs.has(webProject.slug)) {
        extras.push(webProject)
        existingSlugs.add(webProject.slug)
      }
    }
  }

  return extras.length > 0 ? [...items, ...extras] : items
}

function buildFallbackProjectDetail(slug: string, extraRelated: Project[] = []): ProjectDetail | null {
  const project = FALLBACK_DETAIL_PROJECTS.find((item) => item.slug === slug)
  if (!project) return null

  const relatedPool = extraRelated.length > 0 ? extraRelated : FALLBACK_DETAIL_PROJECTS
  return {
    ...project,
    sections: buildCaseStudySections(project),
    related: relatedPool.filter((item) => item.slug !== project.slug).slice(0, 2),
  }
}

export async function getProjects(category?: string): Promise<Project[]> {
  if (hasSupabase() && supabase) {
    let query = supabase
      .from('projects')
      .select('*')
      .eq('status', 'published')
      .order('sort_order', { ascending: true })

    if (category && category !== 'All Projects') {
      if (!isProjectCategory(category)) {
        return []
      }
      query = query.eq('category', category)
    }

    const { data, error } = await query
    if (error) {
      throw error
    }
    const mapped = (data ?? []).map(mapProjectRow)
    return includeTemporaryShowcases(mapped, category)
  }

  const offlineProjects = [
    ...TEMPORARY_DESIGN_PROJECTS,
    ...TEMPORARY_WEB_DEV_PROJECTS,
    ...PROJECTS,
  ]
  if (!category || category === 'All Projects') return offlineProjects
  return offlineProjects.filter((project) => project.category === category)
}

export async function getProjectBySlug(slug: string): Promise<ProjectDetail | null> {
  if (hasSupabase() && supabase) {
    const { data: projectRow, error } = await supabase
      .from('projects')
      .select('*')
      .eq('status', 'published')
      .eq('slug', slug)
      .maybeSingle()

    if (error) {
      throw error
    }
    if (!projectRow) {
      const { data: fallbackRelRows } = await supabase
        .from('projects')
        .select('*')
        .eq('status', 'published')
        .neq('slug', slug)
        .order('sort_order', { ascending: true })
        .limit(2)
      const mappedRel = (fallbackRelRows ?? []).map(mapProjectRow)
      return buildFallbackProjectDetail(slug, mappedRel)
    }

    const [{ data: sectionRows, error: secError }, { data: relatedRows, error: relError }] = await Promise.all([
      supabase
        .from('case_study_sections')
        .select('*')
        .eq('project_id', projectRow.id)
        .order('sort_order', { ascending: true }),
      supabase
        .from('projects')
        .select('*')
        .eq('status', 'published')
        .neq('slug', slug)
        .order('sort_order', { ascending: true })
        .limit(2),
    ])

    if (secError) throw secError
    if (relError) throw relError

    return {
      ...mapProjectRow(projectRow),
      sections: (sectionRows ?? []).map((s: SectionRow) => ({
        sectionKey: s.section_key,
        sectionLabel: s.section_label,
        heading: s.heading,
        shortSummary: s.short_summary,
        text: s.text,
        deliverables: parseDeliverables(s.deliverables),
        images: parseGalleryImages(s.images),
        isNotice: s.is_notice,
      })),
      related: (relatedRows ?? []).map(mapProjectRow),
    }
  }

  return buildFallbackProjectDetail(slug)
}

export async function getPublishedProjectsWithSections(): Promise<ProjectDetail[]> {
  if (hasSupabase() && supabase) {
    const { data: projectRows, error } = await supabase
      .from('projects')
      .select('*')
      .eq('status', 'published')
      .order('sort_order', { ascending: true })

    if (error) {
      throw error
    }

    const rows = projectRows ?? []
    if (rows.length === 0) return []

    const ids = rows.map((row) => row.id)
    const { data: sectionRows, error: secError } = await supabase
      .from('case_study_sections')
      .select('*')
      .in('project_id', ids)
      .order('sort_order', { ascending: true })

    if (secError) {
      throw secError
    }

    const sectionsByProject = new Map<string, ProjectDetail['sections']>()
    for (const s of sectionRows ?? []) {
      const list = sectionsByProject.get(s.project_id) ?? []
      list.push({
        sectionKey: s.section_key,
        sectionLabel: s.section_label,
        heading: s.heading,
        shortSummary: s.short_summary,
        text: s.text,
        deliverables: parseDeliverables(s.deliverables),
        images: parseGalleryImages(s.images),
        isNotice: s.is_notice,
      })
      sectionsByProject.set(s.project_id, list)
    }

    const mappedProjects = rows.map(mapProjectRow)
    return mappedProjects.map((project, index) => ({
      ...project,
      sections: sectionsByProject.get(rows[index].id) ?? [],
      related: mappedProjects.filter((item) => item.slug !== project.slug).slice(0, 2),
    }))
  }

  return PROJECTS.map((project) => ({
    ...project,
    sections: buildCaseStudySections(project),
    related: PROJECTS.filter((item) => item.slug !== project.slug).slice(0, 2),
  }))
}
