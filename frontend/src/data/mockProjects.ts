import type { Project } from '../types/projects'

// DEMO DATA: invented projects, not real records. Replaced by API responses later.
const hoursAgo = (hours: number) =>
  new Date(Date.now() - hours * 3_600_000).toISOString()

export function buildMockProjects(): Project[] {
  return [
    {
      id: 'pr1',
      name: 'AI in Education Research',
      description: 'Sample project exploring how AI tools are used in classrooms.',
      status: 'active',
      progress: 75,
      documentCount: 12,
      queryCount: 41,
      updatedAt: hoursAgo(2),
    },
    {
      id: 'pr2',
      name: 'Tech Innovation Trends',
      description: 'Sample project tracking emerging technology themes.',
      status: 'in-progress',
      progress: 60,
      documentCount: 8,
      queryCount: 27,
      updatedAt: hoursAgo(4),
    },
    {
      id: 'pr3',
      name: 'Future of Work',
      description: 'Sample project on remote work and automation. Not started yet.',
      status: 'planning',
      progress: 0,
      documentCount: 2,
      queryCount: 0,
      updatedAt: hoursAgo(24),
    },
    {
      id: 'pr4',
      name: 'Market Analysis Q3',
      description: 'Sample quarterly market review with supporting filings.',
      status: 'active',
      progress: 88,
      documentCount: 19,
      queryCount: 56,
      updatedAt: hoursAgo(30),
    },
    {
      id: 'pr5',
      name: 'Policy Brief Review',
      description: 'Sample project comparing policy documents across regions.',
      status: 'in-progress',
      progress: 35,
      documentCount: 6,
      queryCount: 14,
      updatedAt: hoursAgo(72),
    },
    {
      id: 'pr6',
      name: 'Literature Survey',
      description: 'Sample literature review. Scoping and reading list only.',
      status: 'planning',
      progress: 10,
      documentCount: 4,
      queryCount: 3,
      updatedAt: hoursAgo(120),
    },
  ]
}