import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { ReportsDashboard } from '@/components/admin/reports-dashboard'
import { RecoveryScreen } from '@/components/system/recovery-screen'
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

  if (membershipError) {
    return (
      <RecoveryScreen
        actionHref="/admin"
        actionLabel="Retry access check"
        eyebrow="Administrator portal"
        description="SpotSafe could not verify administrator access right now. Report data remains protected while the connection is checked."
        title="Access verification is unavailable"
      />
    )
  }

  if (!membership) redirect('/admin/login?access=denied')

  const { data: reports, error: reportsError } = await supabase
    .from('road_reports')
    .select('id,name,phone,place,lat,lng,created_at,review_status')
    .order('created_at', { ascending: false })
    .limit(500)

  if (reportsError) {
    return (
      <RecoveryScreen
        actionHref="/admin"
        actionLabel="Retry report list"
        eyebrow="Administrator portal"
        description="The private report queue could not be loaded. Your data remains protected; reconnect or try again."
        title="Reports are temporarily unavailable"
      />
    )
  }

  return <ReportsDashboard reports={reports ?? []} />
}
