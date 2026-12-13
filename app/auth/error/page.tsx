import type { Metadata } from 'next'
import { RecoveryScreen } from '@/components/system/recovery-screen'

export const metadata: Metadata = {
  title: 'Account link unavailable | SpotSafe',
  robots: { index: false, follow: false },
}

export default function AuthErrorPage() {
  return (
    <RecoveryScreen
      actionHref="/admin/login"
      actionLabel="Return to sign in"
      eyebrow="Administrator portal"
      description="The account link may have expired or already been used. Confirm your email address, then try signing in again."
      title="That account link could not be used"
    />
  )
}
