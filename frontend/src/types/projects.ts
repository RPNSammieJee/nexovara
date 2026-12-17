import type { ProjectStatus } from './overview'

export interface Project {
  id: number
  name: string
  description: string
  status: ProjectStatus
  /** ISO 8601 timestamps */
  createdAt: string
  updatedAt: string
}

export interface NewProject {
  name: string
  description: string
  status: ProjectStatus
}