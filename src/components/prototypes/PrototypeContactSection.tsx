import { useState } from 'react'
import { useCopyFeedback } from '@/hooks/useCopyFeedback'
import type { ProjectDiscipline, SiteSettings } from '@/types'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import {
  DisciplineIcon,
  IconCheck,
  IconCopy,
  IconGithub,
  IconInstagram,
  IconLinkedin,
  IconMail,
  IconMessage,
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
      ? 'bg-gradient-to-b from-white to-[#EEF4FA] text-[#0B0D12]'
      : variantStyle === 'darkroom'
        ? 'bg-[#08090C] text-white'
        : 'bg-[#0A0B0E] pt-14 pb-8 text-white sm:pt-18 sm:pb-12'

  const panelClass = isDark
    ? 'border-white/12 bg-[#111318]'
    : 'border-zinc-200 bg-white shadow-xs'

  const pillInactive = isDark
    ? 'border-white/12 bg-[#08090C] text-zinc-400 hover:border-white/30 hover:text-white'
    : 'border-zinc-200 bg-[#F7FAFD] text-zinc-600 hover:border-zinc-400 hover:text-[#0B0D12]'

  const pillActive = isDark
    ? 'border-[#3B82F6] bg-[#3B82F6] text-white'
    : 'border-[#0B0D12] bg-[#0B0D12] text-white'

  const iconBtnClass = isDark
    ? 'border-white/15 bg-white/[0.03] text-zinc-200 hover:border-white/35 hover:text-white'
    : 'border-zinc-300 bg-white text-[#0B0D12] hover:border-[#0B0D12]'

  return (
    <section
      id="contact"
      className={`scroll-mt-24 ${variantStyle === 'hybrid' ? '' : 'py-14 sm:py-20'} ${sectionBg}`}
    >
      <div className="shell">
        <div className={`rounded-3xl border p-6 sm:p-10 ${panelClass}`}>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Select project topic">
                {TOPICS.map((topic) => {
                  const active = selectedTopic === topic.value
                  return (
                    <button
                      key={topic.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedTopic(topic.value)}
                      className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                        active ? pillActive : pillInactive
                      }`}
                    >
                      <DisciplineIcon discipline={topic.value} className="h-3.5 w-3.5" />
                      <span>{topic.label}</span>
                    </button>
                  )
                })}
              </div>

              <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                {variantStyle === 'darkroom' ? 'Book a Build or Shoot.' : 'Let’s Build & Capture.'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold text-white transition-colors ${
                    isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                  }`}
                >
                  <IconMessage className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              )}

              <a
                href={emailHref}
                className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold transition-colors ${
                  isDark
                    ? 'bg-white text-[#0A0B0E] hover:bg-[#93C5FD]'
                    : 'border border-zinc-300 bg-white text-[#0B0D12] hover:border-[#0B0D12]'
                }`}
              >
                <IconMail className="h-4 w-4" />
                <span>Email</span>
              </a>

              <button
                type="button"
                onClick={() => void copy(settings.contactEmail)}
                className={`inline-flex h-11 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors ${iconBtnClass}`}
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

              <a
                href="https://github.com/MahesaAlghifari"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${iconBtnClass}`}
              >
                <IconGithub className="h-4 w-4" />
              </a>

              <a
                href="#photography"
                aria-label="Instagram"
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${iconBtnClass}`}
              >
                <IconInstagram className="h-4 w-4" />
              </a>

              <a
                href="#work"
                aria-label="LinkedIn"
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${iconBtnClass}`}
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
