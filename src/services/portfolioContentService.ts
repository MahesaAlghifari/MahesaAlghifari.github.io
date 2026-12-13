import {
  CERTIFICATIONS_LIST,
  type CertificationItem,
  PARTNER_LOGOS,
  type PartnerLogoItem,
} from '@/data/portfolioExtended'
import { hasSupabase, supabase } from '@/lib/supabase'

/** Fetches active partner logos from Supabase with static fallback when unconfigured or empty. */
export async function getPartnerLogos(): Promise<PartnerLogoItem[]> {
  if (!hasSupabase() || !supabase) {
    return PARTNER_LOGOS
  }

  try {
    const { data, error } = await supabase
      .from('partner_logos')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })

    if (error || !data || data.length === 0) {
      return PARTNER_LOGOS
    }

    return data.map((row) => ({
      id: row.slug,
      name: row.name,
      shortLabel: row.short_label,
      shape: row.shape,
      imageUrl: row.image_url,
      ...(row.dark_image_url ? { darkImageUrl: row.dark_image_url } : {}),
    }))
  } catch {
    return PARTNER_LOGOS
  }
}

/** Fetches published certifications from Supabase with static fallback when unconfigured or empty. */
export async function getCertifications(): Promise<CertificationItem[]> {
  if (!hasSupabase() || !supabase) {
    return CERTIFICATIONS_LIST
  }

  try {
    const { data, error } = await supabase
      .from('certifications')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })

    if (error || !data || data.length === 0) {
      return CERTIFICATIONS_LIST
    }

    return data.map((row) => ({
      title: row.title,
      issuer: row.issuer,
      period: row.period,
      location: row.location,
      summary: row.summary,
      imageUrl: row.image_url,
    }))
  } catch {
    return CERTIFICATIONS_LIST
  }
}
