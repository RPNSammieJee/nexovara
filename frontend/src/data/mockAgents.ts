import type { AgentWorkflow } from '../types/agents'

// DEMO DATA: invented workflows. Runs are simulated with timers only.
const hoursAgo = (hours: number) =>
  new Date(Date.now() - hours * 3_600_000).toISOString()

export function buildMockAgents(): AgentWorkflow[] {
  return [
    {
      id: 'ag1',
      name: 'Literature Scout',
      description: 'Plans a search, gathers relevant passages and summarizes what the sources say.',
      steps: ['Plan investigation', 'Search knowledge base', 'Summarize findings'],
      initialStatus: 'completed',
      lastRunAt: hoursAgo(3),
      demoOutcome: 'success',
    },
    {
      id: 'ag2',
      name: 'Evidence Reviewer',
      description: 'Checks whether retrieved passages are relevant and flags gaps in the evidence.',
      steps: ['Collect passages', 'Assess relevance', 'Identify evidence gaps', 'Verify claims'],
      initialStatus: 'idle',
      lastRunAt: null,
      demoOutcome: 'failure',
    },
    {
      id: 'ag3',
      name: 'Report Writer',
      description: 'Turns reviewed evidence into a structured report with citations.',
      steps: ['Outline report', 'Draft sections', 'Attach citations'],
      initialStatus: 'idle',
      lastRunAt: null,
      demoOutcome: 'success',
    },
    {
      id: 'ag4',
      name: 'Citation Checker',
      description: 'Confirms each claim in an answer maps to a real source passage.',
      steps: ['Extract claims', 'Match to sources', 'Report mismatches'],
      initialStatus: 'completed',
      lastRunAt: hoursAgo(26),
      demoOutcome: 'success',
    },
  ]
}