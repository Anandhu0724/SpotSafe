import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { SignInForm } from '@/components/auth/sign-in-form'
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
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    const { data: membership } = await supabase
      .from('road_safety_admins')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle()

    if (membership) redirect('/admin')
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4 py-8 text-foreground">
      <div className="w-full max-w-md">
        <Link className="mb-8 inline-flex text-lg font-semibold tracking-tight" href="/index.html">
          SpotSafe
        </Link>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Administrator portal</p>
        <SignInForm accessDenied={params.access === 'denied'} defaultEmail="nssunitno.180@gmail.com" />
      </div>
    </main>
  )
}
