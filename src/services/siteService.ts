import { SITE_SETTINGS } from '@/data/site'
import { hasSupabase, supabase } from '@/lib/supabase'
import type { NavItem, SiteSettings, SocialLink } from '@/types'

const OFFICIAL_CONTACT_EMAIL = SITE_SETTINGS.contactEmail
const OFFICIAL_WHATSAPP_NUMBER = SITE_SETTINGS.whatsappNumber ?? '6287767279345'

function asArray<T>(value: unknown, fallback: T[]): T[] {
  return Array.isArray(value) ? (value as T[]) : fallback
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (hasSupabase() && supabase) {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .maybeSingle()

    if (!error && data) {
      return {
        siteName: data.site_name || SITE_SETTINGS.siteName,
        tagline: data.tagline || SITE_SETTINGS.tagline,
        officeAddress:
          ((data as Record<string, unknown>).office_address as string | undefined) ||
          SITE_SETTINGS.officeAddress,
        contactEmail:
          !data.contact_email ||
          data.contact_email.trim().toLowerCase() === 'hello@dexsdigital.com' ||
          data.contact_email.trim().toLowerCase() === 'dexsinfo@dexsdigital.com'
            ? OFFICIAL_CONTACT_EMAIL
            : data.contact_email,
        whatsappNumber:
          !data.whatsapp_number ||
          data.whatsapp_number.trim() === '6281200000000' ||
          data.whatsapp_number.trim() === '6285117625951'
            ? OFFICIAL_WHATSAPP_NUMBER
            : data.whatsapp_number,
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
  }
  return SITE_SETTINGS
}
