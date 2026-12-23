'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export function ResetPasswordForm({ expired = false }: { expired?: boolean }) {
  const [email, setEmail] = useState('nssunitno.180@gmail.com')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setIsSubmitting(true)

    try {
      const redirectUrl = new URL(
        process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${window.location.origin}/auth/callback`,
      )
      redirectUrl.searchParams.set('next', '/auth/update-password')

      const { error } = await createClient().auth.resetPasswordForEmail(email.trim(), {
        redirectTo: redirectUrl.toString(),
      })

      if (error?.status === 429) {
        setMessage('Too many reset requests. Please wait a while before trying again.')
        return
      }

      if (error) {
        setMessage('We could not process the request right now. Please try again later.')
        return
      }

      setMessage('If an administrator account exists for that email, a password reset link will arrive shortly. Check your inbox and spam folder.')
    } catch {
      setMessage('We could not connect to the account service. Please try again later.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-xl sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">SpotSafe administrator portal</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Reset your password</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Enter your administrator email. We&apos;ll send a secure link if the account is eligible.</p>
      {expired ? <p className="mt-5 rounded-lg border border-border bg-muted p-3 text-sm leading-relaxed" role="status">That recovery link has expired or is no longer valid. Request a fresh one below.</p> : null}
      <form className="mt-7 flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="reset-email">Email address</label>
          <input
            autoComplete="email"
            className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            id="reset-email"
            name="email"
            onChange={(event) => setEmail(event.target.value)}
            required
            type="email"
            value={email}
          />
        </div>
        {message ? <p className="text-sm leading-relaxed text-muted-foreground" role="status" aria-live="polite">{message}</p> : null}
        <button
          className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? 'Sending reset link…' : 'Send reset link'}
        </button>
      </form>
      <Link className="mt-5 inline-flex text-xs text-muted-foreground underline underline-offset-4" href="/admin/login">
        Back to administrator sign-in
      </Link>
    </section>
  )
}
