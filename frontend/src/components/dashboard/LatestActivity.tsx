import { Link } from 'react-router-dom'
import { ArrowRight, CircleCheck, FileText, Lightbulb } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import ErrorNotice from '../common/ErrorNotice'
import { formatRelativeTime } from '../../utils/time'
import type { ActivityItem, ActivityKind } from '../../types/overview'

interface LatestActivityProps {
  items: ActivityItem[] | null
  error: string | null
  onRetry: () => void
}

const kindStyles: Record<ActivityKind, { icon: LucideIcon; tile: string }> = {
  insight: { icon: Lightbulb, tile: 'bg-nx-violet/20 text-nx-violet' },
  document: { icon: FileText, tile: 'bg-nx-blue/20 text-nx-blue' },
  project: { icon: CircleCheck, tile: 'bg-emerald-500/20 text-emerald-400' },
}

function LatestActivity({ items, error, onRetry }: LatestActivityProps) {
  return (
    <section
      className="rounded-2xl border border-white/10 bg-nx-panel/60 p-5"
      aria-labelledby="latest-activity-heading"
    >
      <div className="flex items-center justify-between">
        <h2 id="latest-activity-heading" className="text-base font-semibold">
          Latest Activity
        </h2>
        <Link
          to="/research"
          className="inline-flex items-center gap-1 text-sm text-nx-violet hover:underline focus-visible:outline-2 focus-visible:outline-nx-blue"
        >
          View all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {error ? (
        <ErrorNotice message={error} onRetry={onRetry} />
      ) : !items ? (
        <div className="mt-3 space-y-3" role="status" aria-label="Loading activity">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-14 animate-pulse rounded-xl bg-white/5" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-400">
          No activity yet. Your recent research will appear here.
        </p>
      ) : (
        <ul className="mt-2 divide-y divide-white/5">
          {items.map((item) => {
            const { icon: Icon, tile } = kindStyles[item.kind]
            return (
              <li key={item.id} className="flex items-center gap-4 py-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${tile}`}
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.title}</p>
                  <p className="truncate text-xs text-slate-400">{item.detail}</p>
                </div>
                <span className="shrink-0 text-xs text-slate-400">
                  {formatRelativeTime(item.occurredAt)}
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default LatestActivity