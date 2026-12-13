import { useState } from 'react'
import { Link } from 'react-router'
import {
  ABOUT_FULL_BIO,
  ABOUT_SNAPSHOT,
  AWARDS_LIST,
  CERTIFICATIONS_LIST,
  CORE_SKILL_GROUPS,
  EDUCATION_INFO,
  EXPERIENCE_ROWS,
  ORGANIZATIONAL_INFO,
  PROJECT_EXPERIENCE_LIST,
} from '@/data/portfolioExtended'
import { usePageMeta } from '@/hooks/usePageMeta'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { useUnifiedThemeMode } from '@/utils/prototypeVariant'
import { PageBackdrop } from '@/components/prototypes/PageBackdrop'
import {
  IconArrowUpRight,
  IconAward,
  IconBriefcase,
  IconGraduationCap,
} from '@/components/prototypes/PortfolioIcons'

type ExposureMode = 'natural' | 'monochrome'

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

  const portraitFilterClass = exposureMode === 'monochrome' ? 'grayscale contrast-125' : ''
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

      {/* Section 1 — Asymmetric Profile Split */}
      <section className="relative z-10 bg-transparent pt-32 pb-16 sm:pt-36 sm:pb-24">
        <div className="shell">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left — Alpha Cutout Portrait */}
            <div className="flex flex-col items-center lg:col-span-5">
              <div className="w-full max-w-[360px]">
                <img
                  src={resolveMediaUrl(ABOUT_SNAPSHOT.portraitUrl)}
                  alt={ABOUT_SNAPSHOT.portraitCaption}
                  className={`aspect-[4/5] w-full bg-transparent object-cover object-top [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] transition-all duration-500 ${portraitFilterClass}`}
                />

                <div className="mt-3 flex items-center justify-center gap-1.5 font-sans text-[11px] font-medium tracking-wider uppercase">
                  {(['natural', 'monochrome'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setExposureMode(mode)}
                      className={`rounded-full px-3 py-1 transition-colors ${
                        exposureMode === mode
                          ? isDark
                            ? 'bg-[#3B82F6] font-semibold text-white'
                            : 'bg-[#245bdb] font-semibold text-white'
                          : isDark
                            ? 'text-zinc-400 hover:text-white'
                            : 'text-zinc-500 hover:text-[#0B0D12]'
                      }`}
                    >
                      {mode === 'monochrome' ? 'B&W' : 'Natural'}
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-[11px] font-medium tracking-[0.14em] uppercase ${
                      isDark ? 'bg-emerald-500/12 text-emerald-400' : 'bg-emerald-500/10 text-emerald-700'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-emerald-400' : 'bg-emerald-500'}`} />
                    Available
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 font-sans text-[11px] font-medium tracking-[0.14em] uppercase ${
                      isDark
                        ? 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#93C5FD]'
                        : 'border-[#245bdb]/20 bg-[#245bdb]/[0.06] text-[#245bdb]'
                    }`}
                  >
                    AI Engineering
                  </span>
                </div>
              </div>
            </div>

            {/* Right — CV Intro & 4 Key Stats */}
            <div className="space-y-7 lg:col-span-7">
              <div className="space-y-3">
                <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                  About Me · Curriculum Vitae
                </span>
                <h1
                  className={`font-display text-[clamp(36px,5.4vw,64px)] leading-[1.02] tracking-[-0.035em] ${
                    isDark ? 'text-white' : 'text-[#0B0D12]'
                  }`}
                >
                  <span className="font-light">Mahesa </span>
                  <span className="font-extrabold">Alghifari</span>
                </h1>
                <p className={`font-display text-lg font-medium tracking-tight sm:text-xl ${accentText}`}>
                  Designer, Developer, Photographer &amp; AI Engineer
                </p>
              </div>

              <p className={`font-sans text-sm leading-[1.75] font-light sm:text-base ${bodyText}`}>
                {ABOUT_FULL_BIO}
              </p>

              <div className={`grid grid-cols-2 gap-6 border-y py-6 sm:grid-cols-4 ${dividerBorder}`}>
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

      {/* Section 2 — Awards & Achievements (Monumental Rank Spread) */}
      <section className="relative z-10 bg-transparent py-14 sm:py-20">
        <div className="shell space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <IconAward className={`h-5 w-5 ${accentText}`} />
              <div>
                <span className={`block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                  01 / Recognition
                </span>
                <h2 className={`font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  <span className="font-light">Awards &amp; </span>
                  <span className="font-extrabold">Achievements</span>
                </h2>
              </div>
            </div>
            <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${mutedText}`}>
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
                  {/* Monumental Rank Number */}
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

                  {/* Details with Vertical Accent Line */}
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

      {/* Section 3 — Education & Organizational Leadership (Asymmetric Milestone Split) */}
      <section className="relative z-10 bg-transparent py-14 sm:py-20">
        <div className="shell space-y-10">
          <div>
            <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
              02 / Academic &amp; Leadership
            </span>
            <h2 className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
              <span className="font-light">Education &amp; </span>
              <span className="font-extrabold">Organization</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Anchor — Academic Milestone */}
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

            {/* Right Offset Step — Organizational Leadership */}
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

      {/* Section 4 — Work Experience (Standalone Editorial Dossier Rows) */}
      <section className="relative z-10 bg-transparent py-14 sm:py-20">
        <div className="shell space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                03 / Professional Roles
              </span>
              <h2 className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-light">Work </span>
                <span className="font-extrabold">Experience</span>
              </h2>
            </div>
            <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${mutedText}`}>
              2020 — 2026 Chronology
            </span>
          </div>

          <div className={`divide-y border-y ${isDark ? 'divide-white/10 border-white/10' : 'divide-zinc-200/80 border-zinc-200/80'}`}>
            {EXPERIENCE_ROWS.map((row, idx) => (
              <article
                key={`${row.period}-${row.role}`}
                className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:gap-8"
              >
                <div className="space-y-1 lg:col-span-4">
                  <span className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${mutedText}`}>
                    {String(idx + 1).padStart(2, '0')} · {row.period}
                  </span>
                  <h3 className={`font-display text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                    {row.role}
                  </h3>
                  <p className={`font-sans text-xs font-medium ${accentText}`}>{row.place}</p>
                </div>

                <div className="space-y-2.5 lg:col-span-8">
                  <p className={`font-sans text-sm leading-relaxed font-light sm:text-base ${bodyText}`}>
                    {row.summary}
                  </p>
                  <p className={`font-sans text-xs font-semibold tracking-wide ${accentText}`}>
                    {row.outcome} · {row.durationLabel}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — Project Experience (Standalone 2-Column Showcase) */}
      <section className="relative z-10 bg-transparent py-14 sm:py-20">
        <div className="shell space-y-10">
          <div>
            <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
              04 / Client &amp; System Delivery
            </span>
            <h2 className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
              <span className="font-light">Project </span>
              <span className="font-extrabold">Experience</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {PROJECT_EXPERIENCE_LIST.map((proj, idx) => (
              <article
                key={proj.name}
                className={`space-y-4 rounded-3xl border p-6 backdrop-blur-md sm:p-8 ${
                  isDark
                    ? 'border-white/10 bg-[#0D1119]/75'
                    : 'border-zinc-200/80 bg-white/75 shadow-[0_10px_30px_rgba(11,13,18,0.04)]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`font-sans text-[11px] font-medium tracking-[0.18em] uppercase ${mutedText}`}>
                    {String(idx + 1).padStart(2, '0')} · {proj.mode}
                  </span>
                  <span className={`font-sans text-xs font-semibold ${accentText}`}>{proj.period}</span>
                </div>

                <h3 className={`font-display text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                  {proj.name}
                </h3>

                <p className={`font-sans text-sm leading-relaxed font-light sm:text-base ${bodyText}`}>
                  {proj.summary}
                </p>

                {proj.points && proj.points.length > 0 && (
                  <ul className={`space-y-3 border-t pt-4 ${dividerBorder}`}>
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
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6 — Certifications & Training (Standalone 3-Column Strip / Timeline) */}
      <section className="relative z-10 bg-transparent py-14 sm:py-20">
        <div className="shell space-y-10">
          <div>
            <span className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
              05 / Credentials
            </span>
            <h2 className={`mt-2 font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
              <span className="font-light">Certifications &amp; </span>
              <span className="font-extrabold">Training</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {CERTIFICATIONS_LIST.map((cert, idx) => (
              <article
                key={cert.title}
                className={`relative space-y-3 border-t pt-6 ${dividerBorder}`}
              >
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

                <p className={`font-sans text-sm leading-relaxed font-light ${bodyText}`}>{cert.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 — Core Skills & Workflow (2-Column Competency Layout + Soft Tint Badges) + Closing Strip */}
      <section className="relative z-10 bg-transparent pt-14 pb-24 sm:pt-20 sm:pb-32">
        <div className="shell space-y-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Intro */}
            <div className="space-y-4 lg:col-span-4">
              <span className={`inline-block font-sans text-[11px] font-medium tracking-[0.2em] uppercase ${accentText}`}>
                06 / Competencies
              </span>
              <h2 className={`font-display text-3xl tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                <span className="font-light">Core </span>
                <span className="font-extrabold">Skills &amp; Workflow</span>
              </h2>
              <p className={`font-sans text-sm leading-relaxed font-light ${bodyText}`}>
                Practical capabilities bridging user research, visual design systems, API engineering, and manual QA
                across product teams.
              </p>
            </div>

            {/* Right — 3 Competency Groups with Hairline Dividers & Soft Transparent Tint Badges */}
            <div className={`divide-y border-y lg:col-span-8 ${isDark ? 'divide-white/10 border-white/10' : 'divide-zinc-200/80 border-zinc-200/80'}`}>
              {CORE_SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="flex flex-col gap-4 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
                >
                  <h3 className={`shrink-0 font-display text-base font-bold sm:w-52 ${isDark ? 'text-white' : 'text-[#0B0D12]'}`}>
                    {group.category}
                  </h3>
                  <div className="flex flex-1 flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium ${
                          isDark
                            ? 'border-white/10 bg-white/[0.03] text-zinc-200'
                            : 'border-[#245bdb]/15 bg-[#245bdb]/[0.05] text-[#0B0D12]'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Closing Strip */}
          <div className={`flex flex-wrap items-center justify-between gap-4 border-t pt-8 ${dividerBorder}`}>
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
    </div>
  )
}
