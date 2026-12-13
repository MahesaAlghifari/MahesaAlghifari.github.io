import type { AboutData, AboutTeamMember } from '@/types'

export const ABOUT_TEAM_DEFAULT: AboutTeamMember[] = [
  { name: 'MAHESA ALGHIFARI', role: 'Designer & Web Developer', imageUrl: '/media/team/mahesa-alghifari.webp' },
]

export const ABOUT_DATA: AboutData = {
  hero: {
    eyebrow: 'ABOUT PORTFOLIO',
    title: 'Built on strategy. Driven by measurable growth.',
    text: 'A multidisciplinary Designer & Web Developer helping brands grow through visual communication, intuitive UI/UX design, and fast web engineering.',
  },
  whoWeAre: {
    eyebrow: 'WHO WE ARE',
    title: 'One integrated system built beyond vanity traffic.',
    text: 'End-to-end delivery combining visual design, frontend engineering, API integration, and measurable user outcomes beyond traffic alone, prioritizing clarity, usability, and long-term brand value.',
  },
  mission: {
    eyebrow: 'OUR MISSION',
    title: 'The right strategy turns craft into lasting product equity.',
    text: 'Every project unites research, tailored creative, and disciplined web engineering into one cohesive system built for usability and growth.',
  },
  philosophy: {
    eyebrow: 'DESIGN PHILOSOPHY',
    title: 'Transparent, measurable, and result-oriented.',
    items: [
      {
        number: '01',
        title: 'Results-oriented focus beyond vanity traffic.',
        description: 'Prioritizing qualified leads, stronger closing rates, lower CPL, and real revenue.',
      },
      {
        number: '02',
        title: 'Data-driven strategy & tailored creative.',
        description: 'Market insights paired with audience-specific ads, short-form video, and conversion copy.',
      },
      {
        number: '03',
        title: 'Specialist execution & transparent reporting.',
        description: 'Real-time visibility across Meta Business Suite, Google Analytics, and clear KPI reviews.',
      },
    ],
  },
  capabilities: [
    'Meta Ads',
    'Google Ads',
    'Commercial Paid',
    'Web Development',
    'SEO/GEO',
    'Ads Creative',
  ],
  teamMembers: ABOUT_TEAM_DEFAULT,
}
