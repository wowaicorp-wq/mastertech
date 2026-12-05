'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { ImageIcon, Maximize2 } from 'lucide-react'
import { portfolio, portfolioCategories, type PortfolioCategory } from '@/lib/portfolio'
import { cn } from '@/lib/utils'
import { Lightbox } from './gallery'
import { useLanguage } from './language-provider'
import { Reveal } from './reveal'

type Filter = 'all' | PortfolioCategory

const placeholderRatios = ['aspect-[4/3]', 'aspect-[3/4]', 'aspect-video', 'aspect-square', 'aspect-[4/5]', 'aspect-video']

export function OurWork() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState<Filter>('all')
  const [active, setActive] = useState<number | null>(null)

  const available = useMemo(
    () => portfolioCategories.filter((c) => portfolio.some((p) => p.category === c)),
    [],
  )
  const images = useMemo(
    () => (filter === 'all' ? portfolio : portfolio.filter((p) => p.category === filter)),
    [filter],
  )

  return (
    <section id="work" aria-labelledby="work-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">{t.work.eyebrow}</p>
            <h2
              id="work-title"
              className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-foreground md:text-5xl"
            >
              {t.work.title}
            </h2>
            <p className="mt-3 font-display text-lg font-medium text-primary md:text-xl">{t.work.subtitle}</p>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-pretty leading-relaxed text-muted-foreground md:text-lg">{t.work.text}</p>
          </Reveal>
        </div>

        {available.length > 1 && (
          <Reveal delay={120} className="mt-10">
            <div role="group" aria-label={t.work.filterLabel} className="flex flex-wrap gap-2">
              {(['all', ...available] as Filter[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={filter === key}
                  onClick={() => setFilter(key)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300',
                    filter === key
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground',
                  )}
                >
                  {t.work.categories[key]}
                </button>
              ))}
            </div>
          </Reveal>
        )}

        {portfolio.length > 0 ? (
          <ul key={filter} className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {images.map((image, i) => (
              <Reveal as="li" key={image.src} delay={(i % 6) * 70} className="mb-4 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`${t.gallery.open}: ${image.alt}`}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-border bg-lavender transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/80 to-transparent p-4 text-left text-primary-foreground opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="text-xs font-semibold tracking-wide uppercase">
                      {t.work.categories[image.category]}
                    </span>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15 backdrop-blur">
                      <Maximize2 className="size-4" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </ul>
        ) : (
          <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3" aria-label={t.work.awaiting}>
            {placeholderRatios.map((ratio, i) => (
              <Reveal as="li" key={i} delay={i * 70} className="mb-4 break-inside-avoid">
                <div
                  className={cn(
                    'flex w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-primary/25 bg-lavender/60 text-center text-muted-foreground',
                    ratio,
                  )}
                >
                  <ImageIcon className="size-5" aria-hidden="true" />
                  <span className="px-4 text-xs font-medium">{t.work.awaiting}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        )}
      </div>

      {active !== null && images.length > 0 && (
        <Lightbox
          images={images}
          index={active}
          title={t.work.title}
          onChange={setActive}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  )
}
