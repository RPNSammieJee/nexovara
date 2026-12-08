import { useCallback, useState } from 'react'
import { TriangleAlert } from 'lucide-react'
import ActivityChart from '../components/dashboard/ActivityChart'
import AssistantPanel from '../components/dashboard/AssistantPanel'
import HeroBanner from '../components/dashboard/HeroBanner'
import LatestActivity from '../components/dashboard/LatestActivity'
import RecentProjects from '../components/dashboard/RecentProjects'
import StatCard, { StatCardSkeleton } from '../components/dashboard/StatCard'
import { useProfile } from '../store/settingsStore'
import { useAsyncData } from '../hooks/useAsyncData'
import {
  getActivity,
  getDashboardStats,
  getLatestActivity,
  getRecentProjects,
} from '../services/dashboardService'
import type { TimeRange } from '../types/dashboard'

function DashboardPage() {
  const profile = useProfile()
  const [range, setRange] = useState<TimeRange>('30d')

  const fetchStats = useCallback(() => getDashboardStats(), [])
  const fetchActivity = useCallback(() => getActivity(range), [range])
  const fetchProjects = useCallback(() => getRecentProjects(), [])
  const fetchFeed = useCallback(() => getLatestActivity(), [])

  const stats = useAsyncData(fetchStats)
  const activity = useAsyncData(fetchActivity)
  const projects = useAsyncData(fetchProjects)
  const feed = useAsyncData(fetchFeed)

  return (
    <div className="space-y-6">
      <HeroBanner userName={profile.name} />

      <section aria-label="Overview statistics">
        {stats.error ? (
          <div
            role="alert"
            className="flex items-center justify-between gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm"
          >
            <span className="flex items-center gap-2">
              <TriangleAlert className="h-4 w-4 text-red-400" aria-hidden="true" />
              {stats.error}
            </span>
            <button
              type="button"
              onClick={stats.retry}
              className="rounded-lg border border-white/15 px-3 py-1 hover:bg-white/5"
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.data
              ? stats.data.map((stat) => <StatCard key={stat.id} stat={stat} />)
              : Array.from({ length: 4 }, (_, i) => <StatCardSkeleton key={i} />)}
          </div>
        )}
      </section>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ActivityChart
            range={range}
            onRangeChange={setRange}
            points={activity.data}
            loading={activity.loading}
            error={activity.error}
            onRetry={activity.retry}
          />
        </div>
        <AssistantPanel />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentProjects
          projects={projects.data}
          error={projects.error}
          onRetry={projects.retry}
        />
        <LatestActivity items={feed.data} error={feed.error} onRetry={feed.retry} />
      </div>

      <p className="text-center text-xs text-slate-500">
        Showing demo data. Live metrics arrive once the backend is connected.
      </p>
    </div>
  )
}

export default DashboardPage