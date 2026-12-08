import { buildMockProjects } from '../data/mockProjects'
import type { Project } from '../types/projects'

// Components call this function and never import mock data directly.
// When the FastAPI backend exists, only this file changes.

const SIMULATED_DELAY_MS = 500

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

export async function getProjects(): Promise<Project[]> {
  await delay(SIMULATED_DELAY_MS)
  return buildMockProjects()
}