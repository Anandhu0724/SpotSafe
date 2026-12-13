'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

type RecoveryScreenProps = {
  eyebrow: string
  title: string
  description: string
  actionLabel: string
  actionHref?: string
  onAction?: () => void
  overlay?: boolean
}

export function RecoveryScreen({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  overlay = false,
}: RecoveryScreenProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [motionPaused, setMotionPaused] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) {
      videoRef.current?.pause()
      setMotionPaused(true)
    }
  }, [])

  function toggleMotion() {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      void video.play()
      setMotionPaused(false)
    } else {
      video.pause()
      setMotionPaused(true)
    }
  }

  const content = (
    <section className="flex w-full max-w-xl flex-col items-center rounded-3xl border border-border bg-card p-6 text-center text-card-foreground shadow-2xl sm:p-10">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{eyebrow}</p>
      <div className="my-7 size-44 overflow-hidden rounded-full border-2 border-primary bg-background p-1 sm:size-52">
        <video
          ref={videoRef}
          aria-hidden="true"
          autoPlay
          className="size-full rounded-full object-cover"
          loop
          muted
          playsInline
          preload="auto"
        >
          <source src="/spotsafe-error-loader.mp4" type="video/mp4" />
        </video>
      </div>
      <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">{description}</p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        {actionHref ? (
          <Link className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground" href={actionHref}>
            {actionLabel}
          </Link>
        ) : (
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            onClick={onAction}
            type="button"
          >
            {actionLabel}
          </button>
        )}
        <button
          aria-label={motionPaused ? 'Play SpotSafe recovery animation' : 'Pause SpotSafe recovery animation'}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-4 text-sm font-medium text-foreground"
          onClick={toggleMotion}
          type="button"
        >
          {motionPaused ? 'Play animation' : 'Pause animation'}
        </button>
      </div>
      <Link className="mt-6 text-sm text-muted-foreground underline underline-offset-4" href="/index.html">
        Return to SpotSafe
      </Link>
    </section>
  )

  if (overlay) {
    return (
      <div className="fixed inset-0 z-[100] flex min-h-svh items-center justify-center overflow-y-auto bg-background/95 px-4 py-8 text-foreground backdrop-blur-sm" role="alert" aria-live="assertive">
        {content}
      </div>
    )
  }

  return <main className="flex min-h-svh items-center justify-center bg-background px-4 py-10 text-foreground">{content}</main>
}
