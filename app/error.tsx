'use client'

import { RecoveryScreen } from '@/components/system/recovery-screen'

type RouteErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function RouteError({ reset }: RouteErrorProps) {
  return (
    <RecoveryScreen
      actionLabel="Try again"
      eyebrow="SpotSafe encountered an error"
      description="This page hit an unexpected problem. Your report data remains protected; try loading the page again."
      onAction={reset}
      title="We’re getting things back on track"
    />
  )
}
