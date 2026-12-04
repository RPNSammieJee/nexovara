import { ArrowDown, ArrowUp, CircleCheck, Clock, FileText, Search } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { StatIcon, StatSummary } from '../../types/dashboard'

const iconMap: Record<StatIcon, { icon: LucideIcon; tile: string }> = {
  projects: { icon: FileText, tile: 'bg-nx-violet/20 text-nx-violet' },
  queries: { icon: Search, tile: 'bg-nx-blue/20 text-nx-blue' },
  success: { icon: CircleCheck, tile: 'bg-emerald-500/20 text-emerald-400' },
  time: { icon: Clock, tile: 'bg-nx-violet/20 text-nx-violet' },
}

export function StatCardSkeleton() {
  return (
    <div
      className="h-[88px] animate-pulse rounded-2xl border border-white/10 bg-nx-panel/40"
      aria-hidden="true"
    />
  )
}

function StatCard({ stat }: { stat: StatSummary }) {
  const { icon: Icon, tile } = iconMap[stat.icon]
  const isUp = stat.change >= 0
  const Trend = isUp ? ArrowUp : ArrowDown

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-nx-panel/60 p-4">
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tile}`}>
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-2xl font-semibold leading-tight">{stat.value}</p>
        <p className="truncate text-sm text-slate-400">{stat.label}</p>
      </div>
      <span
        className={`flex items-center gap-0.5 text-sm font-medium ${
          isUp ? 'text-emerald-400' : 'text-red-400'
        }`}
      >
        <Trend className="h-3.5 w-3.5" aria-hidden="true" />
        {Math.abs(stat.change)}%
        <span className="sr-only">{isUp ? ' increase' : ' decrease'}</span>
      </span>
    </div>
  )
}

export default StatCard