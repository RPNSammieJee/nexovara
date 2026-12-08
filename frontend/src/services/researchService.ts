import { buildMockReply } from '../data/mockResearch'
import type { AssistantReply } from '../types/research'

// Components call this function and never import mock data directly.
// When the FastAPI backend exists, only this file changes.

const SIMULATED_DELAY_MS = 900

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

export async function askQuestion(question: string): Promise<AssistantReply> {
  await delay(SIMULATED_DELAY_MS)
  return buildMockReply(question)
}