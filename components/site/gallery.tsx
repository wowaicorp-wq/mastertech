'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, ImageIcon, Maximize2, X } from 'lucide-react'
import type { GallerySet } from '@/lib/media'
import { cn } from '@/lib/utils'
import { useLanguage } from './language-provider'

type GalleryProps = {
  set: GallerySet
  title: string
  columns?: string
  tone?: 'light' | 'dark'
}

export function Gallery({ set, title, columns = 'grid-cols-1 sm:grid-cols-3', tone = 'light' }: GalleryProps) {
  const { t } = useLanguage()
  const [active, setActive] = useState<number | null>(null)
  const total = Math.max(set.slots, set.images.length)

  return (
    <div>
      <ul className={cn('grid gap-3 md:gap-4', columns)}>
        {Array.from({ length: total }, (_, i) => {
          const image = set.images[i]
          return (
            <li key={i}>
              {image ? (
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    'group relative block aspect-video w-full overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring',
                    tone === 'dark' ? 'border-primary-foreground/10 bg-primary-foreground/5' : 'border-border bg-lavender',
                  )}
                  aria-label={`${t.gallery.open}: ${image.alt}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-2 bottom-2 flex size-8 items-center justify-center rounded-full bg-ink/70 text-primary-foreground opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="size-4" aria-hidden="true" />
                  </span>
                </button>
              ) : (
                <div
                  className={cn(
                    'flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center',
                    tone === 'dark'
                      ? 'border-primary-foreground/20 bg-primary-foreground/5 text-primary-foreground/60'
                      : 'border-primary/25 bg-lavender/60 text-muted-foreground',
                  )}
                >
                  <ImageIcon className="size-5" aria-hidden="true" />
                  <span className="px-2 text-xs font-medium">{t.gallery.awaiting}</span>
                  <span className="font-display text-[0.65rem] opacity-60">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              )}
            </li>
          )
        })}
      </ul>

      {active !== null && set.images.length > 0 && (
        <Lightbox
          images={set.images}
          index={active}
          title={title}
          onChange={setActive}
          onClose={() => setActive(null)}
        />
      )}
    </div>
  )
}

type LightboxProps = {
  images: GallerySet['images']
  index: number
  title: string
  onChange: (i: number) => void
  onClose: () => void
}

export function Lightbox({ images, index, title, onChange, onClose }: LightboxProps) {
  const { t } = useLanguage()
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const count = images.length

  const go = useCallback(
    (dir: 1 | -1) => onChange((index + dir + count) % count),
    [index, count, onChange],
  )

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      previouslyFocused?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])

  const image = images[index]

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[70] flex flex-col bg-ink/95 text-primary-foreground backdrop-blur-md animate-in fade-in duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const delta = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(delta) > 50 && count > 1) go(delta < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-8">
        <p className="truncate text-sm font-medium">
          {title}
          <span className="ml-3 font-display text-xs text-primary-foreground/60 tabular-nums">
            {index + 1} {t.gallery.of} {count}
          </span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.gallery.close}
          className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center px-4 pb-8 md:px-20"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        <div key={index} className="lightbox-img relative h-full max-h-[80vh] w-full max-w-6xl">
          <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-contain" priority />
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.gallery.prev}
              className="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary sm:flex md:left-6"
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.gallery.next}
              className="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary sm:flex md:right-6"
            >
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="flex justify-center gap-2 pb-6 sm:hidden">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t.gallery.prev}
            className="flex size-11 items-center justify-center rounded-full bg-primary-foreground/10"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t.gallery.next}
            className="flex size-11 items-center justify-center rounded-full bg-primary-foreground/10"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>,
    document.body,
  )
}
