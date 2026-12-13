import { useEffect, useRef } from 'react'
import type { ExhibitionFrame } from '@/data/portfolioExtended'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { IconAperture, IconChevronLeft, IconChevronRight } from './PortfolioIcons'

interface PrototypePhotoLightboxProps {
  frames: ExhibitionFrame[]
  activeIndex: number | null
  onChangeIndex: (index: number) => void
  onClose: () => void
  accent?: 'cobalt' | 'electric'
}

export function PrototypePhotoLightbox({
  frames,
  activeIndex,
  onChangeIndex,
  onClose,
  accent = 'cobalt',
}: PrototypePhotoLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const activeFrame = activeIndex !== null ? frames[activeIndex] ?? null : null

  useEffect(() => {
    if (activeIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.requestAnimationFrame(() => closeBtnRef.current?.focus())

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        onChangeIndex((activeIndex - 1 + frames.length) % frames.length)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        onChangeIndex((activeIndex + 1) % frames.length)
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [activeIndex, frames.length, onChangeIndex, onClose])

  if (!activeFrame || activeIndex === null) return null

  const closeBg = accent === 'electric' ? 'bg-[#3B82F6] hover:bg-[#2563EB]' : 'bg-[#245bdb] hover:bg-[#1e4ec4]'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeFrame.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-3xl border border-white/15 bg-[#101218] p-4 text-white sm:p-5"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-[#93C5FD]">
            <IconAperture className="h-4 w-4" />
            <span>
              {activeFrame.frameCode} · {activeFrame.exif}
            </span>
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + frames.length) % frames.length)}
              aria-label="Previous frame"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white hover:bg-white/10"
            >
              <IconChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % frames.length)}
              aria-label="Next frame"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white hover:bg-white/10"
            >
              <IconChevronRight className="h-4 w-4" />
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold text-white transition-colors ${closeBg}`}
            >
              Close
            </button>
          </div>
        </div>

        <img
          src={resolveMediaUrl(activeFrame.src)}
          alt={activeFrame.title}
          className="max-h-[70vh] w-full rounded-2xl bg-black object-contain"
        />

        <div className="mt-3 flex items-center justify-between gap-4 px-1 text-xs text-zinc-400">
          <span className="text-sm font-semibold text-white">{activeFrame.title}</span>
          <span className="font-mono">{activeFrame.location}</span>
        </div>
      </div>
    </div>
  )
}
