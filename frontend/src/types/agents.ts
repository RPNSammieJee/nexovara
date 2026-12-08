export type RunStatus = 'idle' | 'running' | 'completed' | 'failed'

export interface AgentWorkflow {
  id: string
  name: string
  description: string
  /** Ordered pipeline stages. */
  steps: string[]
  /** Status shown before any run in this session. */
  initialStatus: 'idle' | 'completed'
  /** ISO 8601 timestamp, or null if it never ran. */
  lastRunAt: string | null
  /** Only used by the simulation: whether the demo run ends in failure. */
  demoOutcome: 'success' | 'failure'
}