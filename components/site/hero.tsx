'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, MapPin, Send } from 'lucide-react'
import { contacts } from '@/lib/media'
import { cn } from '@/lib/utils'
import { useLanguage } from './language-provider'
import { Reveal } from './reveal'

const TARGET = 60
const DURATION = 2000

function useCountUp() {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(TARGET)
      return
    }
    let frame = 0
    let start = 0
    const tick = (now: number) => {
      if (!start) start = now
      const progress = Math.min((now - start) / DURATION, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setValue(Math.round(eased * TARGET))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    const delay = setTimeout(() => {
      frame = requestAnimationFrame(tick)
    }, 350)
    return () => {
      clearTimeout(delay)
      cancelAnimationFrame(frame)
    }
  }, [])

  return value
}

export function Hero() {
  const { t } = useLanguage()
  const count = useCountUp()

  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div aria-hidden="true" className="hero-wash absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.35] [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-muted-foreground">
          <span className="rounded-full border border-border bg-card/70 px-3 py-1 text-foreground backdrop-blur">
            {t.hero.eyebrow}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-4 text-primary" aria-hidden="true" />
            {t.hero.location}
          </span>
        </Reveal>

        <div className="mt-10 grid items-end gap-10 md:mt-14 md:grid-cols-[1.15fr_1fr] md:gap-12">
          <Reveal delay={80}>
            <p
              aria-label="60%"
              className="font-display text-[clamp(7rem,26vw,15.5rem)] leading-[0.8] font-bold tracking-[-0.06em] text-ink tabular-nums"
            >
              {count}
              <span className="text-primary">%</span>
            </p>
          </Reveal>

          <div className="flex flex-col gap-6 md:pb-3">
            <Reveal delay={160}>
              <p className="text-pretty text-xl leading-snug font-semibold text-foreground md:text-2xl">
                {t.hero.statText}
              </p>
            </Reveal>
            <Reveal delay={240}>
              <h1 className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                {t.hero.title}
              </h1>
            </Reveal>
            <Reveal delay={320} className="flex flex-wrap gap-3">
              <a
                href="#services"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-ink/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary"
              >
                {t.hero.ctaPrimary}
                <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
              <a
                href={contacts.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                <Send className="size-4" aria-hidden="true" />
                {t.hero.ctaSecondary}
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal delay={300} className="mt-14 md:mt-20">
          <figure className="float-soft rounded-3xl border border-border bg-card/80 p-5 shadow-[0_30px_80px_-40px] shadow-ink/30 backdrop-blur md:p-8">
            <ol
              className="grid grid-cols-5 gap-3 md:grid-cols-10 md:gap-4"
              aria-label={t.hero.statExplain}
            >
              {Array.from({ length: 10 }, (_, i) => {
                const ours = i < 6
                const lit = ours && count >= (i + 1) * 10
                return (
                  <li key={i} className="flex flex-col items-center gap-2">
                    <span
                      className={cn(
                        'relative flex aspect-[4/3] w-full items-center justify-center rounded-lg border transition-all duration-500',
                        lit
                          ? 'border-primary bg-primary shadow-[0_10px_30px_-10px] shadow-primary/70'
                          : 'border-border bg-lavender',
                      )}
                    >
                      <span
                        className={cn(
                          'font-display text-[0.65rem] font-semibold transition-colors duration-500 md:text-xs',
                          lit ? 'text-primary-foreground' : 'text-muted-foreground/70',
                        )}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-1 w-1/3 rounded-full transition-colors duration-500',
                        lit ? 'bg-primary/60' : 'bg-border',
                      )}
                    />
                    <span className="sr-only">
                      {t.hero.clubLabel} {i + 1}: {ours ? t.hero.legendOurs : t.hero.legendOthers}
                    </span>
                  </li>
                )
              })}
            </ol>
            <figcaption className="mt-6 flex flex-col gap-4 border-t border-border pt-5 md:flex-row md:items-center md:justify-between">
              <p className="font-display text-lg font-semibold text-foreground md:text-xl">
                {t.hero.statExplain}
              </p>
              <div className="flex items-center gap-5 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <span className="size-3 rounded-sm bg-primary" aria-hidden="true" />
                  {t.hero.legendOurs}
                </span>
                <span className="flex items-center gap-2">
                  <span className="size-3 rounded-sm border border-border bg-lavender" aria-hidden="true" />
                  {t.hero.legendOthers}
                </span>
              </div>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
