'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { defaultLocale, dictionaries, locales, type Dictionary, type Locale } from '@/lib/i18n'

const STORAGE_KEY = 'mastertech-locale'

type LanguageContextValue = {
  locale: Locale
  t: Dictionary
  setLocale: (locale: Locale) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function isLocale(value: string | null): value is Locale {
  return value !== null && (locales as readonly string[]).includes(value)
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale)
  const [switching, setSwitching] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const fromHash = new URLSearchParams(window.location.search).get('lang')
    const stored = isLocale(fromHash) ? fromHash : window.localStorage.getItem(STORAGE_KEY)
    if (isLocale(stored)) setLocaleState(stored)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return
      window.localStorage.setItem(STORAGE_KEY, next)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) {
        setLocaleState(next)
        return
      }
      setSwitching(true)
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => {
        setLocaleState(next)
        setSwitching(false)
      }, 180)
    },
    [locale],
  )

  return (
    <LanguageContext.Provider value={{ locale, t: dictionaries[locale], setLocale }}>
      <div className="lang-fade" data-switching={switching}>
        {children}
      </div>
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
