'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export function UpdatePasswordForm() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')

    if (password.length < 12) {
      setMessage('Choose a password with at least 12 characters.')
      return
    }

    if (password !== confirmPassword) {
      setMessage('The passwords do not match.')
      return
    }

    setIsSubmitting(true)

    try {
      const { error } = await createClient().auth.updateUser({ password })

      if (error) {
        setMessage('The recovery session may have expired. Request a new reset link and try again.')
        return
      }

      router.replace('/admin')
      router.refresh()
    } catch {
      setMessage('We could not update your password. Request a new reset link and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-xl sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">SpotSafe administrator portal</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Choose a new password</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Use at least 12 characters and avoid reusing a password shared in chat.</p>
      <form className="mt-7 flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="new-password">New password</label>
          <input
            autoComplete="new-password"
            className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            id="new-password"
            minLength={12}
            name="password"
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="confirm-password">Confirm new password</label>
          <input
            autoComplete="new-password"
            className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            id="confirm-password"
            minLength={12}
            name="confirmPassword"
            onChange={(event) => setConfirmPassword(event.target.value)}
            required
            type="password"
            value={confirmPassword}
          />
        </div>
        {message ? <p className="text-sm leading-relaxed text-destructive" role="alert">{message}</p> : null}
        <button
          className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? 'Updating password…' : 'Update password'}
        </button>
      </form>
      <Link className="mt-5 inline-flex text-xs text-muted-foreground underline underline-offset-4" href="/admin/login">
        Back to administrator sign-in
      </Link>
    </section>
  )
}
