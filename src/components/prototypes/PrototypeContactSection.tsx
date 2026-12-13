import { useState } from 'react'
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
} from './PortfolioIcons'

interface PrototypeContactSectionProps {
  settings: SiteSettings
  variantStyle: 'swiss' | 'darkroom' | 'hybrid'
}

const TOPICS: Array<{ value: ProjectDiscipline; label: string }> = [
  { value: 'Design', label: 'Design' },
  { value: 'Web Development', label: 'Web Dev' },
  { value: 'Photography', label: 'Photography' },
]

export function PrototypeContactSection({ settings, variantStyle }: PrototypeContactSectionProps) {
  const [selectedTopic, setSelectedTopic] = useState<ProjectDiscipline>('Design')
  const { copied, copy } = useCopyFeedback(2000)

  const isDark = variantStyle === 'darkroom' || variantStyle === 'hybrid'
  const inquiryMessage = `Hello Mahesa, I would like to discuss a ${selectedTopic} project.`
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, inquiryMessage)
  const emailHref = `mailto:${settings.contactEmail}?subject=${encodeURIComponent(
    `[Portfolio] ${selectedTopic} Inquiry`,
  )}&body=${encodeURIComponent(inquiryMessage)}`

  const sectionBg =
    variantStyle === 'swiss'
      ? 'bg-transparent text-[#0B0D12]'
      : variantStyle === 'darkroom'
        ? 'bg-transparent text-white'
        : 'bg-[#0A0B0E] text-white'

  const pillInactive = isDark
    ? 'border-white/12 bg-transparent text-zinc-400 hover:border-white/35 hover:text-white'
    : 'border-zinc-300/80 bg-transparent text-zinc-600 hover:border-[#0B0D12] hover:text-[#0B0D12]'

  const pillActive = isDark
    ? 'border-[#3B82F6] bg-[#3B82F6] text-white'
    : 'border-[#0B0D12] bg-[#0B0D12] text-white'

  const subtleBtnClass = isDark
    ? 'border-white/15 text-zinc-300 hover:border-white/40 hover:text-white'
    : 'border-zinc-300 text-zinc-700 hover:border-[#0B0D12] hover:text-[#0B0D12]'

  return (
    <section
      id="contact"
      className={`relative z-10 flex min-h-[100svh] scroll-mt-24 flex-col justify-center py-16 sm:py-24 ${sectionBg}`}
    >
      <div className="shell">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column — Open Editorial Headline & Topic Selector */}
          <div className="space-y-6 lg:col-span-7">
            <span
              className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${
                isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
              }`}
            >
              06 / Contact
            </span>

            {isDark ? (
              <h2 className="font-display text-[clamp(34px,4.8vw,60px)] tracking-[-0.03em] leading-[1.06] text-white">
                <span className="font-light">Book a </span>
                <span className="font-extrabold">build</span>
                <span className="font-light"> or visual </span>
                <span className="font-extrabold">shoot.</span>
              </h2>
            ) : (
              <h2 className="font-display text-[clamp(34px,4.8vw,60px)] tracking-[-0.03em] leading-[1.06] text-[#0B0D12]">
                <span className="font-light">Let&rsquo;s build something </span>
                <span className="font-extrabold">quiet, sharp &amp; lasting.</span>
              </h2>
            )}

            <p className={`font-sans text-sm font-light ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              Bogor, Indonesia · Available for select commissions
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1" role="group" aria-label="Select project topic">
              {TOPICS.map((topic) => {
                const active = selectedTopic === topic.value
                return (
                  <button
                    key={topic.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedTopic(topic.value)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-4 py-1.5 font-sans text-xs font-medium transition-colors ${
                      active ? pillActive : pillInactive
                    }`}
                  >
                    <DisciplineIcon discipline={topic.value} className="h-3.5 w-3.5" />
                    <span>{topic.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Column — Clean Vertical Actions */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-3">
              <p className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                Direct Email
              </p>
              <a
                href={emailHref}
                className={`block break-all font-display text-xl font-bold tracking-tight transition-colors sm:text-2xl ${
                  isDark ? 'text-white hover:text-[#93C5FD]' : 'text-[#0B0D12] hover:text-[#245bdb]'
                }`}
              >
                {settings.contactEmail}
              </a>
              <button
                type="button"
                onClick={() => void copy(settings.contactEmail)}
                className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 font-sans text-xs font-medium transition-colors ${subtleBtnClass}`}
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

            {whatsappUrl && (
              <div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 py-3 font-sans text-sm font-semibold text-white transition-colors ${
                    isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                  }`}
                >
                  <span>Start WhatsApp Chat</span>
                  <IconArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            )}

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/MahesaAlghifari"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${subtleBtnClass}`}
              >
                <IconGithub className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/mahesaal19"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${subtleBtnClass}`}
              >
                <IconInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/mahesaalghifari/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${subtleBtnClass}`}
              >
                <IconLinkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
