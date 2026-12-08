import { BarChart3, RefreshCw, TriangleAlert } from 'lucide-react'
import type { ActivityPoint, TimeRange } from '../../types/dashboard'

interface ActivityChartProps {
  range: TimeRange
  onRangeChange: (range: TimeRange) => void
  points: ActivityPoint[] | null
  loading: boolean
  error: string | null
  onRetry: () => void
}

const rangeOptions: { value: TimeRange; label: string }[] = [
  { value: '24h', label: 'Last 24 hours' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
]

const W = 640
const H = 260
const PAD = { top: 12, right: 16, bottom: 28, left: 40 }
const PLOT_W = W - PAD.left - PAD.right
const PLOT_H = H - PAD.top - PAD.bottom

interface Pt {
  x: number
  y: number
}

// Catmull-Rom spline converted to cubic Bezier segments for smooth lines.
function smoothPath(pts: Pt[]): string {
  if (pts.length < 2) return ''
  let d = `M ${pts[0].x} ${pts[0].y}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1x = p1.x + (p2.x - p0.x) / 6
    const c1y = p1.y + (p2.y - p0.y) / 6
    const c2x = p2.x - (p3.x - p1.x) / 6
    const c2y = p2.y - (p3.y - p1.y) / 6
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`
  }
  return d
}

function niceStep(max: number): number {
  const target = max / 4
  const steps = [5, 10, 20, 25, 50, 100, 200, 500]
  return steps.find((s) => s >= target) ?? 1000
}

function Chart({ points }: { points: ActivityPoint[] }) {
  const n = points.length
  const maxValue = Math.max(...points.map((p) => Math.max(p.queries, p.insights)))
  const step = niceStep(maxValue)
  const yMax = step * 4

  const x = (i: number) => PAD.left + (n === 1 ? 0 : (i * PLOT_W) / (n - 1))
  const y = (v: number) => PAD.top + PLOT_H - (v / yMax) * PLOT_H
  const baseline = PAD.top + PLOT_H

  const series = [
    { key: 'queries' as const, color: 'var(--color-nx-violet)', gradient: 'nx-area-queries' },
    { key: 'insights' as const, color: 'var(--color-nx-blue)', gradient: 'nx-area-insights' },
  ]

  const labelEvery = Math.ceil(n / 6)
  const totalQueries = points.reduce((sum, p) => sum + p.queries, 0)
  const totalInsights = points.reduce((sum, p) => sum + p.insights, 0)

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="img"
      aria-label={`Research activity chart. Total queries: ${totalQueries}. Total insights: ${totalInsights}. Demo data.`}
    >
      <defs>
        {series.map((s) => (
          <linearGradient key={s.gradient} id={s.gradient} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={s.color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={s.color} stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>

      {[0, 1, 2, 3, 4].map((tick) => {
        const value = tick * step
        return (
          <g key={tick}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y(value)}
              y2={y(value)}
              stroke="#ffffff"
              strokeOpacity="0.08"
            />
            <text
              x={PAD.left - 8}
              y={y(value) + 4}
              textAnchor="end"
              fontSize="11"
              fill="#94a3b8"
            >
              {value}
            </text>
          </g>
        )
      })}

      {series.map((s) => {
        const pts = points.map((p, i) => ({ x: x(i), y: y(p[s.key]) }))
        const line = smoothPath(pts)
        const area = `${line} L ${pts[pts.length - 1].x} ${baseline} L ${pts[0].x} ${baseline} Z`
        return (
          <g key={s.key}>
            <path d={area} fill={`url(#${s.gradient})`} />
            <path d={line} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )
      })}

      {points.map((p, i) =>
        i % labelEvery === 0 ? (
          <text
            key={`${p.label}-${i}`}
            x={x(i)}
            y={H - 8}
            textAnchor="middle"
            fontSize="11"
            fill="#94a3b8"
          >
            {p.label}
          </text>
        ) : null,
      )}
    </svg>
  )
}

function ActivityChart({
  range,
  onRangeChange,
  points,
  loading,
  error,
  onRetry,
}: ActivityChartProps) {
  return (
    <section
      className="rounded-2xl border border-white/10 bg-nx-panel/60 p-5"
      aria-labelledby="activity-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="activity-heading" className="flex items-center gap-2 text-base font-semibold">
          <BarChart3 className="h-5 w-5 text-nx-violet" aria-hidden="true" />
          Research Activity
        </h2>
        <label className="text-sm">
          <span className="sr-only">Date range</span>
          <select
            value={range}
            onChange={(e) => onRangeChange(e.target.value as TimeRange)}
            className="rounded-lg border border-white/10 bg-nx-bg-alt px-3 py-1.5 text-sm text-nx-text focus:border-nx-violet focus:outline-none"
          >
            {rangeOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 min-h-[220px]">
        {error ? (
          <div
            role="alert"
            className="flex h-[220px] flex-col items-center justify-center gap-3 text-center"
          >
            <TriangleAlert className="h-6 w-6 text-red-400" aria-hidden="true" />
            <p className="text-sm text-slate-300">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-1.5 text-sm hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-nx-blue"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Retry
            </button>
          </div>
        ) : !points ? (
          <div
            className="h-[220px] animate-pulse rounded-xl bg-white/5"
            role="status"
            aria-label="Loading chart"
          />
        ) : (
          <div className={loading ? 'opacity-50 transition-opacity' : 'transition-opacity'}>
            <Chart points={points} />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-center gap-6 text-sm text-slate-300">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-nx-violet" aria-hidden="true" />
          Queries
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-nx-blue" aria-hidden="true" />
          Insights
        </span>
      </div>
    </section>
  )
}

export default ActivityChart