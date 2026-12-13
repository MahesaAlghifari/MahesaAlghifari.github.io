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

export function IconPalette({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <circle cx="13.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="10.5" r=".75" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="7.5" r=".75" fill="currentColor" stroke="none" />
      <circle cx="6.5" cy="12.5" r=".75" fill="currentColor" stroke="none" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6z" />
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

export function IconTerminal({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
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

export function IconAperture({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <circle cx="12" cy="12" r="9.5" />
      <line x1="14.31" y1="8" x2="20.05" y2="17.94" />
      <line x1="9.69" y1="8" x2="21.17" y2="8" />
      <line x1="7.38" y1="12" x2="13.12" y2="2.06" />
      <line x1="9.69" y1="16" x2="3.95" y2="6.06" />
      <line x1="14.31" y1="16" x2="2.83" y2="16" />
      <line x1="16.62" y1="12" x2="10.88" y2="21.94" />
    </svg>
  )
}

export function IconFocus({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <circle cx="12" cy="12" r="3" />
      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    </svg>
  )
}

export function IconImage({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15l-5-5L5 21" />
    </svg>
  )
}

export function IconLens({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="5.5" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  )
}

export function IconMonitor({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <rect x="2" y="3" width="20" height="14" rx="2.5" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  )
}

export function IconLayers({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 12 12 17 22 12" />
      <polyline points="2 17 12 22 22 17" />
    </svg>
  )
}

export function IconCompass({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <circle cx="12" cy="12" r="9.5" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  )
}

export function IconClock({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <circle cx="12" cy="12" r="9.5" />
      <polyline points="12 6.5 12 12 15.5 14" />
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

export function IconPhone({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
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

export function IconChevronLeft({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}

export function IconChevronRight({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <polyline points="9 18 15 12 9 6" />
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

export function GearKindIcon({
  kind,
  className = 'h-6 w-6',
}: {
  kind: 'camera' | 'lens' | 'aperture' | 'monitor'
  className?: string
}) {
  if (kind === 'camera') return <IconCamera className={className} />
  if (kind === 'lens') return <IconLens className={className} />
  if (kind === 'aperture') return <IconAperture className={className} />
  return <IconMonitor className={className} />
}

export function ProcessStepIcon({
  iconKey,
  className = 'h-6 w-6',
}: {
  iconKey: 'compass' | 'layers' | 'terminal' | 'aperture'
  className?: string
}) {
  if (iconKey === 'compass') return <IconCompass className={className} />
  if (iconKey === 'layers') return <IconLayers className={className} />
  if (iconKey === 'terminal') return <IconTerminal className={className} />
  return <IconAperture className={className} />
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

export function IconMapPin({ className, ...rest }: IconProps) {
  return (
    <svg {...base(className)} {...rest}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export function AboutHighlightIcon({
  iconKey,
  className = 'h-5 w-5',
}: {
  iconKey: 'clock' | 'layers' | 'map' | 'aperture'
  className?: string
}) {
  if (iconKey === 'clock') return <IconClock className={className} />
  if (iconKey === 'layers') return <IconLayers className={className} />
  if (iconKey === 'map') return <IconMapPin className={className} />
  return <IconAperture className={className} />
}
