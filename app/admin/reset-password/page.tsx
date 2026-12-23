import type { Metadata } from 'next'
import Link from 'next/link'
import { ResetPasswordForm } from '@/components/auth/reset-password-form'

export const metadata: Metadata = {
  title: 'Reset administrator password | SpotSafe',
  robots: { index: false, follow: false },
}

type ResetPasswordPageProps = {
  searchParams: Promise<{ expired?: string }>
}

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const params = await searchParams

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4 py-8 text-foreground">
      <div className="w-full max-w-md">
        <Link className="mb-8 inline-flex text-lg font-semibold tracking-tight" href="/index.html">
          SpotSafe
        </Link>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Administrator portal</p>
        <ResetPasswordForm expired={params.expired === '1'} />
      </div>
    </main>
  )
}
