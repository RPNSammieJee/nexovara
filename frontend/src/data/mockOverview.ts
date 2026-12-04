import type { ActivityItem, ProjectSummary } from '../types/overview'

// DEMO DATA: not real records. Replaced by API responses in a later phase.
const minutesAgo = (minutes: number) =>
  new Date(Date.now() - minutes * 60_000).toISOString()

export function buildMockProjects(): ProjectSummary[] {
  return [
    {
      id: 'p1',
      name: 'AI in Education Research',
      updatedAt: minutesAgo(120),
      status: 'active',
      progress: 75,
    },
    {
      id: 'p2',
      name: 'Tech Innovation Trends',
      updatedAt: minutesAgo(240),
      status: 'in-progress',
      progress: 60,
    },
    {
      id: 'p3',
      name: 'Future of Work',
      updatedAt: minutesAgo(1440),
      status: 'planning',
      progress: 0,
    },
  ]
}

export function buildMockFeed(): ActivityItem[] {
  return [
    {
      id: 'a1',
      kind: 'insight',
      title: 'New insight generated',
      detail: 'Key trends in AI adoption',
      occurredAt: minutesAgo(2),
    },
    {
      id: 'a2',
      kind: 'document',
      title: 'Document added',
      detail: 'AI Research Report.pdf',
      occurredAt: minutesAgo(15),
    },
    {
      id: 'a3',
      kind: 'project',
      title: 'Project updated',
      detail: 'Tech Innovation Trends',
      occurredAt: minutesAgo(60),
    },
  ]
}