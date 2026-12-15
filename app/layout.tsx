import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://spotsafe1.vercel.app'),
  title: 'SpotSafe — Road Safety Map',
  description: 'Report and check accident-prone spots and road hazards.',
  generator: 'SpotSafe',
  manifest: '/manifest.webmanifest',
  verification: {
    google: 'KcUBNDkotJACp_oFYjf3LWHQc2faYuZ9waZuUzE339M',
  },
  openGraph: {
    title: 'SpotSafe — Road Safety Map',
    description: 'Report and check accident-prone spots and road hazards.',
    url: 'https://spotsafe1.vercel.app',
    siteName: 'SpotSafe',
    images: [{ url: '/opengraph-image.png' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SpotSafe — Road Safety Map',
    description: 'Report and check accident-prone spots and road hazards.',
    images: ['/opengraph-image.png'],
  },
  appleWebApp: {
    capable: true,
    title: 'SpotSafe',
    statusBarStyle: 'black-translucent',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
