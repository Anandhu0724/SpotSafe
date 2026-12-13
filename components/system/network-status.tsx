'use client'

import { useEffect, useState } from 'react'
import { RecoveryScreen } from '@/components/system/recovery-screen'

export function NetworkStatus() {
  const [offline, setOffline] = useState(false)

  useEffect(() => {
    const updateNetworkState = () => setOffline(!navigator.onLine)

    window.addEventListener('online', updateNetworkState)
    window.addEventListener('offline', updateNetworkState)
    updateNetworkState()

    if ('serviceWorker' in navigator) {
      void navigator.serviceWorker.register('/sw.js').catch(() => undefined)
    }

    return () => {
      window.removeEventListener('online', updateNetworkState)
      window.removeEventListener('offline', updateNetworkState)
    }
  }, [])

  if (!offline) return null

  return (
    <RecoveryScreen
      actionLabel="Try again"
      eyebrow="Connection interrupted"
      description="SpotSafe is offline right now. Your current page is still here; reconnect to continue safely."
      onAction={() => window.location.reload()}
      overlay
      title="Waiting for your connection"
    />
  )
}
