'use client'

import { Geist, Geist_Mono } from 'next/font/google'
import { RecoveryScreen } from '@/components/system/recovery-screen'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

type GlobalErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        <RecoveryScreen
          actionLabel="Try again"
          eyebrow="SpotSafe encountered an error"
          description="A serious page error interrupted this session. Refresh to try again."
          onAction={reset}
          title="We’re getting things back on track"
        />
      </body>
    </html>
  )
}
