export type ProjectStatus = 'active' | 'in-progress' | 'planning'

export interface ProjectSummary {
  id: string
  name: string
  /** ISO 8601 timestamp */
  updatedAt: string
  status: ProjectStatus
  /** 0 to 100 */
  progress: number
}

export type ActivityKind = 'insight' | 'document' | 'project'

export interface ActivityItem {
  id: string
  kind: ActivityKind
  title: string
  detail: string
  /** ISO 8601 timestamp */
  occurredAt: string
}