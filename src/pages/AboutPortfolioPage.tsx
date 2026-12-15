import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import {
  ABOUT_FULL_BIO,
  AWARDS_LIST,
  CERTIFICATIONS_LIST,
  type CertificationItem,
  EDUCATION_INFO,
  ORGANIZATIONAL_INFO,
  PROJECT_EXPERIENCE_LIST,
  splitRoleSubtitle,
  VISIBLE_EXPERIENCE_ROWS,
} from '@/data/portfolioExtended'
import { getCertifications } from '@/services/portfolioContentService'
import { usePageMeta } from '@/hooks/usePageMeta'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'
import { AboutPortraitStage, type ExposureMode } from '@/components/prototypes/AboutPortraitStage'
import { PageBackdrop } from '@/components/prototypes/PageBackdrop'
import { ExperienceInstitutionLogo } from '@/components/prototypes/PartnerLogosStrip'
import {
  IconArrowUpRight,
  IconAward,
  IconBriefcase,
  IconGraduationCap,
} from '@/components/prototypes/PortfolioIcons'

const CV_STATS = [
  { value: '15+', label: 'Project' },
  { value: '4+ Yrs', label: 'Experience' },
  { value: '5 Sectors', label: 'Industry' },
  { value: 'Open', label: 'Availability' },
] as const

export default function AboutPortfolioPage() {
  usePageMeta('About | Mahesa Alghifari', ABOUT_FULL_BIO)
  const [theme] = useUnifiedThemeMode()
  const isDark = theme === 'dark'
  const [exposureMode, setExposureMode] = useState<ExposureMode>('natural')
  const [openWorkIdx, setOpenWorkIdx] = useState<number>(0)
  const [openProjectIdx, setOpenProjectIdx] = useState<number>(0)
  const [certifications, setCertifications] = useState<CertificationItem[]>(CERTIFICATIONS_LIST)
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null)

  useEffect(() => {
    let active = true
    void getCertifications().then((items) => {
      if (active) setCertifications(items)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!activeCert) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCert(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeCert])

  const accentText = isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-500'
  const bodyText = isDark ? 'text-zinc-300' : 'text-zinc-600'
  const dividerBorder = isDark ? 'border-white/10' : 'border-zinc-200/80'

  return (
    <div
      className={`relative overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#08090C] text-[#F4F4F5]' : 'bg-[#F4F8FD] text-[#0B0D12]'
      }`}
    >
      <PageBackdrop theme={theme} />

      {/* Section 1: Asymmetric Profile Split */}
      <section className="relative z-10 bg-transparent pt-28 pb-12 sm:pt-36 sm:pb-24">
        <div className="shell">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Alpha Cutout Portrait */}
            <div className="flex flex-col items-center lg:col-span-5">
              <div className="w-full max-w-[290px] sm:max-w-[340px]">
                <AboutPortraitStage
                  isDark={isDark}
                  exposureMode={exposureMode}
                  onChangeExposure={setExposureMode}
                />

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-[11px] font-medium tracking-[0.14em] uppercase ${
                      isDark ? 'bg-emerald-500/12 text-emerald-400' : 'bg-emerald-500/10 text-emerald-700'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-emerald-400' : 'bg-emerald-500'}`} />
                    Available
                  </span>
                </div>
              </div>
            </div>

            {/* Right: CV Intro & 4 Key Stats */}
            <div className="space-y-7 lg:col-span-7">
              <div className="space-y-3">
                <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                  About Me · Curriculum Vitae
                </span>
                <h1
                  className={`font-display text-[clamp(30px,5.4vw,64px)] leading-[1.02] tracking-[-0.035em] ${
                    isDark ? 'text-white' : 'text-[#0B0D12]'
                  }`}
                >
                  <span className="font-light">Mahesa </span>
                  <span className="font-extrabold">Alghifari</span>
                </h1>
                <p className={`font-display text-lg font-medium tracking-tight sm:text-xl ${accentText}`}>
                  Designer &amp; Web Developer
                </p>
              </div>

              <p className={`font-sans text-sm leading-[1.75] font-light sm:text-base ${bodyText}`}>
                {ABOUT_FULL_BIO}
              </p>

              <div className={`hidden grid-cols-2 gap-6 border-y py-6 sm:grid sm:grid-cols-4 ${dividerBorder}`}>
                {CV_STATS.map((stat) => (
                  <div key={stat.label} className="space-y-1">
                    <p
                      className={`font-display text-xl font-extrabold tracking-tight sm:text-2xl ${
                        isDark ? 'text-white' : 'text-[#0B0D12]'
                      }`}
                    >
                      {stat.value}
                    </p>
                    <p className={`font-sans text-[11px] font-medium tracking-[0.16em] uppercase ${mutedText}`}>
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/work"
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 font-sans text-xs font-semibold text-white transition-colors ${
                    isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                  }`}
                >
                  <span>Explore Work</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/contact"
                  className={`inline-flex min-h-11 items-center rounded-full border px-6 py-2.5 font-sans text-xs font-medium transition-colors ${
                    isDark
                      ? 'border-white/15 bg-white/[0.04] text-white hover:border-[#3B82F6] hover:text-[#93C5FD]'
                      : 'border-zinc-300 bg-white/80 text-[#0B0D12] hover:border-[#245bdb] hover:text-[#245bdb]'
                  }`}
                >
                  Contact Mahesa
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 01 / Education & Organization (Asymmetric Milestone Split) */}
      <section className="relative z-10 bg-transparent py-14 sm:py-20">
        <div className="shell space-y-10">
          <div>
            <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
              01 / Academic &amp; Leadership
            </span>
            <h2 className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
              <span className="font-light">Education &amp; </span>
              <span className="font-extrabold">Organization</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Anchor: Academic Milestone */}
            <article className="space-y-5 lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <IconGraduationCap className={`h-5 w-5 ${accentText}`} />
                <span className={`font-sans text-xs font-semibold tracking-[0.16em] uppercase ${accentText}`}>
                  {EDUCATION_INFO.period} · {EDUCATION_INFO.location}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className={`font-display text-2xl font-extrabold tracking-tight sm:text-3xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  {EDUCATION_INFO.degree}
                </h3>
                <p className={`font-sans text-base font-medium ${bodyText}`}>{EDUCATION_INFO.institution}</p>
              </div>

              <ul className={`space-y-3 border-t pt-5 ${dividerBorder}`}>
                {EDUCATION_INFO.highlights.map((point) => (
                  <li key={point} className={`flex items-start gap-3 font-sans text-sm leading-relaxed font-light sm:text-base ${bodyText}`}>
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                        isDark ? 'bg-[#3B82F6]' : 'bg-[#245bdb]'
                      }`}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Right Offset Step: Organizational Leadership */}
            <div className="lg:col-span-5 lg:pt-8">
              <article
                className={`relative space-y-4 rounded-3xl border p-6 backdrop-blur-md sm:p-8 ${
                  isDark
                    ? 'border-white/12 bg-[#0D1119]/80 shadow-[0_20px_50px_rgba(0,0,0,0.35)]'
                    : 'border-[#245bdb]/15 bg-[#245bdb]/[0.04]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase ${accentText}`}>
                    <IconBriefcase className="h-3.5 w-3.5" />
                    <span>Leadership Role</span>
                  </span>
                  <span className={`font-sans text-xs font-medium ${mutedText}`}>
                    {ORGANIZATIONAL_INFO.period} · {ORGANIZATIONAL_INFO.location}
                  </span>
                </div>

                <div>
                  <h3 className={`font-display text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                    {ORGANIZATIONAL_INFO.role}
                  </h3>
                  <p className={`mt-0.5 font-sans text-sm font-medium ${bodyText}`}>
                    {ORGANIZATIONAL_INFO.organization}
                  </p>
                </div>

                <p className={`font-sans text-sm leading-relaxed font-light ${bodyText}`}>
                  {ORGANIZATIONAL_INFO.summary}
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: 02 / Work Experience (12-Column Editorial Rows) */}
      <section className="relative z-10 bg-transparent py-14 sm:py-20">
        <div className="shell space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                02 / Professional Roles
              </span>
              <h2 className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-light">Work </span>
                <span className="font-extrabold">Experience</span>
              </h2>
            </div>
            <span className={`hidden font-sans text-[11px] font-medium tracking-[0.2em] uppercase sm:inline-block ${mutedText}`}>
              2018 – 2026 Chronology
            </span>
          </div>

          <div className={`divide-y border-y ${isDark ? 'divide-white/10 border-white/10' : 'divide-zinc-200/80 border-zinc-200/80'}`}>
            {VISIBLE_EXPERIENCE_ROWS.map((row, idx) => {
              const isOpen = openWorkIdx === idx
              return (
                <article
                  key={`${row.period}-${row.role}`}
                  className="grid grid-cols-1 gap-0 py-6 md:gap-4 md:py-7 lg:grid-cols-12 lg:gap-8"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenWorkIdx((prev) => (prev === idx ? -1 : idx))}
                    className="group flex w-full items-start justify-between gap-3 text-left md:cursor-default lg:col-span-4"
                  >
                    <div className="min-w-0 space-y-1">
                      <span className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${mutedText}`}>
                        {String(idx + 1).padStart(2, '0')} · {row.period}
                      </span>
                      <h3 className={`font-display text-lg font-bold tracking-tight sm:text-xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                        {(() => {
                          const [mainRole, subRole] = splitRoleSubtitle(row.role)
                          return (
                            <>
                              {mainRole}
                              {subRole && (
                                <span className="mt-0.5 block text-sm font-semibold sm:text-base">
                                  {subRole}
                                </span>
                              )}
                            </>
                          )
                        })()}
                      </h3>
                      <div className="mt-1.5 flex items-center gap-2.5">
                        <ExperienceInstitutionLogo
                          logoUrl={row.logoUrl}
                          darkLogoUrl={row.darkLogoUrl}
                          logoShape={row.logoShape}
                          alt={row.place}
                          isDark={isDark}
                        />
                        <p className={`min-w-0 font-sans text-xs font-medium ${accentText}`}>{row.place}</p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-sans text-sm font-medium md:hidden ${
                        isOpen ? accentText : mutedText
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:grid-rows-[1fr] md:opacity-100 lg:col-span-8 ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-2.5 pt-3.5 md:pt-0">
                        <p className={`font-sans text-sm leading-relaxed font-light sm:text-base ${bodyText}`}>
                          {row.summary}
                        </p>
                        <p className={`font-sans text-xs font-semibold tracking-wide ${accentText}`}>
                          {row.outcome} · {row.durationLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 4: 03 / Project Experience (12-Column Editorial Rows matching Work Experience) */}
      <section className="relative z-10 bg-transparent py-14 sm:py-20">
        <div className="shell space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                03 / Client &amp; System Delivery
              </span>
              <h2 className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-light">Project </span>
                <span className="font-extrabold">Experience</span>
              </h2>
            </div>
            <span className={`hidden font-sans text-[11px] font-medium tracking-[0.2em] uppercase sm:inline-block ${mutedText}`}>
              End-to-End Systems
            </span>
          </div>

          <div className={`divide-y border-y ${isDark ? 'divide-white/10 border-white/10' : 'divide-zinc-200/80 border-zinc-200/80'}`}>
            {PROJECT_EXPERIENCE_LIST.map((proj, idx) => {
              const isOpen = openProjectIdx === idx
              return (
                <article
                  key={proj.name}
                  className="grid grid-cols-1 gap-0 py-6 md:gap-4 md:py-7 lg:grid-cols-12 lg:gap-8"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenProjectIdx((prev) => (prev === idx ? -1 : idx))}
                    className="flex w-full items-start justify-between gap-3 text-left md:cursor-default lg:col-span-4"
                  >
                    <div className="space-y-1">
                      <span className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${mutedText}`}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className={`font-display text-lg font-bold tracking-tight sm:text-xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                        {proj.name}
                      </h3>
                      <p className={`font-sans text-xs font-medium ${accentText}`}>{proj.mode}</p>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-sans text-sm font-medium md:hidden ${
                        isOpen ? accentText : mutedText
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:grid-rows-[1fr] md:opacity-100 lg:col-span-8 ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-3 pt-3.5 md:pt-0">
                        <p className={`font-sans text-sm leading-relaxed font-light sm:text-base ${bodyText}`}>
                          {proj.summary}
                        </p>

                        {proj.points && proj.points.length > 0 && (
                          <ul className="space-y-2 pt-1">
                            {proj.points.map((pt) => (
                              <li key={pt} className={`flex items-start gap-2.5 font-sans text-sm leading-relaxed font-light ${bodyText}`}>
                                <span
                                  aria-hidden="true"
                                  className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                    isDark ? 'bg-[#3B82F6]' : 'bg-[#245bdb]'
                                  }`}
                                />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 5: 04 / Awards & Achievements (Monumental Rank Spread) */}
      <section className="relative z-10 bg-transparent py-14 sm:py-20">
        <div className="shell space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <IconAward className={`h-5 w-5 ${accentText}`} />
              <div>
                <span className={`block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                  04 / Recognition
                </span>
                <h2 className={`font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  <span className="font-light">Awards &amp; </span>
                  <span className="font-extrabold">Achievements</span>
                </h2>
              </div>
            </div>
            <span className={`hidden font-sans text-[11px] font-medium tracking-[0.2em] uppercase sm:inline-block ${mutedText}`}>
              National &amp; Regional Competitions
            </span>
          </div>

          <div className={`divide-y border-y ${isDark ? 'divide-white/10 border-white/10' : 'divide-zinc-200/80 border-zinc-200/80'}`}>
            {AWARDS_LIST.map((award, idx) => {
              const displayRank = idx === 0 ? '03' : 'TOP 5'
              return (
                <article
                  key={award.title}
                  className="grid grid-cols-1 items-center gap-6 py-8 md:grid-cols-12 md:gap-8 sm:py-10"
                >
                  <div className="md:col-span-3">
                    <p
                      className={`font-display text-[clamp(44px,6vw,72px)] font-light leading-none tracking-[-0.04em] ${
                        isDark ? 'text-white/20' : 'text-[#0B0D12]/15'
                      }`}
                    >
                      {displayRank}
                    </p>
                    <p className={`mt-2 font-sans text-xs font-semibold tracking-[0.16em] uppercase ${accentText}`}>
                      {award.rank}
                    </p>
                  </div>

                  <div
                    className={`space-y-3 border-l-2 pl-5 md:col-span-9 sm:pl-7 ${
                      isDark ? 'border-[#3B82F6]' : 'border-[#245bdb]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-0.5 font-sans text-[11px] font-medium tracking-[0.12em] uppercase ${
                          isDark
                            ? 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#93C5FD]'
                            : 'border-[#245bdb]/20 bg-[#245bdb]/[0.06] text-[#245bdb]'
                        }`}
                      >
                        {award.project}
                      </span>
                      <span className={`font-sans text-xs font-medium ${mutedText}`}>
                        {award.organizer} · {award.period} · {award.mode}
                      </span>
                    </div>

                    <h3 className={`font-display text-xl font-bold tracking-tight sm:text-2xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                      {award.title}
                    </h3>

                    <p className={`max-w-3xl font-sans text-sm leading-relaxed font-light sm:text-base ${bodyText}`}>
                      {award.summary}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 6: 05 / Certifications & Training (With Clickable Image Preview) + Closing Strip */}
      <section className="relative z-10 bg-transparent pt-14 pb-24 sm:pt-20 sm:pb-32">
        <div className="shell space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                05 / Credentials
              </span>
              <h2 className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-light">Certifications &amp; </span>
                <span className="font-extrabold">Training</span>
              </h2>
            </div>
            <span className={`hidden font-sans text-[11px] font-medium tracking-[0.2em] uppercase sm:inline-block ${mutedText}`}>
              Click certificate to inspect
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {certifications.map((cert, idx) => (
              <article
                key={`${cert.title}-${idx}`}
                className={`w-full space-y-4 border-t pt-6 md:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)] ${dividerBorder}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  aria-label={`Inspect ${cert.title} certificate`}
                  className={`group relative block aspect-[16/10] w-full overflow-hidden rounded-xl ${
                    isDark ? 'bg-[#121826]' : 'bg-white/90'
                  }`}
                >
                  <img
                    src={resolveMediaUrl(cert.imageUrl)}
                    alt={`${cert.title} · ${cert.issuer}`}
                    loading="lazy"
                    className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="rounded-full bg-white/95 px-3 py-1 font-sans text-[10px] font-semibold tracking-wide text-[#0B0D12]">
                      Preview ↗
                    </span>
                  </div>
                </button>

                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full font-sans text-[10px] font-semibold ${
                      isDark ? 'bg-[#3B82F6]/20 text-[#93C5FD]' : 'bg-[#245bdb]/10 text-[#245bdb]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className={`font-sans text-[11px] font-medium tracking-[0.14em] uppercase ${accentText}`}>
                    {cert.period} · {cert.location}
                  </span>
                </div>

                <h3 className={`font-display text-lg font-bold leading-snug tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  {cert.title}
                </h3>

                <p className={`font-sans text-xs font-medium ${mutedText}`}>{cert.issuer}</p>

                <p className={`line-clamp-2 font-sans text-sm leading-relaxed font-light md:line-clamp-none ${bodyText}`}>{cert.summary}</p>
              </article>
            ))}
          </div>

          {/* Closing Strip */}
          <div className={`mt-14 flex flex-wrap items-center justify-between gap-4 border-t pt-8 ${dividerBorder}`}>
            <p className={`font-sans text-sm font-light ${bodyText}`}>
              Ready to explore case studies or discuss a role or project?
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/work"
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-6 py-2.5 font-sans text-xs font-semibold transition-colors ${
                  isDark
                    ? 'border-white/15 bg-white/[0.04] text-white hover:border-[#3B82F6] hover:text-[#93C5FD]'
                    : 'border-zinc-300 bg-white/80 text-[#0B0D12] hover:border-[#245bdb] hover:text-[#245bdb]'
                }`}
              >
                <span>View Work</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/contact"
                className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 font-sans text-xs font-semibold text-white transition-colors ${
                  isDark ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#0B0D12] hover:bg-[#245bdb]'
                }`}
              >
                <span>Contact Mahesa</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Lightbox Preview */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
          className="surface-dark fixed inset-0 z-50 flex items-center justify-center bg-[#08090C]/90 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl space-y-5 overflow-y-auto rounded-3xl border border-white/12 bg-[#0E131D] p-5 text-white shadow-2xl sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-[#3B82F6]/20 px-3 py-1 font-sans text-xs font-medium text-[#93C5FD]">
                {activeCert.period} · {activeCert.location}
              </span>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#3B82F6] px-4 font-sans text-xs font-semibold text-white hover:bg-[#2563EB]"
              >
                Close
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl bg-[#08090C]">
              <img
                src={resolveMediaUrl(activeCert.imageUrl)}
                alt={`${activeCert.title} · ${activeCert.issuer}`}
                className="max-h-[64vh] w-full object-contain"
              />
            </div>

            <div className="space-y-1">
              <h3 id="cert-lightbox-title" className="font-display text-lg font-bold text-white sm:text-xl">
                {activeCert.title}
              </h3>
              <p className="font-sans text-xs font-medium text-[#93C5FD]">{activeCert.issuer}</p>
              <p className="font-sans text-sm font-light text-zinc-300">{activeCert.summary}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
