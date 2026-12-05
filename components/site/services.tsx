'use client'

import { useState } from 'react'
import { Check, Plus, Send } from 'lucide-react'
import type { ServiceKey } from '@/lib/i18n'
import { contacts, media } from '@/lib/media'
import { cn } from '@/lib/utils'
import { Gallery } from './gallery'
import { useLanguage } from './language-provider'
import { Reveal } from './reveal'

const order: { key: ServiceKey; includes: boolean; galleryColumns: string }[] = [
  { key: 'runpadPro', includes: true, galleryColumns: 'grid-cols-1 sm:grid-cols-3' },
  { key: 'runpadShell', includes: true, galleryColumns: 'grid-cols-1 sm:grid-cols-3' },
  { key: 'serverSystems', includes: false, galleryColumns: 'grid-cols-1 sm:grid-cols-3' },
  { key: 'customThemes', includes: false, galleryColumns: 'grid-cols-2 sm:grid-cols-3' },
]

export function Services() {
  const { t } = useLanguage()
  const [open, setOpen] = useState<ServiceKey | null>('runpadPro')

  return (
    <section id="services" className="py-20 md:py-28" aria-labelledby="services-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">{t.services.eyebrow}</p>
            <h2
              id="services-title"
              className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-foreground md:text-5xl"
            >
              {t.services.title}
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-pretty leading-relaxed text-muted-foreground md:text-lg">{t.services.subtitle}</p>
          </Reveal>
        </div>

        <Reveal delay={120} className="mt-10">
          <p className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-lavender/60 px-4 py-3 text-sm leading-relaxed text-foreground">
            <span className="inline-flex gap-1.5">
              <IncludedChip label="Club Timer" />
              <IncludedChip label="GameClass" />
            </span>
            <span className="text-muted-foreground">{t.services.includedNote}</span>
          </p>
        </Reveal>

        <ul className="mt-8 flex flex-col gap-4">
          {order.map(({ key, includes, galleryColumns }, i) => {
            const item = t.services.items[key]
            const isOpen = open === key
            const panelId = `service-panel-${key}`
            return (
              <Reveal as="li" key={key} delay={i * 90}>
                <article
                  className={cn(
                    'overflow-hidden rounded-3xl border bg-card transition-all duration-500',
                    isOpen
                      ? 'border-primary/40 shadow-[0_30px_80px_-40px] shadow-primary/40'
                      : 'border-border hover:border-primary/30 hover:shadow-[0_20px_50px_-35px] hover:shadow-ink/30',
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : key)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group flex w-full flex-col gap-4 p-5 text-left md:flex-row md:items-center md:gap-8 md:p-8"
                    >
                      <span className="flex flex-1 flex-col gap-1.5">
                        <span className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                          {item.name}
                        </span>
                        <span className="text-sm leading-relaxed text-muted-foreground md:text-base">{item.tagline}</span>
                        {includes && (
                          <span className="mt-1 flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-medium text-muted-foreground">{t.services.includedLabel}:</span>
                            <IncludedChip label="Club Timer" />
                            <IncludedChip label="GameClass" />
                          </span>
                        )}
                      </span>
                      <span className="flex items-center justify-between gap-6 md:justify-end">
                        <span className="flex flex-col md:items-end">
                          <span className="font-display text-2xl font-semibold text-primary md:text-3xl">{item.price}</span>
                          {item.priceNote && (
                            <span className="text-xs text-muted-foreground">{item.priceNote}</span>
                          )}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'flex size-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500',
                            isOpen
                              ? 'rotate-45 border-ink bg-ink text-primary-foreground'
                              : 'border-border text-foreground group-hover:border-primary group-hover:text-primary',
                          )}
                        >
                          <Plus className="size-5" />
                        </span>
                        <span className="sr-only">{isOpen ? t.services.close : t.services.open}</span>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-label={item.name}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                    inert={!isOpen}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-8 border-t border-border p-5 md:grid-cols-[1fr_2fr] md:p-8">
                        <div className="flex flex-col justify-between gap-6">
                          <ul className="flex flex-col gap-3">
                            {item.details.map((detail) => (
                              <li key={detail} className="flex gap-3 leading-relaxed text-foreground">
                                <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-lavender text-primary">
                                  <Check className="size-3" aria-hidden="true" />
                                </span>
                                {detail}
                              </li>
                            ))}
                          </ul>
                          <a
                            href={contacts.telegramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink"
                          >
                            <Send className="size-4" aria-hidden="true" />
                            {t.services.order}
                          </a>
                        </div>
                        <div>
                          <p className="mb-3 text-sm font-semibold text-foreground">{item.galleryTitle}</p>
                          <Gallery set={media[key]} title={item.galleryTitle} columns={galleryColumns} />
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function IncludedChip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
      <Check className="size-3" aria-hidden="true" />
      {label}
    </span>
  )
}
