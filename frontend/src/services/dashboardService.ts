import { buildMockActivity, mockStats } from '../data/mockDashboard'
import { buildMockFeed, buildMockProjects } from '../data/mockOverview'
import type { ActivityPoint, StatSummary, TimeRange } from '../types/dashboard'
import type { ActivityItem, ProjectSummary } from '../types/overview'

// Components call these functions and never import mock data directly.
// When the FastAPI backend exists, only this file changes.

const SIMULATED_DELAY_MS = 400

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

export async function getDashboardStats(): Promise<StatSummary[]> {
  await delay(SIMULATED_DELAY_MS)
  return mockStats
}

export async function getActivity(range: TimeRange): Promise<ActivityPoint[]> {
  await delay(SIMULATED_DELAY_MS)
  return buildMockActivity(range)
}

export async function getRecentProjects(): Promise<ProjectSummary[]> {
  await delay(SIMULATED_DELAY_MS)
  return buildMockProjects()
}

export async function getLatestActivity(): Promise<ActivityItem[]> {
  await delay(SIMULATED_DELAY_MS)
  return buildMockFeed()
}