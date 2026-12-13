import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { SignInForm } from '@/components/auth/sign-in-form'
import { RecoveryScreen } from '@/components/system/recovery-screen'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Administrator sign-in | SpotSafe',
  robots: { index: false, follow: false },
}

type AdminLoginPageProps = {
  searchParams: Promise<{ access?: string }>
}

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const params = await searchParams
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError && authError.name !== 'AuthSessionMissingError') {
    return (
      <RecoveryScreen
        actionHref="/admin/login"
        actionLabel="Retry sign in"
        eyebrow="Administrator portal"
        description="SpotSafe could not reach the account service to check your session. Try again when the connection is available."
        title="Account verification is unavailable"
      />
    )
  }

  if (user) {
    const { data: membership, error: membershipError } = await supabase
      .from('road_safety_admins')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle()

    if (membershipError) {
      return (
        <RecoveryScreen
          actionHref="/admin/login"
          actionLabel="Retry access check"
          eyebrow="Administrator portal"
          description="The administrator allowlist could not be checked just now. Try again when the connection is available."
          title="Access verification is unavailable"
        />
      )
    }

    if (membership) redirect('/admin')
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4 py-8 text-foreground">
      <div className="w-full max-w-md">
        <Link className="mb-8 inline-flex text-lg font-semibold tracking-tight" href="/index.html">
          SpotSafe
        </Link>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Administrator portal</p>
        <SignInForm accessDenied={params.access === 'denied'} />
      </div>
    </main>
  )
}
