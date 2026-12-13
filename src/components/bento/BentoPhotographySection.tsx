import { useCallback, useEffect, useRef, useState } from 'react'
import { resolveMediaUrl } from '@/utils/mediaUrl'

interface PhotoFrame {
  id: string
  src: string
  title: string
  exif: string
  location: string
}

const PHOTOGRAPHY_FRAMES: PhotoFrame[] = [
  {
    id: 'frame-01',
    src: '/media/studio/studio-workspace.webp',
    title: 'Morning Workspace Geometry',
    exif: '35mm · f/2.0',
    location: 'Bogor Studio',
  },
  {
    id: 'frame-02',
    src: '/media/studio/team-1.webp',
    title: 'Editorial Portrait Study I',
    exif: '50mm · f/1.4',
    location: 'Natural Light',
  },
  {
    id: 'frame-03',
    src: '/media/studio/team-2.webp',
    title: 'Editorial Portrait Study II',
    exif: '85mm · f/1.8',
    location: 'Studio Session',
  },
  {
    id: 'frame-04',
    src: '/media/studio/team-3.webp',
    title: 'Architectural Frame & Tone',
    exif: '24mm · f/2.8',
    location: 'Bogor, ID',
  },
]

export function BentoPhotographySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const lastTriggerRef = useRef<HTMLElement | null>(null)

  const closeLightbox = useCallback(() => {
    setActiveIndex(null)
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus()
    })
  }, [])

  useEffect(() => {
    if (activeIndex === null) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus()
    })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeLightbox()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + PHOTOGRAPHY_FRAMES.length) % PHOTOGRAPHY_FRAMES.length,
        )
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % PHOTOGRAPHY_FRAMES.length))
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, closeLightbox])

  const activeFrame = activeIndex !== null ? PHOTOGRAPHY_FRAMES[activeIndex] ?? null : null

  return (
    <section id="photography" aria-label="Selected Frames Photography" className="scroll-mt-24 py-8 sm:py-10">
      <div className="shell">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              Selected Frames · Photography
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
              Mini Contact Sheet
            </h2>
          </div>
          <span className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-zinc-500">
            Click any frame to inspect
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PHOTOGRAPHY_FRAMES.map((frame, index) => (
            <button
              key={frame.id}
              type="button"
              onClick={(e) => {
                lastTriggerRef.current = e.currentTarget
                setActiveIndex(index)
              }}
              aria-label={`Inspect ${frame.title} (${frame.exif})`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white p-3 text-left transition hover:border-zinc-300 hover:shadow-sm"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-zinc-100">
                <img
                  src={resolveMediaUrl(frame.src)}
                  alt={frame.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-zinc-950/70 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-xs">
                  {frame.exif}
                </span>
              </div>
              <div className="px-1.5 pt-3 pb-1">
                <p className="truncate font-display text-xs font-bold text-zinc-900 sm:text-sm">{frame.title}</p>
                <p className="mt-0.5 text-[11px] text-zinc-500">{frame.location}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeFrame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/85 p-4 backdrop-blur-xs sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="w-full max-w-3xl space-y-4 rounded-3xl border border-zinc-800 bg-zinc-900 p-4 text-white shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-zinc-800 px-3 py-1 font-mono text-xs text-zinc-200">
                  {activeFrame.exif}
                </span>
                <span className="text-xs text-zinc-400">
                  {(activeIndex ?? 0) + 1} / {PHOTOGRAPHY_FRAMES.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === null ? 0 : (prev - 1 + PHOTOGRAPHY_FRAMES.length) % PHOTOGRAPHY_FRAMES.length,
                    )
                  }
                  aria-label="Previous frame"
                  className="inline-flex min-h-10 items-center rounded-full border border-zinc-700 bg-zinc-800 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-700"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % PHOTOGRAPHY_FRAMES.length))
                  }
                  aria-label="Next frame"
                  className="inline-flex min-h-10 items-center rounded-full border border-zinc-700 bg-zinc-800 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-700"
                >
                  Next
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="inline-flex min-h-10 items-center rounded-full bg-white px-4 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-200"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl bg-zinc-950">
              <img
                src={resolveMediaUrl(activeFrame.src)}
                alt={activeFrame.title}
                className="max-h-[68vh] w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-3 px-1">
              <h3 id="photo-lightbox-title" className="font-display text-base font-bold text-white sm:text-lg">
                {activeFrame.title}
              </h3>
              <span className="text-xs text-zinc-400">{activeFrame.location}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
