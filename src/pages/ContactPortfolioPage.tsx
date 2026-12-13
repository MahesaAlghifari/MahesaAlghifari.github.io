import { useState } from 'react'
import { useRouteLoaderData } from 'react-router'
import { SITE_SETTINGS } from '@/data/site'
import { useCopyFeedback } from '@/hooks/useCopyFeedback'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { SiteSettings } from '@/types'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'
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
import { SectionOrnaments } from '@/components/prototypes/SectionOrnaments'

const SERVICE_OPTIONS = ['Design / UI/UX', 'Web & AI Dev', 'Photographer'] as const
type ServiceOption = (typeof SERVICE_OPTIONS)[number]

export default function ContactPortfolioPage() {
  const settings = (useRouteLoaderData('root') as SiteSettings | undefined) ?? SITE_SETTINGS
  const [theme] = useUnifiedThemeMode()
  const isDark = theme === 'dark'
  const { copied, copy } = useCopyFeedback(2000)

  const [selectedService, setSelectedService] = useState<ServiceOption>('Web & AI Dev')
  const [senderName, setSenderName] = useState('')
  const [projectBrief, setProjectBrief] = useState('')

  usePageMeta(
    'Contact | Mahesa Alghifari',
    'Start a design, web & AI engineering, or photography collaboration with Mahesa Alghifari.',
  )

  const trimmedName = senderName.trim()
  const trimmedBrief = projectBrief.trim()

  const structuredMessage = [
    `Hello Mahesa, I would like to discuss a ${selectedService} project.`,
    trimmedName ? `Name: ${trimmedName}` : null,
    trimmedBrief ? `Project Summary: ${trimmedBrief}` : null,
  ]
    .filter(Boolean)
    .join('\n')

  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, structuredMessage)
  const emailHref = `mailto:${settings.contactEmail}?subject=${encodeURIComponent(
    `[Portfolio · ${selectedService}] Inquiry${trimmedName ? ` from ${trimmedName}` : ''}`,
  )}&body=${encodeURIComponent(structuredMessage)}`

  const accentText = isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'

  const inputClass = isDark
    ? 'w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 font-sans text-sm text-white placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none'
    : 'w-full rounded-2xl border border-zinc-300/90 bg-white/85 px-4 py-3 font-sans text-sm text-[#0B0D12] placeholder:text-zinc-400 focus:border-[#245bdb] focus:outline-none'

  const socialIconClass = isDark
    ? 'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-transparent text-zinc-300 transition-colors hover:border-[#93C5FD] hover:text-[#93C5FD]'
    : 'inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300/90 bg-white/75 text-zinc-700 transition-colors hover:border-[#245bdb] hover:text-[#245bdb]'

  return (
    <div
      className={`relative overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#08090C] text-[#F4F4F5]' : 'bg-[#F4F8FD] text-[#0B0D12]'
      }`}
    >
      <PageBackdrop theme={theme} />

      <section className="relative z-10 flex min-h-[100svh] flex-col justify-center bg-transparent pt-28 pb-16 sm:pt-32 sm:pb-24">
        <SectionOrnaments variant="highlights" theme={theme} />

        <div className="shell relative z-10 space-y-12">
          {/* Header */}
          <div className="mx-auto max-w-3xl space-y-5 text-center">
            <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
              01 / Direct Collaboration
            </span>
            <h1
              className={`font-display text-[clamp(34px,5.2vw,64px)] tracking-[-0.035em] leading-[1.04] ${
                isDark ? 'text-white' : 'text-[#0B0D12]'
              }`}
            >
              <span className="font-light">Let&rsquo;s build something </span>
              <span className="font-extrabold">sharp, functional &amp; lasting.</span>
            </h1>
            <p className={`mx-auto max-w-xl font-sans text-sm leading-relaxed font-light sm:text-base ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
              Compose your project inquiry below and open it directly via WhatsApp or Email—no forms lost in queues.
            </p>
          </div>

          {/* Interactive Inquiry Composer */}
          <div
            className={`mx-auto max-w-2xl space-y-6 rounded-3xl border p-6 backdrop-blur-md sm:p-8 ${
              isDark
                ? 'border-white/12 bg-[#0E131D]/85 shadow-[0_24px_60px_rgba(0,0,0,0.45)]'
                : 'border-zinc-200/80 bg-white/85 shadow-[0_20px_50px_rgba(11,13,18,0.08)]'
            }`}
          >
            <div className="space-y-2.5 text-center">
              <p
                className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                Select Service Focus
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {SERVICE_OPTIONS.map((option) => {
                  const active = selectedService === option
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedService(option)}
                      aria-pressed={active}
                      className={`rounded-full border px-4 py-2 font-sans text-xs font-medium transition-colors ${
                        active
                          ? isDark
                            ? 'border-[#3B82F6] bg-[#3B82F6] font-semibold text-white'
                            : 'border-[#0B0D12] bg-[#0B0D12] font-semibold text-white'
                          : isDark
                            ? 'border-white/15 bg-white/[0.04] text-zinc-300 hover:border-white/35 hover:text-white'
                            : 'border-zinc-300 bg-white text-zinc-700 hover:border-[#0B0D12] hover:text-[#0B0D12]'
                      }`}
                    >
                      {option}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className={`mb-1.5 block font-sans text-xs font-medium ${
                    isDark ? 'text-zinc-300' : 'text-zinc-700'
                  }`}
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Nadia from Studio"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-brief"
                  className={`mb-1.5 block font-sans text-xs font-medium ${
                    isDark ? 'text-zinc-300' : 'text-zinc-700'
                  }`}
                >
                  Short Project Brief
                </label>
                <textarea
                  id="contact-brief"
                  rows={4}
                  value={projectBrief}
                  onChange={(e) => setProjectBrief(e.target.value)}
                  placeholder="Goals, timeline, or role details..."
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 py-3 font-sans text-sm font-semibold text-white transition-colors ${
                    isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                  }`}
                >
                  <IconMessage className="h-4 w-4" />
                  <span>Send via WhatsApp</span>
                  <IconArrowUpRight className="h-4 w-4" />
                </a>
              )}

              <a
                href={emailHref}
                className={`inline-flex min-h-12 items-center gap-2 rounded-full border px-6 py-3 font-sans text-sm font-medium transition-colors ${
                  isDark
                    ? 'border-white/15 bg-white/[0.04] text-zinc-200 hover:border-white/40 hover:text-white'
                    : 'border-zinc-300 bg-white text-[#0B0D12] hover:border-[#0B0D12]'
                }`}
              >
                <IconMail className="h-4 w-4" />
                <span>Send via Email</span>
              </a>
            </div>
          </div>

          {/* Center-Aligned 3-Column Hairline Strip */}
          <div
            className={`mx-auto max-w-4xl grid grid-cols-1 gap-8 border-t pt-8 text-center sm:grid-cols-3 ${
              isDark ? 'border-white/10' : 'border-zinc-200/80'
            }`}
          >
            {/* Email + Copy */}
            <div className="space-y-2.5">
              <p
                className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                Email
              </p>
              <a
                href={`mailto:${settings.contactEmail}`}
                className={`block break-all font-display text-base font-bold tracking-tight transition-colors sm:text-lg ${
                  isDark ? 'text-white hover:text-[#93C5FD]' : 'text-[#0B0D12] hover:text-[#245bdb]'
                }`}
              >
                {settings.contactEmail}
              </a>
              <button
                type="button"
                onClick={() => void copy(settings.contactEmail)}
                className={`mx-auto inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-sans text-xs font-medium transition-colors ${
                  isDark
                    ? 'border-white/15 text-zinc-300 hover:border-white/35 hover:text-white'
                    : 'border-zinc-300 bg-white/75 text-zinc-700 hover:border-[#0B0D12] hover:text-[#0B0D12]'
                }`}
              >
                {copied ? (
                  <>
                    <IconCheck className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <IconCopy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Location & Availability */}
            <div className="space-y-2">
              <p
                className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                Location
              </p>
              <p className={`font-display text-base font-bold tracking-tight sm:text-lg ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                Bogor / South Jakarta
              </p>
              <span
                className={`mx-auto inline-flex items-center justify-center gap-1.5 font-sans text-xs font-medium ${
                  isDark ? 'text-emerald-400' : 'text-emerald-700'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-emerald-400' : 'bg-emerald-500'}`}
                />
                <span>Available · Remote &amp; On-Site</span>
              </span>
            </div>

            {/* Social Icons */}
            <div className="space-y-2.5">
              <p
                className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                Socials
              </p>
              <div className="flex items-center justify-center gap-2.5">
                <a
                  href="https://www.instagram.com/mahesaal19"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram (@mahesaal19)"
                  title="Instagram (@mahesaal19)"
                  className={socialIconClass}
                >
                  <IconInstagram className="h-4 w-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mahesaalghifari/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (Mahesa Alghifari)"
                  title="LinkedIn (Mahesa Alghifari)"
                  className={socialIconClass}
                >
                  <IconLinkedin className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/MahesaAlghifari"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (MahesaAlghifari)"
                  title="GitHub (MahesaAlghifari)"
                  className={socialIconClass}
                >
                  <IconGithub className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
