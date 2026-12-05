'use client'

import { ArrowUpRight, Phone, Send } from 'lucide-react'
import { contacts } from '@/lib/media'
import { useLanguage } from './language-provider'
import { Reveal } from './reveal'

export function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">{t.contact.eyebrow}</p>
          <h2
            id="contact-title"
            className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-foreground md:text-5xl"
          >
            {t.contact.title}
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground md:text-lg">{t.contact.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {contacts.phones.map((phone, i) => (
            <Reveal key={phone} delay={i * 90}>
              <a
                href={`tel:${phone}`}
                className="group flex h-full flex-col justify-between gap-10 rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_60px_-35px] hover:shadow-primary/50 md:p-8"
              >
                <span className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-full bg-lavender text-primary">
                    <Phone className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {t.contact.phone} {i + 1}
                  </span>
                </span>
                <span className="flex flex-col gap-3">
                  <span className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    {contacts.phoneLabels[i]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {t.contact.call}
                    <ArrowUpRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </a>
            </Reveal>
          ))}

          <Reveal delay={180}>
            <a
              href={contacts.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between gap-10 rounded-3xl bg-primary p-6 text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-ink md:p-8"
            >
              <span className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary-foreground/15">
                  <Send className="size-5" aria-hidden="true" />
                </span>
                <span className="text-sm text-primary-foreground/75">{t.contact.telegram}</span>
              </span>
              <span className="flex flex-col gap-3">
                <span className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                  {contacts.telegramHandle}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  {t.contact.write}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
