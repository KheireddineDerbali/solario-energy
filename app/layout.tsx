import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'
import { ThemeProvider } from '@/lib/theme-context'

const geist = Geist({ subsets: ['latin'] })
const geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Solario Energy - Installation Panneaux Solaires Tunisie',
  description: 'Leader en énergie solaire en Tunisie. Installation, maintenance et sous-traitance de panneaux solaires photovoltaïques pour particuliers et professionnels.',
  keywords: 'Panneaux solaires Tunisie, Énergie solaire, Photovoltaïque, Installation solaire, Maintenance solaire, Solario Energy, Bassem Nsira',
  authors: [{ name: 'Solario Energy' }, { name: 'Bassem Nsira' }],
  creator: 'Solario Energy',
  publisher: 'Solario Energy',
  icons: {
    icon: '/projects/logo-soloario.png',
    shortcut: '/projects/logo-soloario.png',
    apple: '/projects/logo-soloario.png',
  },
  themeColor: '#002850',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  openGraph: {
    title: 'Solario Energy - L\'avenir est solaire',
    description: 'Leader en énergie solaire en Tunisie. Découvrez nos solutions pour une énergie propre et économique.',
    url: 'https://solario-energy.tn',
    siteName: 'Solario Energy',
    images: [
      {
        url: '/projects/logo-soloario.png',
        width: 800,
        height: 600,
        alt: 'Solario Energy Logo',
      },
    ],
    locale: 'fr_TN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <style>{`html[dir="rtl"] { direction: rtl; }`}</style>
      </head>
      <body className={`${geist.className} antialiased font-sans bg-background text-foreground`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
