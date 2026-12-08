import type { ProjectStatus } from './overview'

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  /** 0 to 100 */
  progress: number
  documentCount: number
  queryCount: number
  /** ISO 8601 timestamp */
  updatedAt: string
}