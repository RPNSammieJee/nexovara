import { Activity } from 'lucide-react'

const plannedMetrics = [
  'Retrieval quality: how often the right passages are found',
  'Citation accuracy: whether claims match their source text',
  'Answer faithfulness: whether answers stay within the evidence',
  'Latency and usage over time',
]

function AnalyticsPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <header>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Analytics</h1>
          <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-slate-400">
            Planned
          </span>
        </div>
        <p className="mt-1 text-sm text-slate-400">
          Nothing is measured yet. This page will show real numbers once the backend and
          evaluation tests exist.
        </p>
      </header>

      <section
        className="rounded-2xl border border-white/10 bg-nx-panel/60 p-6"
        aria-labelledby="planned-heading"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nx-violet/20 text-nx-violet">
            <Activity className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 id="planned-heading" className="text-base font-semibold">
            Planned metrics
          </h2>
        </div>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-300">
          {plannedMetrics.map((metric) => (
            <li key={metric}>{metric}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default AnalyticsPage