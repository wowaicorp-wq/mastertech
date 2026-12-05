import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope, Unbounded } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
  display: 'swap',
})

const unbounded = Unbounded({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-unbounded',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MasterTech — Game klublar uchun tizimlar | Namangan',
  description:
    "Namangandagi game klublarning 60% MasterTech tizimlaridan foydalanadi. Runpad Pro, Runpad Shell 6.95, server tizimlari, maxsus Runpad mavzulari va bepul stop.bmp dizayni.",
  keywords: [
    'MasterTech',
    'Runpad Pro',
    'Runpad Shell',
    'GameClass',
    'Club Timer',
    'game klub',
    'Namangan',
    'stop.bmp',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'MasterTech — Gaming club systems in Namangan',
    description: '60% of gaming clubs in Namangan use our systems.',
    type: 'website',
    locale: 'uz_UZ',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#2a1259',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uz" className={`${manrope.variable} ${unbounded.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
