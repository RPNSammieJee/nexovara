import type { ProjectStatus } from '../types/overview'
import type { NewProject, Project } from '../types/projects'
import { apiFetch, normalizeApiDate } from './apiClient'

// Components call these functions and never call fetch directly.

interface ApiProject {
  id: number
  name: string
  description: string
  status: ProjectStatus
  created_at: string
  updated_at: string
}

const toProject = (p: ApiProject): Project => ({
  id: p.id,
  name: p.name,
  description: p.description,
  status: p.status,
  createdAt: normalizeApiDate(p.created_at),
  updatedAt: normalizeApiDate(p.updated_at),
})

export async function getProjects(): Promise<Project[]> {
  const projects = await apiFetch<ApiProject[]>('/projects')
  return projects.map(toProject)
}

export async function createProject(input: NewProject): Promise<Project> {
  return toProject(await apiFetch<ApiProject>('/projects', { method: 'POST', json: input }))
}

export async function deleteProject(id: number): Promise<void> {
  await apiFetch<void>(`/projects/${id}`, { method: 'DELETE' })
}