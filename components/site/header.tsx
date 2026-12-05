'use client'

import { useEffect, useState } from 'react'
import { locales } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useLanguage } from './language-provider'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center', className)}>
      <span className="font-display text-base font-semibold tracking-tight">MasterTech</span>
    </span>
  )
}

export function Header() {
  const { t, locale, setLocale } = useLanguage()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#services', label: t.nav.services },
    { href: '#work', label: t.nav.work },
    { href: '#bonus', label: t.nav.bonus },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'border-b border-border/70 bg-background/80 backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-18 md:px-8">
        <a href="#top" className="text-foreground" aria-label="MasterTech">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div
          role="group"
          aria-label={t.nav.language}
          className="relative flex items-center rounded-full border border-border bg-card/80 p-1 shadow-sm backdrop-blur"
        >
          <span
            aria-hidden="true"
            className="absolute top-1 bottom-1 left-1 w-10 rounded-full bg-ink transition-transform duration-300 ease-out"
            style={{ transform: `translateX(${locales.indexOf(locale) * 100}%)` }}
          />
          {locales.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLocale(code)}
              aria-pressed={locale === code}
              className={cn(
                'relative z-10 w-10 rounded-full py-1 text-xs font-semibold tracking-wide uppercase transition-colors duration-300',
                locale === code ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {code}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
