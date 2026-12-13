import type { SiteSettings } from '@/types'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { ArrowIcon } from '@/components/ui/ArrowIcon'

export function BentoCtaCard({ settings }: { settings: SiteSettings }) {
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)

  return (
    <section aria-label="Start a collaboration" className="pt-6 pb-8 sm:pt-8 sm:pb-12">
      <div className="shell">
        <div className="surface-dark flex flex-col justify-between gap-8 rounded-3xl bg-zinc-900 p-8 text-white shadow-sm sm:p-10 lg:flex-row lg:items-end lg:p-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-zinc-200 uppercase">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Open for Collaborations</span>
            </span>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Have a design, web, or photography project in mind?
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
              Let&apos;s build something clean, fast, and memorable together — from product interfaces and full-stack
              websites to visual direction.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${settings.contactEmail}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold tracking-wide text-zinc-900 transition-colors hover:bg-zinc-200"
            >
              <span>Email Mahesa</span>
              <ArrowIcon />
            </a>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:border-white/45 hover:bg-white/15"
              >
                <span>Chat WhatsApp</span>
                <ArrowIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
