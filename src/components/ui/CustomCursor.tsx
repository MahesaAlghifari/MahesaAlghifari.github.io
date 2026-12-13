import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

type CursorVariant = 'default' | 'interactive' | 'view' | 'text' | 'hidden'

const TEXT_CURSOR_SELECTOR =
  'p, h1, h2, h3, h4, h5, h6, blockquote, li, dd, dt, pre, code, address, figcaption'

/**
 * Minimalist circular precision cursor for desktop fine-pointer devices.
 * Automatically disabled when reduced motion is preferred.
 */
export function CustomCursor() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [onDark, setOnDark] = useState(false)
  const [variant, setVariant] = useState<CursorVariant>('default')

  const dotRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const targetPos = useRef({ x: -100, y: -100 })
  const smoothPos = useRef({ x: -100, y: -100 })
  const rafId = useRef<number | null>(null)
  const visibleRef = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setEnabled(mq.matches && !prefersReducedMotion)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [prefersReducedMotion])

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor')
      return
    }

    document.documentElement.classList.add('has-custom-cursor')

    const resolveState = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return
      const isTextControl = Boolean(
        target.closest('input, textarea, select, [contenteditable="true"]'),
      )
      if (isTextControl) {
        setVariant('hidden')
        return
      }

      const darkSurface = Boolean(
        target.closest('.surface-dark, [data-theme="dark"]') ||
          document.documentElement.classList.contains('dark'),
      )
      setOnDark(darkSurface)

      if (target.closest('[data-cursor="view"], article a, #work a')) {
        setVariant('view')
        return
      }

      if (target.closest('a, button, [role="button"], label[for], summary')) {
        setVariant('interactive')
        return
      }

      if (target.closest(TEXT_CURSOR_SELECTOR)) {
        setVariant('text')
        return
      }

      setVariant('default')
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      targetPos.current.x = event.clientX
      targetPos.current.y = event.clientY

      if (!visibleRef.current) {
        smoothPos.current.x = event.clientX
        smoothPos.current.y = event.clientY
        visibleRef.current = true
        setVisible(true)
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      }

      resolveState(event.target)
    }

    const onMouseDown = () => setPressed(true)
    const onMouseUp = () => setPressed(false)
    const onLeaveWindow = () => {
      visibleRef.current = false
      setVisible(false)
      setPressed(false)
    }

    const tick = () => {
      smoothPos.current.x += (targetPos.current.x - smoothPos.current.x) * 0.22
      smoothPos.current.y += (targetPos.current.y - smoothPos.current.y) * 0.22

      if (frameRef.current) {
        frameRef.current.style.transform = `translate3d(${smoothPos.current.x}px, ${smoothPos.current.y}px, 0)`
      }

      rafId.current = window.requestAnimationFrame(tick)
    }

    rafId.current = window.requestAnimationFrame(tick)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('mousedown', onMouseDown, { passive: true })
    window.addEventListener('mouseup', onMouseUp, { passive: true })
    document.addEventListener('mouseleave', onLeaveWindow)
    window.addEventListener('blur', onLeaveWindow)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      if (rafId.current !== null) window.cancelAnimationFrame(rafId.current)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseleave', onLeaveWindow)
      window.removeEventListener('blur', onLeaveWindow)
    }
  }, [enabled])

  if (!enabled) return null

  const hideRing = !visible || variant === 'hidden' || variant === 'text'
  const ringOpacity = hideRing ? 'opacity-0 scale-50' : 'opacity-100'

  const ringStyle =
    variant === 'view'
      ? `h-14 w-14 border backdrop-blur-md shadow-[0_10px_30px_rgba(11,13,18,0.22)] ${
          onDark
            ? 'border-white/25 bg-[#3B82F6]/85 text-white'
            : 'border-[#245bdb]/30 bg-[#0B0D12]/88 text-white'
        }`
      : variant === 'interactive'
        ? `h-11 w-11 border ${
            onDark ? 'border-[#93C5FD]/80 bg-[#3B82F6]/15' : 'border-[#245bdb]/70 bg-[#245bdb]/8'
          }`
        : `h-7 w-7 border ${
            onDark ? 'border-white/45 bg-transparent' : 'border-[#0B0D12]/35 bg-transparent'
          }`

  const pressScale = pressed ? 'scale-75' : 'scale-100'

  return (
    <div aria-hidden="true" className="portfolio-cursor-layer pointer-events-none fixed inset-0 z-[9999]">
      <div
        ref={frameRef}
        className={`fixed top-0 left-0 will-change-transform transition-opacity duration-150 ${ringOpacity}`}
      >
        <div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-[width,height,transform,background-color,border-color] duration-200 ease-out ${ringStyle} ${pressScale}`}
        >
          {variant === 'view' && (
            <span className="font-sans text-[10px] font-semibold tracking-wide text-white">
              View ↗
            </span>
          )}
        </div>
      </div>

      <div
        ref={dotRef}
        className={`fixed top-0 left-0 will-change-transform transition-opacity duration-150 ${
          !visible || variant === 'hidden' || variant === 'view' ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-150 ${
            variant === 'text'
              ? `h-1.5 w-1.5 opacity-55 ${onDark ? 'bg-white' : 'bg-[#0B0D12]'}`
              : `h-2 w-2 ${pressed ? 'scale-125' : 'scale-100'} ${
                  onDark ? 'bg-[#93C5FD]' : 'bg-[#245bdb]'
                }`
          }`}
        />
      </div>
    </div>
  )
}
