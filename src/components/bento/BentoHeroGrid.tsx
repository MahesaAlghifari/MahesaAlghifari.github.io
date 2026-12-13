import { useEffect, useState } from 'react'
import type { SiteSettings } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { ArrowIcon } from '@/components/ui/ArrowIcon'

const DISCIPLINES = [
  {
    title: 'UI/UX & Brand Design',
    description: 'Clean interfaces, design systems, and cohesive brand identity.',
    focus: 'Figma · Systems',
  },
  {
    title: 'Web Development',
    description: 'Fast, responsive React & TypeScript websites built for conversion.',
    focus: 'React · Supabase',
  },
  {
    title: 'Photography',
    description: 'Editorial portraits and minimalist architectural studio storytelling.',
    focus: '35mm · 50mm · 85mm',
  },
] as const

const TOOL_STACK = [
  'Figma',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Next.js',
  'Supabase',
  'Lightroom',
  'Photoshop',
] as const

const SNAPSHOT_METRICS = [
  { value: '4+', label: 'Years Experience' },
  { value: '24+', label: 'Projects Shipped' },
  { value: '3', label: 'Creative Disciplines' },
] as const

function formatBogorTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '--:--:--'
  }
}

export function BentoHeroGrid({ settings }: { settings: SiteSettings }) {
  const [localTime, setLocalTime] = useState<string>(() => formatBogorTime())
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappMessage)
  const contactHref = whatsappUrl ?? `mailto:${settings.contactEmail}`
  const isExternalWa = Boolean(whatsappUrl)

  useEffect(() => {
    const id = window.setInterval(() => {
      setLocalTime(formatBogorTime())
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  function findSocialHref(label: string, fallbackHref: string): { href: string; isDummy: boolean } {
    const match = settings.socialLinks.find(
      (item) => item.label.trim().toLowerCase() === label.toLowerCase() && item.href.trim(),
    )
    if (match?.href) return { href: match.href.trim(), isDummy: false }
    return { href: fallbackHref, isDummy: !/^https?:\/\//i.test(fallbackHref) }
  }

  const github = findSocialHref('GitHub', 'https://github.com/MahesaAlghifari')
  const instagram = findSocialHref('Instagram', '#photography')
  const behance = findSocialHref('Behance', '#work')
  const linkedin = findSocialHref('LinkedIn', '#work')

  const socialGrid = [
    { label: 'Email', sub: settings.contactEmail, href: `mailto:${settings.contactEmail}`, external: false, dummy: false },
    {
      label: 'WhatsApp',
      sub: 'Direct chat',
      href: whatsappUrl ?? `mailto:${settings.contactEmail}`,
      external: Boolean(whatsappUrl),
      dummy: !whatsappUrl,
    },
    { label: 'GitHub', sub: '@MahesaAlghifari', href: github.href, external: true, dummy: github.isDummy },
    { label: 'Instagram', sub: 'Visual frames', href: instagram.href, external: !instagram.isDummy, dummy: instagram.isDummy },
    { label: 'Behance / Dribbble', sub: 'Design archive', href: behance.href, external: !behance.isDummy, dummy: behance.isDummy },
    { label: 'LinkedIn', sub: 'Professional profile', href: linkedin.href, external: !linkedin.isDummy, dummy: linkedin.isDummy },
  ]

  return (
    <section aria-label="Introduction and Disciplines" className="pt-8 pb-6 sm:pt-10 sm:pb-8">
      <div className="shell">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-5 lg:grid-cols-12">
          {/* 1. Tile Intro & Bio (Large, lg:col-span-7) */}
          <article className="flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-6 transition hover:border-zinc-300 hover:shadow-sm sm:p-8 md:col-span-6 lg:col-span-7">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <img
                src={resolveMediaUrl('/media/team/mahesa-alghifari.webp')}
                alt="Mahesa Alghifari portrait"
                className="h-24 w-24 shrink-0 rounded-2xl border border-zinc-200/80 bg-zinc-100 object-cover object-top sm:h-28 sm:w-28"
                loading="eager"
              />
              <div className="min-w-0 space-y-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>Available for Freelance &amp; Projects</span>
                </span>
                <div>
                  <h1 className="font-display text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-[42px]">
                    Mahesa Alghifari
                  </h1>
                  <p className="mt-1.5 font-display text-sm font-semibold text-zinc-500 sm:text-base">
                    Designer · Web Developer · Photographer
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
                I design clear interfaces, engineer fast web applications, and capture intentional visual stories.
                Combining product thinking, clean front-end craft, and editorial photography into cohesive digital
                experiences.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-zinc-900 px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-zinc-700"
                >
                  <span>Explore Work</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href={contactHref}
                  target={isExternalWa ? '_blank' : undefined}
                  rel={isExternalWa ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-2.5 text-xs font-semibold tracking-wide text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
                >
                  <span>Contact Me</span>
                  <ArrowIcon />
                </a>
              </div>
            </div>
          </article>

          {/* 2. Tile 3 Disciplines (lg:col-span-5) */}
          <article className="flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-6 transition hover:border-zinc-300 hover:shadow-sm sm:p-7 md:col-span-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xs font-bold tracking-wider text-zinc-400 uppercase">
                Core Disciplines
              </h2>
              <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
                3 Focus Areas
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {DISCIPLINES.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-zinc-100 bg-zinc-50/75 p-4 transition-colors hover:border-zinc-200 hover:bg-zinc-50 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-zinc-900">{item.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">{item.description}</p>
                  </div>
                  <span className="inline-flex w-fit shrink-0 rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-700">
                    {item.focus}
                  </span>
                </div>
              ))}
            </div>
          </article>

          {/* 3. Tile Location & Local Time (lg:col-span-4) */}
          <article className="flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-6 transition hover:border-zinc-300 hover:shadow-sm sm:p-7 md:col-span-3 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">Location</span>
              <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-600">
                WIB (GMT+7)
              </span>
            </div>

            <div className="my-5">
              <p className="font-display text-xl font-bold tracking-tight text-zinc-900">Bogor, Indonesia</p>
              <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-zinc-900 tabular-nums">
                {localTime}
              </p>
            </div>

            <p className="text-xs font-medium text-zinc-500">Remote-friendly worldwide</p>
          </article>

          {/* 4. Tile Photography Spotlight (lg:col-span-4) */}
          <a
            href="#photography"
            className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200/80 bg-zinc-900 p-5 text-white transition hover:border-zinc-300 hover:shadow-sm md:col-span-3 lg:col-span-4"
          >
            <img
              src={resolveMediaUrl('/media/studio/studio-workspace.webp')}
              alt="Photography spotlight — natural light studio"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="eager"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/25 to-zinc-950/35"
            />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="rounded-full border border-white/25 bg-zinc-950/55 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-xs">
                35mm · f/1.8 · Natural Light
              </span>
            </div>

            <div className="relative z-10 flex items-end justify-between gap-3 pt-10">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-zinc-300 uppercase">Spotlight</p>
                <p className="font-display text-base font-bold text-white">Photography Contact Sheet</p>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-zinc-900 transition-transform group-hover:translate-x-0.5">
                <ArrowIcon />
              </span>
            </div>
          </a>

          {/* 5. Tile Tools & Tech Stack (lg:col-span-4) */}
          <article className="flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-6 transition hover:border-zinc-300 hover:shadow-sm sm:p-7 md:col-span-6 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xs font-bold tracking-wider text-zinc-400 uppercase">
                Tools &amp; Stack
              </h2>
              <span className="text-[11px] font-medium text-zinc-500">Daily toolkit</span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {TOOL_STACK.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-100"
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>

          {/* 6. Tile Snapshot Metrics (lg:col-span-5) */}
          <article className="flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-6 transition hover:border-zinc-300 hover:shadow-sm sm:p-7 md:col-span-6 lg:col-span-5">
            <h2 className="font-display text-xs font-bold tracking-wider text-zinc-400 uppercase">
              Practice Snapshot
            </h2>
            <dl className="mt-5 grid grid-cols-3 gap-3">
              {SNAPSHOT_METRICS.map((metric) => (
                <div key={metric.label} className="rounded-2xl bg-zinc-50 p-3.5 sm:p-4">
                  <dt className="font-display text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
                    {metric.value}
                  </dt>
                  <dd className="mt-1 text-[11px] leading-snug font-medium text-zinc-500 sm:text-xs">
                    {metric.label}
                  </dd>
                </div>
              ))}
            </dl>
          </article>

          {/* 7. Tile Social & Direct Connect (lg:col-span-7) */}
          <article className="flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-6 transition hover:border-zinc-300 hover:shadow-sm sm:p-7 md:col-span-6 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xs font-bold tracking-wider text-zinc-400 uppercase">
                Connect &amp; Channels
              </h2>
              <span className="text-[11px] font-medium text-zinc-500">Reply {settings.responseTimeText.toLowerCase()}</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {socialGrid.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  title={item.dummy ? `${item.label} (dummy placeholder link)` : item.label}
                  className="group flex min-h-11 flex-col justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50/70 px-3.5 py-2.5 transition-colors hover:border-zinc-300 hover:bg-zinc-100"
                >
                  <span className="flex items-center justify-between gap-1 font-display text-xs font-bold text-zinc-900">
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-700">
                      ↗
                    </span>
                  </span>
                  <span className="mt-0.5 truncate text-[11px] text-zinc-500">{item.sub}</span>
                </a>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
