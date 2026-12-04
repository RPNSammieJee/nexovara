import type { ActivityPoint, StatSummary, TimeRange } from '../types/dashboard'

// DEMO DATA: not real metrics. Replaced by API responses in a later phase.
export const mockStats: StatSummary[] = [
  { id: 'projects', label: 'Total Projects', value: '24', change: 12, icon: 'projects' },
  { id: 'queries', label: 'Research Queries', value: '128', change: 28, icon: 'queries' },
  { id: 'success', label: 'Success Rate', value: '98%', change: 5, icon: 'success' },
  { id: 'time', label: 'Research Time', value: '12.5h', change: 20, icon: 'time' },
]

interface RangeConfig {
  points: number
  stepHours: number
  scale: number
}

const RANGE_CONFIG: Record<TimeRange, RangeConfig> = {
  '24h': { points: 24, stepHours: 1, scale: 8 },
  '7d': { points: 7, stepHours: 24, scale: 60 },
  '30d': { points: 30, stepHours: 24, scale: 90 },
  '90d': { points: 30, stepHours: 72, scale: 110 },
}

function formatLabel(date: Date, range: TimeRange): string {
  if (range === '24h') {
    return date.toLocaleTimeString('en-US', { hour: 'numeric' })
  }
  if (range === '7d') {
    return date.toLocaleDateString('en-US', { weekday: 'short' })
  }
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

// Deterministic wave-based values, so the chart looks the same on every load.
export function buildMockActivity(range: TimeRange): ActivityPoint[] {
  const { points, stepHours, scale } = RANGE_CONFIG[range]
  const now = Date.now()

  return Array.from({ length: points }, (_, i) => {
    const date = new Date(now - (points - 1 - i) * stepHours * 3_600_000)
    const queries = scale * (0.55 + 0.22 * (Math.sin(i * 0.9) + Math.cos(i * 0.37)))
    const insights =
      scale * (0.4 + 0.18 * Math.sin(i * 0.6 + 1.5) + 0.1 * Math.cos(i * 1.3))
    return {
      label: formatLabel(date, range),
      queries: Math.max(1, Math.round(queries)),
      insights: Math.max(1, Math.round(insights)),
    }
  })
}