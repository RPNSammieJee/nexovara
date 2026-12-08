import { buildMockAgents } from '../data/mockAgents'
import type { AgentWorkflow } from '../types/agents'

// Components call this function and never import mock data directly.
// When the FastAPI backend exists, only this file changes.

const SIMULATED_DELAY_MS = 500

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

export async function getAgents(): Promise<AgentWorkflow[]> {
  await delay(SIMULATED_DELAY_MS)
  return buildMockAgents()
}