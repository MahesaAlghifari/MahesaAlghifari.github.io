import { CERTIFICATIONS_LIST, PARTNER_LOGOS } from '@/data/portfolioExtended'
import { SITE_SETTINGS } from '@/data/site'
import { hasSupabase, supabase } from '@/lib/supabase'
import type {
  AdminCaseStudySectionInput,
  AdminOverviewStats,
  AdminProject,
  AdminProjectInput,
  CertificationInput,
  CertificationRecord,
  NavItem,
  PartnerLogoInput,
  PartnerLogoRecord,
  ProjectCategory,
  ProjectDiscipline,
  PublishStatus,
  SiteSettings,
  SocialLink,
} from '@/types'
import {
  DEFAULT_MOCKUP_FIT,
  sanitizeBackdropMeta,
  sanitizeBackdropText,
  sanitizeMockupFit,
} from '@/utils/homography'
import type { Database, Json } from '@/types/database'
import { parseDeliverables, parseGalleryImages, parseMetrics, parseStackKeys } from '@/utils/projectParsers'
import { normalizeWhatsAppNumber } from '@/utils/whatsapp'

type ProjectRow = Database['public']['Tables']['projects']['Row']
type SectionRow = Database['public']['Tables']['case_study_sections']['Row']
type PartnerLogoRow = Database['public']['Tables']['partner_logos']['Row']
type CertificationRow = Database['public']['Tables']['certifications']['Row']

function getClient() {
  if (!hasSupabase() || !supabase) {
    throw new Error('Supabase is not configured.')
  }
  return supabase
}

function resolveProjectDiscipline(
  discipline: ProjectRow['discipline'],
  category: ProjectCategory,
): ProjectDiscipline {
  if (discipline === 'Design' || discipline === 'Web Development' || discipline === 'Photography') {
    return discipline
  }
  return category === 'Web Development' ? 'Web Development' : 'Design'
}

function mapProject(row: ProjectRow): AdminProject {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    industry: row.industry,
    category: row.category,
    discipline: resolveProjectDiscipline(row.discipline, row.category),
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
    status: row.status,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

function asArray<T>(value: unknown, fallback: T[]): T[] {
  return Array.isArray(value) ? (value as T[]) : fallback
}

// 1. Overview (Portfolio Stats Only)
export async function getAdminOverviewStats(): Promise<AdminOverviewStats> {
  const client = getClient()

  const [{ data, error }, partnersCountRes, certsCountRes] = await Promise.all([
    client.from('projects').select('*').order('updated_at', { ascending: false }),
    client.from('partner_logos').select('id', { count: 'exact', head: true }).eq('is_active', true),
    client.from('certifications').select('id', { count: 'exact', head: true }).eq('is_published', true),
  ])

  if (error) throw new Error(error.message)

  const projects = (data ?? []).map(mapProject)

  const draftItems = projects
    .filter((p) => p.status === 'draft')
    .map((p) => ({ type: 'project' as const, id: p.id, title: p.name, updatedAt: p.updatedAt }))

  return {
    totalProjects: projects.length,
    publishedProjects: projects.filter((p) => p.status === 'published').length,
    draftProjects: draftItems.length,
    featuredProjects: projects.filter((p) => p.isFeaturedHome && p.status === 'published').length,
    designCount: projects.filter((p) => p.discipline === 'Design').length,
    webCount: projects.filter((p) => p.discipline === 'Web Development').length,
    photoCount: projects.filter((p) => p.discipline === 'Photography').length,
    activePartnersCount: partnersCountRes.error ? 0 : (partnersCountRes.count ?? 0),
    certificationsCount: certsCountRes.error ? 0 : (certsCountRes.count ?? 0),
    recentProjects: projects.slice(0, 6),
    draftItems,
  }
}

// 2. Projects + Case Study Sections CRUD
export async function listAllProjects(): Promise<AdminProject[]> {
  const client = getClient()
  const { data, error } = await client
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })
  if (error) throw new Error(error.message)
  return (data ?? []).map(mapProject)
}

export async function getAdminProjectDetail(id: string): Promise<{
  project: AdminProject
  sections: AdminCaseStudySectionInput[]
}> {
  const client = getClient()
  const [{ data: projectRow, error: projErr }, { data: sectionRows, error: secErr }] = await Promise.all([
    client.from('projects').select('*').eq('id', id).single(),
    client.from('case_study_sections').select('*').eq('project_id', id).order('sort_order', { ascending: true }),
  ])

  if (projErr) throw new Error(projErr.message)
  if (secErr) throw new Error(secErr.message)

  return {
    project: mapProject(projectRow),
    sections: (sectionRows ?? []).map((row: SectionRow) => ({
      id: row.id,
      sectionKey: row.section_key,
      sectionLabel: row.section_label,
      heading: row.heading,
      shortSummary: row.short_summary,
      text: row.text,
      deliverables: parseDeliverables(row.deliverables),
      images: parseGalleryImages(row.images),
      isNotice: row.is_notice,
    })),
  }
}

export async function saveProject(
  input: AdminProjectInput,
  sections: AdminCaseStudySectionInput[],
): Promise<AdminProject> {
  const client = getClient()

  const normalizedKeys = new Set<string>()
  for (const s of sections) {
    const key = s.sectionKey.trim()
    if (!key) {
      throw new Error('Every case study section must have a Section Key.')
    }
    if (normalizedKeys.has(key)) {
      throw new Error(`Duplicate Section Key "${key}". Section keys must be unique per project.`)
    }
    normalizedKeys.add(key)
  }

  const cleanBackdropText = sanitizeBackdropText(input.backdropText)
  const cleanMetaLeft = sanitizeBackdropMeta(input.backdropMetaLeft)
  const cleanMetaRight = sanitizeBackdropMeta(input.backdropMetaRight)
  const cleanFit = sanitizeMockupFit(input.mockupFit)

  const payload = {
    slug: input.slug.trim(),
    name: input.name.trim(),
    industry: input.industry.trim(),
    category: input.category,
    discipline: resolveProjectDiscipline(input.discipline, input.category),
    services: input.services.trim(),
    overview: input.overview.trim(),
    tone: input.tone,
    mockup_style: input.mockupStyle ?? 'none',
    mockup_fit: input.mockupStyle && input.mockupStyle !== 'none' && cleanFit !== DEFAULT_MOCKUP_FIT ? cleanFit : null,
    mockup_backdrop_text: input.mockupStyle === 'volcanic-laptop' && cleanBackdropText ? cleanBackdropText : null,
    mockup_backdrop_left: input.mockupStyle === 'volcanic-laptop' && cleanMetaLeft ? cleanMetaLeft : null,
    mockup_backdrop_right: input.mockupStyle === 'volcanic-laptop' && cleanMetaRight ? cleanMetaRight : null,
    cover_image_url: input.coverImageUrl?.trim() || null,
    scope_label: input.scopeLabel?.trim() || null,
    overview_title: input.overviewTitle?.trim() || null,
    overview_image_url: input.overviewImageUrl?.trim() || null,
    client_name: input.clientName?.trim() || null,
    timeline: input.timeline?.trim() || null,
    live_url: input.liveUrl?.trim() || null,
    repo_url: input.repoUrl?.trim() || null,
    stack_keys: input.stackKeys as unknown as Json,
    gallery_images: input.galleryImages as unknown as Json,
    metrics: input.metrics as unknown as Json,
    is_fictional: input.isFictional,
    is_featured_home: input.isFeaturedHome,
    status: input.status,
    sort_order: input.sortOrder,
  }

  const persistProjectRow = async (record: typeof payload) => {
    if (input.id) {
      return client.from('projects').update(record).eq('id', input.id).select('*').single()
    }
    return client.from('projects').insert(record).select('*').single()
  }

  let { data: savedRowData, error: saveError } = await persistProjectRow(payload)
  if (saveError && /mockup_backdrop_|mockup_fit|discipline/i.test(saveError.message)) {
    const {
      mockup_backdrop_text: _omittedText,
      mockup_backdrop_left: _omittedLeft,
      mockup_backdrop_right: _omittedRight,
      mockup_fit: _omittedFit,
      discipline: _omittedDiscipline,
      ...fallbackPayload
    } = payload
    const retryResult = await persistProjectRow(fallbackPayload as typeof payload)
    savedRowData = retryResult.data
    saveError = retryResult.error
  }
  if (saveError || !savedRowData) {
    throw new Error(saveError?.message ?? 'Failed to save project.')
  }
  const savedRow = savedRowData

  const { error: delSecErr } = await client.from('case_study_sections').delete().eq('project_id', savedRow.id)
  if (delSecErr) throw new Error(delSecErr.message)

  if (sections.length > 0) {
    const rowsToInsert = sections.map((s, idx) => ({
      project_id: savedRow.id,
      section_key: s.sectionKey.trim(),
      section_label: s.sectionLabel.trim(),
      heading: s.heading.trim(),
      short_summary: s.shortSummary?.trim() || null,
      text: s.text.trim(),
      deliverables: parseDeliverables(s.deliverables ?? []) as unknown as Json,
      images: parseGalleryImages(s.images ?? []) as unknown as Json,
      is_notice: s.isNotice,
      sort_order: idx + 1,
    }))
    const { error: insSecErr } = await client.from('case_study_sections').insert(rowsToInsert)
    if (insSecErr) throw new Error(insSecErr.message)
  }

  return mapProject(savedRow)
}

export async function deleteProject(id: string): Promise<void> {
  const client = getClient()
  const { error } = await client.from('projects').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

export async function updateProjectStatus(id: string, status: PublishStatus): Promise<AdminProject> {
  const client = getClient()
  const { data, error } = await client.from('projects').update({ status }).eq('id', id).select('*').single()
  if (error) throw new Error(error.message)
  return mapProject(data)
}

export async function duplicateProject(id: string): Promise<AdminProject> {
  const { project, sections } = await getAdminProjectDetail(id)
  const suffix = Date.now().toString().slice(-4)
  return saveProject(
    {
      slug: `${project.slug}-copy-${suffix}`,
      name: `${project.name} (Copy)`,
      industry: project.industry,
      category: project.category,
      discipline: project.discipline,
      services: project.services,
      overview: project.overview,
      tone: project.tone,
      mockupStyle: project.mockupStyle ?? 'none',
      mockupFit: sanitizeMockupFit(project.mockupFit),
      backdropText: project.backdropText ?? null,
      backdropMetaLeft: project.backdropMetaLeft ?? null,
      backdropMetaRight: project.backdropMetaRight ?? null,
      coverImageUrl: project.coverImageUrl,
      scopeLabel: project.scopeLabel ?? null,
      overviewTitle: project.overviewTitle ?? null,
      overviewImageUrl: project.overviewImageUrl ?? null,
      clientName: project.clientName ?? null,
      timeline: project.timeline ?? null,
      liveUrl: project.liveUrl ?? null,
      repoUrl: project.repoUrl ?? null,
      stackKeys: [...project.stackKeys],
      galleryImages: project.galleryImages.map((g) => ({ ...g })),
      metrics: project.metrics.map((m) => ({ ...m })),
      isFictional: project.isFictional,
      isFeaturedHome: false,
      status: 'draft',
      sortOrder: project.sortOrder + 1,
    },
    sections.map((section) => ({
      sectionKey: section.sectionKey,
      sectionLabel: section.sectionLabel,
      heading: section.heading,
      shortSummary: section.shortSummary ?? null,
      text: section.text,
      deliverables: section.deliverables ? [...section.deliverables] : [],
      images: section.images ? section.images.map((img) => ({ ...img })) : [],
      isNotice: section.isNotice,
    })),
  )
}

// 3. Site Settings
export async function getAdminSiteSettings(): Promise<SiteSettings> {
  const client = getClient()
  const { data, error } = await client.from('site_settings').select('*').eq('id', 1).maybeSingle()
  if (error) throw new Error(error.message)
  if (!data) {
    return {
      ...SITE_SETTINGS,
      workDisclaimer: '',
      robotsIndex: true,
    }
  }

  return {
    siteName: data.site_name || SITE_SETTINGS.siteName,
    tagline: data.tagline || SITE_SETTINGS.tagline,
    officeAddress:
      ((data as Record<string, unknown>).office_address as string | undefined) ||
      SITE_SETTINGS.officeAddress,
    contactEmail: data.contact_email || SITE_SETTINGS.contactEmail,
    whatsappNumber: data.whatsapp_number ?? SITE_SETTINGS.whatsappNumber ?? '',
    whatsappMessage: data.whatsapp_message ?? SITE_SETTINGS.whatsappMessage ?? '',
    responseTimeText: data.response_time_text || SITE_SETTINGS.responseTimeText,
    copyrightStartYear: data.copyright_start_year ?? SITE_SETTINGS.copyrightStartYear,
    workDisclaimer: data.work_disclaimer,
    robotsIndex: data.robots_index,
    navLinks: asArray<NavItem>(data.nav_links, SITE_SETTINGS.navLinks),
    footerServices: asArray<NavItem>(data.footer_services, SITE_SETTINGS.footerServices),
    footerCompany: asArray<NavItem>(data.footer_company, SITE_SETTINGS.footerCompany),
    socialLinks: asArray<SocialLink>(data.social_links, SITE_SETTINGS.socialLinks),
    legalLinks: asArray<SocialLink>(data.legal_links, SITE_SETTINGS.legalLinks),
  }
}

export async function saveSiteSettings(settings: SiteSettings): Promise<SiteSettings> {
  const client = getClient()
  const payload = {
    id: 1,
    site_name: settings.siteName.trim(),
    tagline: settings.tagline.trim(),
    contact_email: settings.contactEmail.trim(),
    whatsapp_number: normalizeWhatsAppNumber(settings.whatsappNumber),
    whatsapp_message: (settings.whatsappMessage ?? '').trim(),
    response_time_text: settings.responseTimeText.trim(),
    copyright_start_year: settings.copyrightStartYear,
    work_disclaimer: (settings.workDisclaimer ?? '').trim(),
    robots_index: Boolean(settings.robotsIndex),
    nav_links: settings.navLinks as unknown as Json,
    footer_services: settings.footerServices as unknown as Json,
    footer_company: settings.footerCompany as unknown as Json,
    social_links: settings.socialLinks as unknown as Json,
    legal_links: settings.legalLinks as unknown as Json,
  }

  const { error } = await client.from('site_settings').upsert(payload, { onConflict: 'id' })
  if (error) throw new Error(error.message)
  return getAdminSiteSettings()
}

// 4. Partner Logos CRUD
function mapPartnerLogo(row: PartnerLogoRow): PartnerLogoRecord {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    shortLabel: row.short_label,
    shape: row.shape,
    imageUrl: row.image_url,
    darkImageUrl: row.dark_image_url,
    sortOrder: row.sort_order,
    isActive: row.is_active,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

function slugifyLogo(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export async function listAllPartnerLogos(): Promise<PartnerLogoRecord[]> {
  const client = getClient()
  const { data, error } = await client
    .from('partner_logos')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })
  if (error) throw new Error(error.message)
  return (data ?? []).map(mapPartnerLogo)
}

export async function savePartnerLogo(input: PartnerLogoInput): Promise<PartnerLogoRecord> {
  const client = getClient()
  const slug = slugifyLogo(input.slug || input.name) || `partner-${Date.now()}`
  const payload = {
    slug,
    name: input.name.trim(),
    short_label: (input.shortLabel || input.name).trim(),
    shape: input.shape,
    image_url: input.imageUrl.trim(),
    dark_image_url: input.darkImageUrl?.trim() || null,
    sort_order: input.sortOrder,
    is_active: input.isActive,
  }

  if (input.id) {
    const { data, error } = await client
      .from('partner_logos')
      .update(payload)
      .eq('id', input.id)
      .select('*')
      .single()
    if (error) throw new Error(error.message)
    return mapPartnerLogo(data)
  }

  const { data, error } = await client.from('partner_logos').insert(payload).select('*').single()
  if (error) throw new Error(error.message)
  return mapPartnerLogo(data)
}

export async function deletePartnerLogo(id: string): Promise<void> {
  const client = getClient()
  const { error } = await client.from('partner_logos').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

export async function reorderPartnerLogos(orderedIds: string[]): Promise<void> {
  const client = getClient()
  const results = await Promise.all(
    orderedIds.map((id, idx) =>
      client
        .from('partner_logos')
        .update({ sort_order: idx + 1 })
        .eq('id', id),
    ),
  )
  const failed = results.find((res) => res.error)
  if (failed?.error) throw new Error(failed.error.message)
}

export async function seedDefaultPartnerLogos(): Promise<PartnerLogoRecord[]> {
  const client = getClient()
  const rows = PARTNER_LOGOS.map((item, idx) => ({
    slug: item.id,
    name: item.name,
    short_label: item.shortLabel,
    shape: item.shape,
    image_url: item.imageUrl,
    dark_image_url: item.darkImageUrl ?? null,
    sort_order: idx + 1,
    is_active: true,
  }))

  const { error } = await client.from('partner_logos').upsert(rows, { onConflict: 'slug' })
  if (error) throw new Error(error.message)
  return listAllPartnerLogos()
}

// 5. Certifications CRUD
function mapCertification(row: CertificationRow): CertificationRecord {
  return {
    id: row.id,
    title: row.title,
    issuer: row.issuer,
    period: row.period,
    location: row.location,
    summary: row.summary,
    imageUrl: row.image_url,
    sortOrder: row.sort_order,
    isPublished: row.is_published,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export async function listAllCertifications(): Promise<CertificationRecord[]> {
  const client = getClient()
  const { data, error } = await client
    .from('certifications')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })
  if (error) throw new Error(error.message)
  return (data ?? []).map(mapCertification)
}

export async function saveCertification(input: CertificationInput): Promise<CertificationRecord> {
  const client = getClient()
  const payload = {
    title: input.title.trim(),
    issuer: input.issuer.trim(),
    period: input.period.trim(),
    location: input.location.trim(),
    summary: input.summary.trim(),
    image_url: input.imageUrl.trim(),
    sort_order: input.sortOrder,
    is_published: input.isPublished,
  }

  if (input.id) {
    const { data, error } = await client
      .from('certifications')
      .update(payload)
      .eq('id', input.id)
      .select('*')
      .single()
    if (error) throw new Error(error.message)
    return mapCertification(data)
  }

  const { data, error } = await client.from('certifications').insert(payload).select('*').single()
  if (error) throw new Error(error.message)
  return mapCertification(data)
}

export async function deleteCertification(id: string): Promise<void> {
  const client = getClient()
  const { error } = await client.from('certifications').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

export async function seedDefaultCertifications(): Promise<CertificationRecord[]> {
  const client = getClient()
  const { count, error: countErr } = await client
    .from('certifications')
    .select('id', { count: 'exact', head: true })
  if (countErr) throw new Error(countErr.message)
  if ((count ?? 0) > 0) {
    return listAllCertifications()
  }

  const rows = CERTIFICATIONS_LIST.map((item, idx) => ({
    title: item.title,
    issuer: item.issuer,
    period: item.period,
    location: item.location,
    summary: item.summary,
    image_url: item.imageUrl,
    sort_order: idx + 1,
    is_published: true,
  }))

  const { error } = await client.from('certifications').insert(rows)
  if (error) throw new Error(error.message)
  return listAllCertifications()
}
