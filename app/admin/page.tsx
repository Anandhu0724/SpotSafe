import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { ReportsDashboard } from '@/components/admin/reports-dashboard'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Report dashboard | SpotSafe',
  robots: { index: false, follow: false },
}

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser()

  if (userError || !user) redirect('/admin/login')

  const { data: membership, error: membershipError } = await supabase
    .from('road_safety_admins')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle()

  if (membershipError || !membership) redirect('/admin/login?access=denied')

  const { data: reports, error: reportsError } = await supabase
    .from('road_reports')
    .select('id,name,phone,place,lat,lng,created_at,review_status')
    .order('created_at', { ascending: false })
    .limit(500)

  if (reportsError) {
    return (
      <main className="flex min-h-svh items-center justify-center bg-background px-4 text-foreground">
        <div className="max-w-lg rounded-xl border border-border bg-card p-6 text-center">
          <h1 className="text-xl font-semibold">Reports are unavailable</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">The secure report list could not be loaded. Refresh the page or try again later.</p>
        </div>
      </main>
    )
  }

  return <ReportsDashboard reports={reports ?? []} />
}
