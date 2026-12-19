import { Reveal } from '@/components/ui/Reveal'
import { useCopyFeedback } from '@/hooks/useCopyFeedback'
import type { ProjectDiscipline, SiteSettings } from '@/types'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import {
  DisciplineIcon,
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconGithub,
  IconInstagram,
  IconLinkedin,
  IconMessage,
} from './PortfolioIcons'

interface PrototypeContactSectionProps {
  settings: SiteSettings
  variantStyle: 'swiss' | 'darkroom' | 'hybrid'
}

const DISCIPLINE_LABELS: Array<{ value: ProjectDiscipline; label: string }> = [
  { value: 'Design', label: 'Design' },
  { value: 'Web Development', label: 'Web Dev' },
]

export function PrototypeContactSection({ settings, variantStyle }: PrototypeContactSectionProps) {
  const { copied, copy } = useCopyFeedback(2000)

  const isDark = variantStyle === 'darkroom' || variantStyle === 'hybrid'
  const inquiryMessage = settings.whatsappMessage?.trim() || 'Hello Mahesa, I would like to discuss a project.'
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, inquiryMessage)
  const emailHref = `mailto:${settings.contactEmail}?subject=${encodeURIComponent(
    '[Portfolio] Project Inquiry',
  )}&body=${encodeURIComponent(inquiryMessage)}`

  const sectionBg =
    variantStyle === 'swiss'
      ? 'bg-transparent text-[#0B0D12]'
      : variantStyle === 'darkroom'
        ? 'bg-transparent text-white'
        : 'bg-[#0A0B0E] text-white'

  const subtleBtnClass = isDark
    ? 'border-white/15 bg-transparent text-zinc-200 hover:border-white/40 hover:text-white'
    : 'border-zinc-300 bg-white/75 text-[#0B0D12] hover:border-[#0B0D12]'

  const socialIconClass = isDark
    ? 'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-transparent text-zinc-300 transition-colors hover:border-[#93C5FD] hover:text-[#93C5FD]'
    : 'inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300/90 bg-white/75 text-zinc-700 transition-colors hover:border-[#245bdb] hover:text-[#245bdb]'

  return (
    <section
      id="contact"
      className={`relative z-10 scroll-mt-24 py-14 sm:py-20 ${sectionBg}`}
    >
      <div className="shell">
        <Reveal delay={60}>
          {/* Top / Center Editorial Stage */}
          <div className="mx-auto max-w-3xl space-y-6 text-center sm:space-y-7">
          <span
            className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
              isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
            }`}
          >
            05 / Contact
          </span>

          <h2
            className={`font-display text-[clamp(34px,5.2vw,64px)] tracking-[-0.035em] leading-[1.04] ${
              isDark ? 'text-white' : 'text-[#0B0D12]'
            }`}
          >
            <span className="font-light">Let&rsquo;s build something </span>
            <span className="font-extrabold">sharp, functional &amp; lasting.</span>
          </h2>

          {/* Static Non-Clickable Discipline Labels */}
          <div className="hidden flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:flex">
            {DISCIPLINE_LABELS.map((item) => (
              <span
                key={item.value}
                className={`inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.18em] uppercase ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                <DisciplineIcon
                  discipline={item.value}
                  className={`h-3.5 w-3.5 ${isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'}`}
                />
                <span>{item.label}</span>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full px-7 py-3 font-sans text-sm font-semibold text-white transition-colors sm:w-auto ${
                  isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                }`}
              >
                <IconMessage className="h-4 w-4" />
                <span>Start Conversation</span>
                <IconArrowUpRight className="h-4 w-4" />
              </a>
            )}

            <button
              type="button"
              onClick={() => void copy(settings.contactEmail)}
              className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border px-6 py-3 font-sans text-sm font-medium transition-colors sm:w-auto ${subtleBtnClass}`}
            >
              {copied ? (
                <>
                  <IconCheck className="h-4 w-4 text-emerald-500" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <IconCopy className="h-4 w-4" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bottom 3-Column Hairline Contact Strip */}
        <div
          className={`mt-10 grid grid-cols-1 gap-8 border-t pt-8 text-center sm:mt-12 sm:grid-cols-3 ${
            isDark ? 'border-white/10' : 'border-zinc-200/80'
          }`}
        >
          {/* Column 1: Direct Email */}
          <div className="space-y-2">
            <p
              className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                isDark ? 'text-zinc-400' : 'text-zinc-500'
              }`}
            >
              Email
            </p>
            <a
              href={emailHref}
              className={`block break-all font-display text-base font-bold tracking-tight transition-colors sm:text-lg ${
                isDark ? 'text-white hover:text-[#93C5FD]' : 'text-[#0B0D12] hover:text-[#245bdb]'
              }`}
            >
              {settings.contactEmail}
            </a>
          </div>

          {/* Column 2: Location & Availability */}
          <div className="space-y-2">
            <p
              className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                isDark ? 'text-zinc-400' : 'text-zinc-500'
              }`}
            >
              Location
            </p>
            <p
              className={`font-display text-base font-bold tracking-tight sm:text-lg ${
                isDark ? 'text-white' : 'text-[#0B0D12]'
              }`}
            >
              Bogor, Indonesia · GMT+7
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
              <span>Available for projects</span>
            </span>
          </div>

          {/* Column 3: Social Profiles (Icon-Only) */}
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
        </Reveal>
      </div>
    </section>
  )
}
