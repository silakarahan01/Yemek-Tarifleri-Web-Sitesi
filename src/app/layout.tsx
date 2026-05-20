/**
 * Root Layout — Anadolu Editoryal
 *
 * Tipografi:
 *  - Fraunces (display, variable, optical)  → başlıklar, editorial numerasyon
 *  - Newsreader (body, optical sizing)      → metin
 *  - JetBrains Mono                          → kicker / metadata / sayılar
 */

import React from 'react'
import type { Metadata } from 'next'
import { Fraunces, Newsreader, JetBrains_Mono } from 'next/font/google'
import { Providers } from '@/lib/providers'
import { Header } from '@/components/organisms/Header/Header'
import { Footer } from '@/components/organisms/Footer/Footer'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-display',
  display: 'swap',
  axes: ['SOFT', 'WONK', 'opsz'],
})

const newsreader = Newsreader({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-body',
  display: 'swap',
  style: ['normal', 'italic'],
  axes: ['opsz'],
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  title: 'Tarif Küpü — Anadolu Mutfağı Antolojisi',
  description:
    'Türk mutfağının klasiklerini editorial bir bakış açısıyla derliyoruz. 23 sabit tarif, ev mutfağı için yazılmış.',
  keywords: ['türk mutfağı', 'tarif', 'yemek', 'anadolu', 'editorial'],
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: 'Tarif Küpü',
    title: 'Tarif Küpü — Anadolu Mutfağı Antolojisi',
    description:
      'Türk mutfağının klasiklerini editorial bir bakış açısıyla derliyoruz.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="tr"
      className={`${fraunces.variable} ${newsreader.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="grain min-h-screen flex flex-col">
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
