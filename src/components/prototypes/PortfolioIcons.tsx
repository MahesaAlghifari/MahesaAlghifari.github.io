import type { SVGProps } from 'react'
import type { ProjectDiscipline } from '@/types'

export type IconProps = SVGProps<SVGSVGElement>

const base = (className = 'h-5 w-5'): IconProps => ({
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.65,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  className,
})

export function IconPenTool({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.586 7.586" />
      <circle cx="11" cy="11" r="2" />
    </svg>
  )
}

export function IconCode({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  )
}

export function IconCamera({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  )
}

export function IconSparkles({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
      <path d="M19 3v3M20.5 4.5h-3M5 18v3M6.5 19.5h-3" />
    </svg>
  )
}

export function IconMail({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
    </svg>
  )
}

export function IconMessage({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z" />
    </svg>
  )
}

export function IconArrowUpRight({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  )
}

export function IconGithub({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  )
}

export function IconInstagram({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconLinkedin({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export function IconCheck({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

export function IconCopy({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

export function IconSun({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  )
}

export function IconMoon({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
    </svg>
  )
}

export function IconAward({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  )
}

export function IconGraduationCap({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <path d="M22 10L12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  )
}

export function IconBriefcase({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  )
}

export function DisciplineIcon({
  discipline,
  className = 'h-4 w-4',
}: {
  discipline: ProjectDiscipline | 'All'
  className?: string
}) {
  if (discipline === 'Design') return <IconPenTool className={className} />
  if (discipline === 'Web Development') return <IconCode className={className} />
  if (discipline === 'Photography') return <IconCamera className={className} />
  return <IconSparkles className={className} />
}
