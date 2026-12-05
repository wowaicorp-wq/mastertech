'use client'

import { Phone, Send } from 'lucide-react'
import { contacts } from '@/lib/media'
import { Logo } from './header'
import { useLanguage } from './language-provider'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border pb-28 md:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-2">
          <Logo className="text-foreground" />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} MasterTech · {t.footer.location}. {t.footer.rights}
          </p>
        </div>
        <nav aria-label={t.nav.contact} className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          <a href="#services" className="text-muted-foreground transition-colors hover:text-foreground">
            {t.nav.services}
          </a>
          <a href="#bonus" className="text-muted-foreground transition-colors hover:text-foreground">
            {t.nav.bonus}
          </a>
          <a href="#contact" className="text-muted-foreground transition-colors hover:text-foreground">
            {t.nav.contact}
          </a>
        </nav>
      </div>
    </footer>
  )
}

export function MobileContactBar() {
  const { t } = useLanguage()

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 p-3 backdrop-blur-xl md:hidden">
      <div className="flex gap-2">
        <a
          href={`tel:${contacts.phones[0]}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-card py-3 text-sm font-semibold text-foreground"
        >
          <Phone className="size-4 text-primary" aria-hidden="true" />
          {t.contact.call}
        </a>
        <a
          href={contacts.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground"
        >
          <Send className="size-4" aria-hidden="true" />
          Telegram
        </a>
      </div>
    </div>
  )
}
