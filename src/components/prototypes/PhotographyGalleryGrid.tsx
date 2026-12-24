import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PHOTOGRAPHY_GALLERY_ITEMS, type PhotographyGalleryItem } from '@/data/photographyGallery'
import { CASE_STUDY_COPY } from '@/data/translations'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import { pickLang, useSiteLanguage } from '@/utils/siteLanguage'

export function PhotographyGalleryGrid({
  items = PHOTOGRAPHY_GALLERY_ITEMS,
  isDark = false,
}: {
  items?: PhotographyGalleryItem[]
  isDark?: boolean
}) {
  const [lang] = useSiteLanguage()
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
      } else if (event.key === 'ArrowLeft' && items.length > 1) {
        event.preventDefault()
        setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + items.length) % items.length))
      } else if (event.key === 'ArrowRight' && items.length > 1) {
        event.preventDefault()
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length))
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, items.length, closeLightbox])

  function openPhoto(idx: number) {
    lastTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setActiveIndex(idx)
  }

  const enlargeLabel = lang === 'id' ? 'Perbesar' : 'Enlarge'
  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {items.map((photo, idx) => {
          const titleText = pickLang(lang, photo.title)
          const tagText = pickLang(lang, photo.categoryTag)
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => openPhoto(idx)}
              aria-label={`${enlargeLabel}: ${titleText}`}
              className={`group flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border text-left shadow-2xs transition duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                isDark
                  ? 'border-white/10 bg-[#0E131D] hover:border-[#3B82F6]/45'
                  : 'border-zinc-200/80 bg-white hover:border-[#245bdb]/35'
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                <img
                  src={resolveMediaUrl(photo.url)}
                  alt={photo.alt}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  loading={idx < 3 ? 'eager' : 'lazy'}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 inline-flex rounded-full bg-white/95 px-3 py-1 font-sans text-[11px] font-medium text-[#0B0D12] opacity-85 shadow-xs backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                >
                  {enlargeLabel}
                </span>
              </div>

              <div className="flex items-start justify-between gap-3 px-4 py-3.5">
                <div className="min-w-0">
                  <span
                    className={`block font-sans text-[10px] font-semibold tracking-[0.14em] uppercase ${
                      isDark ? 'text-[#93C5FD]' : 'text-[#245bdb]'
                    }`}
                  >
                    {tagText}
                  </span>
                  <h3
                    className={`mt-1 truncate font-display text-sm font-bold tracking-tight ${
                      isDark ? 'text-white' : 'text-[#0B0D12]'
                    }`}
                  >
                    {titleText}
                  </h3>
                </div>
                <span
                  className={`shrink-0 pt-0.5 font-sans text-[11px] font-medium tabular-nums ${
                    isDark ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {activeItem &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="photography-lightbox-title"
            className="surface-dark fixed inset-0 z-50 flex items-center justify-center bg-[#08090C]/92 p-4 backdrop-blur-md sm:p-8"
            onClick={closeLightbox}
          >
            <div
              className="max-h-[92vh] w-full max-w-5xl space-y-5 overflow-y-auto rounded-3xl border border-white/12 bg-[#0F131D] p-5 text-white shadow-2xl sm:p-7"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-[#3B82F6]/20 px-3 py-1 font-sans text-xs font-medium text-[#93C5FD]">
                    {pickLang(lang, activeItem.categoryTag)}
                  </span>
                  <span className="font-sans text-xs text-zinc-400 tabular-nums">
                    {(activeIndex ?? 0) + 1} / {items.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {items.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((prev) =>
                            prev === null ? 0 : (prev - 1 + items.length) % items.length,
                          )
                        }
                        aria-label={pickLang(lang, CASE_STUDY_COPY.lightbox.previous)}
                        className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-4 font-sans text-xs font-medium text-white hover:bg-white/[0.14]"
                      >
                        {pickLang(lang, CASE_STUDY_COPY.lightbox.previous)}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length))
                        }
                        aria-label={pickLang(lang, CASE_STUDY_COPY.lightbox.next)}
                        className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-4 font-sans text-xs font-medium text-white hover:bg-white/[0.14]"
                      >
                        {pickLang(lang, CASE_STUDY_COPY.lightbox.next)}
                      </button>
                    </>
                  )}
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={closeLightbox}
                    aria-label={pickLang(lang, CASE_STUDY_COPY.lightbox.close)}
                    className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full bg-[#3B82F6] px-4 font-sans text-xs font-semibold text-white hover:bg-[#2563EB]"
                  >
                    {pickLang(lang, CASE_STUDY_COPY.lightbox.close)}
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl bg-[#08090C]">
                <img
                  src={resolveMediaUrl(activeItem.url)}
                  alt={activeItem.alt}
                  className="mx-auto max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                <h2 id="photography-lightbox-title" className="font-display text-base font-bold text-white sm:text-lg">
                  {pickLang(lang, activeItem.title)}
                </h2>
                <p className="font-sans text-xs font-light text-zinc-400">{activeItem.alt}</p>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
