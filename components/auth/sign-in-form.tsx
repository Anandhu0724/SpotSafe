'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { RecoveryScreen } from '@/components/system/recovery-screen'
import { createClient } from '@/lib/supabase/client'

export function SignInForm({ accessDenied = false }: { accessDenied?: boolean }) {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [networkIssue, setNetworkIssue] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')
    setIsSubmitting(true)

    try {
      const supabase = createClient()
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (error) {
        if (error.code === 'email_not_confirmed') {
          setErrorMessage('Confirm your email from the message in your inbox before signing in.')
        } else if (error.status === 429) {
          setErrorMessage('Too many sign-in attempts. Please wait and try again.')
        } else {
          setErrorMessage('Email or password did not match an approved administrator account.')
        }
        return
      }

      const userId = data.user?.id
      if (!userId) {
        await supabase.auth.signOut()
        setErrorMessage('Administrator access could not be verified. Please try again.')
        return
      }

      const { data: membership, error: membershipError } = await supabase
        .from('road_safety_admins')
        .select('user_id')
        .eq('user_id', userId)
        .maybeSingle()

      if (membershipError) {
        await supabase.auth.signOut()
        setNetworkIssue(true)
        return
      }

      if (!membership) {
        await supabase.auth.signOut()
        setErrorMessage('This account is not approved for administrator access.')
        return
      }

      router.replace('/admin')
      router.refresh()
    } catch {
      try {
        await createClient().auth.signOut()
      } catch {
        // Server-side admin membership checks still protect report access if sign-out is offline.
      }
      setNetworkIssue(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (networkIssue) {
    return (
      <RecoveryScreen
        actionLabel="Back to sign in"
        eyebrow="Administrator portal"
        description="The account service could not be reached. Reconnect, then return to sign in."
        onAction={() => setNetworkIssue(false)}
        title="Connection interrupted"
      />
    )
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-xl sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">SpotSafe administrator portal</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Administrator sign-in</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Sign in with an account that has been approved for SpotSafe administration.</p>
      {accessDenied ? <p className="mt-5 rounded-lg border border-border bg-muted p-3 text-sm leading-relaxed" role="status">This account is not approved for administrator access.</p> : null}
      <form className="mt-7 flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="signin-email">Email address</label>
          <input
            autoComplete="username"
            className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            id="signin-email"
            name="email"
            onChange={(event) => setEmail(event.target.value)}
            required
            type="email"
            value={email}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="signin-password">Password</label>
          <input
            autoComplete="current-password"
            className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            id="signin-password"
            name="password"
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />
        </div>
        {errorMessage ? <p className="text-sm text-destructive" role="alert">{errorMessage}</p> : null}
        <button
          className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? 'Checking access…' : 'Sign in'}
        </button>
      </form>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Public account creation is disabled. Administrator membership is managed securely.</p>
      <Link className="mt-5 inline-flex text-xs text-muted-foreground underline underline-offset-4" href="/index.html">
        Back to SpotSafe
      </Link>
    </section>
  )
}
