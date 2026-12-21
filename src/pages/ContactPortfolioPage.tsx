import { Link, useRouteLoaderData } from 'react-router'
import { SITE_SETTINGS } from '@/data/site'
import { CONTACT_PAGE_COPY, SHARED_COPY } from '@/data/translations'
import { useCopyFeedback } from '@/hooks/useCopyFeedback'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { SiteSettings } from '@/types'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'
import { pickLang, useSiteLanguage } from '@/utils/siteLanguage'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { PageBackdrop } from '@/components/prototypes/PageBackdrop'
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconGithub,
  IconInstagram,
  IconLinkedin,
  IconMail,
  IconMessage,
} from '@/components/prototypes/PortfolioIcons'

const LINKEDIN_URL = 'https://www.linkedin.com/in/mahesaalghifari/'
const INSTAGRAM_URL = 'https://www.instagram.com/mahesaal19'
const GITHUB_URL = 'https://github.com/MahesaAlghifari'

function formatDisplayPhone(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, '')
  if (digits.startsWith('62') && digits.length >= 11) {
    const rest = digits.slice(2)
    return `+62 ${rest.slice(0, 3)}-${rest.slice(3, 7)}-${rest.slice(7)}`
  }
  return `+${digits || '6287767279345'}`
}

/** Renders /contact ("Let's Talk") with direct Swiss-editorial WhatsApp, Email, and LinkedIn channels (no form). */
export default function ContactPortfolioPage() {
  const settings = (useRouteLoaderData('root') as SiteSettings | undefined) ?? SITE_SETTINGS
  const [theme] = useUnifiedThemeMode()
  const [lang] = useSiteLanguage()
  const isDark = theme === 'dark'
  const { copied, copy } = useCopyFeedback(2000)

  usePageMeta(
    pickLang(lang, CONTACT_PAGE_COPY.metaTitle),
    pickLang(lang, CONTACT_PAGE_COPY.metaDesc),
  )

  const inquiryMessage =
    settings.whatsappMessage?.trim() ||
    (lang === 'id'
      ? 'Halo Mahesa, saya ingin berdiskusi tentang proyek desain atau web.'
      : 'Hello Mahesa, I would like to discuss a design or web project.')
  const whatsappUrl =
    buildWhatsAppUrl(settings.whatsappNumber, inquiryMessage) ||
    `https://wa.me/6287767279345?text=${encodeURIComponent(inquiryMessage)}`
  const emailHref = `mailto:${settings.contactEmail}?subject=${encodeURIComponent(
    '[Portfolio] Direct Inquiry',
  )}&body=${encodeURIComponent(inquiryMessage)}`
  const displayPhone = formatDisplayPhone(settings.whatsappNumber ?? '6287767279345')

  const accentText = isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-500'
  const bodyText = isDark ? 'text-zinc-300' : 'text-zinc-700'
  const divideSection = isDark ? 'divide-white/10 border-white/10' : 'divide-zinc-200/80 border-zinc-200/80'

  const primaryBtnClass = `inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-6 py-2.5 font-sans text-xs font-semibold text-white transition-colors sm:w-auto ${
    isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
  }`

  const secondaryBtnClass = `inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border px-5 py-2.5 font-sans text-xs font-medium transition-colors sm:w-auto ${
    isDark
      ? 'border-white/15 bg-white/[0.04] text-white hover:border-[#3B82F6] hover:text-[#93C5FD]'
      : 'border-zinc-300 bg-white/80 text-[#0B0D12] hover:border-[#245bdb] hover:text-[#245bdb]'
  }`

  const socialPillClass = `inline-flex min-h-10 items-center justify-center gap-2 rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium transition-colors ${
    isDark
      ? 'border-white/12 bg-white/[0.03] text-zinc-300 hover:border-[#93C5FD]/50 hover:text-white'
      : 'border-zinc-300/80 bg-white/75 text-zinc-700 hover:border-[#245bdb] hover:text-[#245bdb]'
  }`

  const channelRowClass = `grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12 lg:items-center lg:gap-8 ${
    isDark
      ? 'rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-8'
      : 'rounded-2xl border border-zinc-200/80 bg-white/75 p-5 sm:p-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-8'
  }`

  return (
    <div
      className={`relative overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#08090C] text-[#F4F4F5]' : 'bg-[#F4F8FD] text-[#0B0D12]'
      }`}
    >
      <PageBackdrop theme={theme} />

      {/* Section 1: Header Intro */}
      <section className="relative z-10 bg-transparent pt-24 pb-8 sm:pt-36 sm:pb-16">
        <div className="shell max-w-5xl space-y-6 text-center sm:text-left">
          <div className="space-y-4">
            <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
              {pickLang(lang, CONTACT_PAGE_COPY.eyebrow)}
            </span>

            <h1
              className={`font-display text-[clamp(30px,5.4vw,64px)] tracking-[-0.035em] leading-[1.04] ${
                isDark ? 'text-white' : 'text-[#0B0D12]'
              }`}
            >
              <span className="font-light">{pickLang(lang, CONTACT_PAGE_COPY.h1Light)}</span>
              <span className="font-extrabold">{pickLang(lang, CONTACT_PAGE_COPY.h1Bold)}</span>
            </h1>

            <p className={`mx-auto max-w-2xl font-sans text-sm leading-relaxed font-light sm:mx-0 sm:text-base ${bodyText}`}>
              {pickLang(lang, CONTACT_PAGE_COPY.intro)}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-sans text-xs font-medium sm:justify-start">
            <span
              className={`inline-flex items-center gap-1.5 ${
                isDark ? 'text-emerald-400' : 'text-emerald-700'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${isDark ? 'bg-emerald-400' : 'bg-emerald-500'}`}
              />
              <span>{pickLang(lang, SHARED_COPY.status.available)}</span>
            </span>
            <span aria-hidden="true" className={mutedText}>
              ·
            </span>
            <span className={bodyText}>
              {lang === 'id' ? 'Bogor / Jakarta Selatan' : 'Bogor / South Jakarta'}
            </span>
            <span aria-hidden="true" className={mutedText}>
              ·
            </span>
            <span className={mutedText}>{pickLang(lang, CONTACT_PAGE_COPY.readyLabel)}</span>
          </div>
        </div>
      </section>

      {/* Section 2: 3 Direct Contact Channels (Mobile Cards + 12-Column Swiss Editorial Desktop) */}
      <section className="relative z-10 bg-transparent">
        <div className="shell max-w-5xl">
          <div className={`space-y-4 lg:space-y-0 lg:divide-y lg:border-y ${divideSection}`}>
            {/* 01: WhatsApp */}
            <article className={channelRowClass}>
              <div className="space-y-1.5 lg:col-span-4">
                <span className={`block font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${mutedText}`}>
                  {pickLang(lang, CONTACT_PAGE_COPY.waEyebrow)}
                </span>
                <div className="flex items-center gap-2.5">
                  <IconMessage className={`h-5 w-5 shrink-0 ${accentText}`} />
                  <h2 className={`font-display text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                    WhatsApp
                  </h2>
                </div>
                <p className={`font-sans text-sm font-medium ${accentText}`}>{displayPhone}</p>
              </div>

              <p className={`font-sans text-sm leading-relaxed font-light lg:col-span-5 sm:text-base ${bodyText}`}>
                {pickLang(lang, CONTACT_PAGE_COPY.waDesc)}
              </p>

              <div className="lg:col-span-3 lg:text-right">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={primaryBtnClass}
                >
                  <span>{pickLang(lang, CONTACT_PAGE_COPY.waBtn)}</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>

            {/* 02: Email */}
            <article className={channelRowClass}>
              <div className="space-y-1.5 lg:col-span-4">
                <span className={`block font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${mutedText}`}>
                  {pickLang(lang, CONTACT_PAGE_COPY.emailEyebrow)}
                </span>
                <div className="flex items-center gap-2.5">
                  <IconMail className={`h-5 w-5 shrink-0 ${accentText}`} />
                  <h2 className={`font-display text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                    Email
                  </h2>
                </div>
                <p className={`break-words font-sans text-sm font-medium ${accentText}`}>{settings.contactEmail}</p>
              </div>

              <p className={`font-sans text-sm leading-relaxed font-light lg:col-span-5 sm:text-base ${bodyText}`}>
                {pickLang(lang, CONTACT_PAGE_COPY.emailDesc)}
              </p>

              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap lg:col-span-3 lg:justify-end">
                <a href={emailHref} className={primaryBtnClass}>
                  <span>{pickLang(lang, CONTACT_PAGE_COPY.sendEmail)}</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => void copy(settings.contactEmail)}
                  className={secondaryBtnClass}
                >
                  {copied ? (
                    <>
                      <IconCheck className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{pickLang(lang, CONTACT_PAGE_COPY.copied)}</span>
                    </>
                  ) : (
                    <>
                      <IconCopy className="h-3.5 w-3.5" />
                      <span>{pickLang(lang, CONTACT_PAGE_COPY.copy)}</span>
                    </>
                  )}
                </button>
              </div>
            </article>

            {/* 03: LinkedIn */}
            <article className={channelRowClass}>
              <div className="space-y-1.5 lg:col-span-4">
                <span className={`block font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${mutedText}`}>
                  {pickLang(lang, CONTACT_PAGE_COPY.liEyebrow)}
                </span>
                <div className="flex items-center gap-2.5">
                  <IconLinkedin className={`h-5 w-5 shrink-0 ${accentText}`} />
                  <h2 className={`font-display text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                    LinkedIn
                  </h2>
                </div>
                <p className={`font-sans text-sm font-medium ${accentText}`}>linkedin.com/in/mahesaalghifari</p>
              </div>

              <p className={`font-sans text-sm leading-relaxed font-light lg:col-span-5 sm:text-base ${bodyText}`}>
                {pickLang(lang, CONTACT_PAGE_COPY.liDesc)}
              </p>

              <div className="lg:col-span-3 lg:text-right">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={secondaryBtnClass}
                >
                  <span>{pickLang(lang, CONTACT_PAGE_COPY.connectLi)}</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 3: Bottom Minimal Strip */}
      <section className="relative z-10 bg-transparent pt-10 pb-16 sm:pb-24">
        <div className="shell max-w-5xl">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start sm:gap-3">
              <span className={`w-full font-sans text-sm font-light sm:w-auto ${bodyText}`}>
                {pickLang(lang, CONTACT_PAGE_COPY.preferExploring)}
              </span>
              <Link to="/work" className={socialPillClass}>
                <span>{pickLang(lang, CONTACT_PAGE_COPY.browseWork)}</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link to="/service" className={socialPillClass}>
                <span>{pickLang(lang, CONTACT_PAGE_COPY.services)}</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-end">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={socialPillClass}
              >
                <IconInstagram className="h-3.5 w-3.5" />
                <span>@mahesaal19</span>
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={socialPillClass}
              >
                <IconGithub className="h-3.5 w-3.5" />
                <span>MahesaAlghifari</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
