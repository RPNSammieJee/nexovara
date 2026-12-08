import { buildMockDocuments } from '../data/mockLibrary'
import type { LibraryDocument } from '../types/library'

// Components call this function and never import mock data directly.
// When the FastAPI backend exists, only this file changes.

const SIMULATED_DELAY_MS = 500

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

export async function getDocuments(): Promise<LibraryDocument[]> {
  await delay(SIMULATED_DELAY_MS)
  return buildMockDocuments()
}