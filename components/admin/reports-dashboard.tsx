import Link from 'next/link'
import { SignOutButton } from '@/components/auth/sign-out-button'

type ReportRow = {
  id: string
  name: string
  phone: string
  place: string
  lat: number
  lng: number
  created_at: string
  review_status: string | null
}

function formatDate(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? 'Date unavailable'
    : new Intl.DateTimeFormat('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Kolkata',
      }).format(date)
}

export function ReportsDashboard({ reports }: { reports: ReportRow[] }) {
  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link className="text-lg font-semibold tracking-tight" href="/index.html">SpotSafe</Link>
          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-xs uppercase tracking-widest text-muted-foreground sm:inline">Administrator</span>
            <SignOutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
        <section className="flex flex-col justify-between gap-5 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Private review queue</p>
            <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Reported spots</h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Reporter contact details are visible only to approved administrators.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-muted px-4 py-3">
            <p className="font-mono text-2xl font-semibold tabular-nums">{reports.length}</p>
            <p className="text-xs text-muted-foreground">latest reports shown</p>
          </div>
        </section>

        {reports.length === 0 ? (
          <section className="rounded-xl border border-border bg-card px-6 py-12 text-center">
            <h2 className="text-lg font-semibold">No reports yet</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">New community reports will appear here after submission.</p>
          </section>
        ) : (
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <caption className="sr-only">Latest SpotSafe reports and private reporter contact numbers</caption>
                <thead className="bg-muted text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium" scope="col">Reporter</th>
                    <th className="px-4 py-3 font-medium" scope="col">Phone number</th>
                    <th className="px-4 py-3 font-medium" scope="col">Reported location</th>
                    <th className="px-4 py-3 font-medium" scope="col">Submitted</th>
                    <th className="px-4 py-3 font-medium" scope="col">Review status</th>
                    <th className="px-4 py-3 font-medium" scope="col">Map</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map((report) => (
                    <tr className="border-t border-border align-top" key={report.id}>
                      <td className="px-4 py-4">
                        <p className="font-medium">{report.name}</p>
                        <p className="mt-1 font-mono text-xs text-muted-foreground">{report.id.slice(0, 8)}</p>
                      </td>
                      <td className="px-4 py-4 font-mono tabular-nums">{report.phone}</td>
                      <td className="max-w-sm px-4 py-4">{report.place}</td>
                      <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">{formatDate(report.created_at)}</td>
                      <td className="px-4 py-4">
                        <span className="inline-flex rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">
                          {report.review_status || 'Unreviewed'}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <a
                          className="font-medium underline decoration-border underline-offset-4 hover:decoration-foreground"
                          href={`https://www.google.com/maps?q=${encodeURIComponent(`${report.lat},${report.lng}`)}`}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          Open map
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <p className="text-xs leading-relaxed text-muted-foreground">
          Showing up to the latest 500 reports. Keep reporter numbers private and use them only to follow up on a road-safety report.
        </p>
      </div>
    </main>
  )
}
