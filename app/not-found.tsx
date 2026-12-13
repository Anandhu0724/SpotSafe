import { RecoveryScreen } from '@/components/system/recovery-screen'

export default function NotFound() {
  return (
    <RecoveryScreen
      actionHref="/"
      actionLabel="Go home"
      eyebrow="Error 404"
      description="The page you requested may have moved or may no longer exist."
      title="We can’t find that page"
    />
  )
}
