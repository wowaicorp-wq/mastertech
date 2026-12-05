'use client'

import { Gift } from 'lucide-react'
import { media } from '@/lib/media'
import { Gallery } from './gallery'
import { useLanguage } from './language-provider'
import { Reveal } from './reveal'

export function Bonus() {
  const { t } = useLanguage()

  return (
    <section id="bonus" aria-labelledby="bonus-title" className="px-3 md:px-6">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink py-20 text-primary-foreground md:rounded-[2.5rem] md:py-28">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_85%_0%,color-mix(in_oklch,var(--violet)_45%,transparent),transparent_70%)]"
        />
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1 text-sm font-semibold">
                <Gift className="size-4" aria-hidden="true" />
                {t.bonus.eyebrow}
              </p>
              <h2
                id="bonus-title"
                className="mt-5 text-balance font-display text-3xl font-semibold tracking-tight md:text-5xl"
              >
                {t.bonus.title}
              </h2>
            </Reveal>
            <Reveal delay={100} className="flex flex-col gap-4">
              <p className="text-pretty leading-relaxed text-primary-foreground/75 md:text-lg">{t.bonus.text}</p>
              <p className="font-display text-sm font-semibold tracking-wide text-lavender uppercase">
                stop.bmp — {t.bonus.free}
              </p>
            </Reveal>
          </div>

          <Reveal delay={150} className="mt-12">
            <p className="mb-4 text-sm font-semibold text-primary-foreground/80">{t.bonus.galleryTitle}</p>
            <Gallery
              set={media.stopBmp}
              title={t.bonus.galleryTitle}
              columns="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
              tone="dark"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
