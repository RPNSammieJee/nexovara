export type TimeRange = '24h' | '7d' | '30d' | '90d'

export type StatIcon = 'projects' | 'queries' | 'success' | 'time'

export interface StatSummary {
  id: string
  label: string
  value: string
  /** Percent change versus the previous period. Negative means a decrease. */
  change: number
  icon: StatIcon
}

export interface ActivityPoint {
  label: string
  queries: number
  insights: number
}