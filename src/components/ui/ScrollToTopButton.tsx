import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const RING_RADIUS = 19
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

export function ScrollToTopButton({
  hidden = false,
  stacked = false,
  theme = 'light',
}: {
  hidden?: boolean
  stacked?: boolean
  theme?: 'light' | 'dark'
}) {
  const prefersReduced = usePrefersReducedMotion()
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)
  const isDark = theme === 'dark'

  useEffect(() => {
    let rafId = 0

    const update = () => {
      rafId = 0
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setVisible(scrollTop > 400)
      setProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)))
    }

    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const isShown = visible && !hidden

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      aria-hidden={!isShown}
      tabIndex={isShown ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })}
      className={`${
        stacked ? 'relative' : 'fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6'
      } inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-0.5 ${
        isDark
          ? 'border-white/15 bg-[#0C1018]/75 text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:bg-[#111726]'
          : 'border-white/60 bg-white/60 text-[#0B0D12] shadow-[0_8px_24px_rgba(11,13,18,0.10)] hover:bg-white/85'
      } ${isShown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'}`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 44 44"
        aria-hidden="true"
      >
        <circle
          cx="22"
          cy="22"
          r={RING_RADIUS}
          fill="none"
          stroke={isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(11, 13, 18, 0.08)'}
          strokeWidth="2"
        />
        <circle
          cx="22"
          cy="22"
          r={RING_RADIUS}
          fill="none"
          stroke={isDark ? '#3B82F6' : '#245bdb'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M8 13V3" />
        <path d="M3.5 7.5 8 3l4.5 4.5" />
      </svg>
    </button>
  )
}
