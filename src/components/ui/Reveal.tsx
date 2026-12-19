import { type ReactNode, useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

type RevealVariant = 'up' | 'left' | 'right' | 'scale'

const VARIANT_CLASS: Record<RevealVariant, string> = {
  up: '',
  left: 'reveal-left',
  right: 'reveal-right',
  scale: 'reveal-scale',
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'up',
}: {
  children: ReactNode
  className?: string
  delay?: number
  variant?: RevealVariant
}) {
  const prefersReduced = usePrefersReducedMotion()
  const [shown, setShown] = useState(prefersReduced)
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReduced) {
      setShown(true)
      return
    }
    if (!elementRef.current || shown) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.01 },
    )
    observer.observe(elementRef.current)
    return () => observer.disconnect()
  }, [prefersReduced, shown])

  return (
    <div
      ref={elementRef}
      style={!prefersReduced && delay > 0 ? { transitionDelay: `${Math.min(delay, 320)}ms` } : undefined}
      className={`reveal ${VARIANT_CLASS[variant]} ${shown ? 'shown' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
