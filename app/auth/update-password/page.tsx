import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { UpdatePasswordForm } from '@/components/auth/update-password-form'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Choose a new password | SpotSafe',
  robots: { index: false, follow: false },
}

export default async function UpdatePasswordPage() {
  const supabase = await createClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser()

  if (userError || !user) redirect('/admin/reset-password?expired=1')

  const { data: membership, error: membershipError } = await supabase
    .from('road_safety_admins')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle()

  if (membershipError || !membership) redirect('/admin/login?access=denied')

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4 py-8 text-foreground">
      <div className="w-full max-w-md">
        <Link className="mb-8 inline-flex text-lg font-semibold tracking-tight" href="/index.html">
          SpotSafe
        </Link>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Administrator portal</p>
        <UpdatePasswordForm />
      </div>
    </main>
  )
}
