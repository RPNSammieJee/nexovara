export type IndexStatus = 'indexed' | 'processing' | 'failed'

export interface LibraryDocument {
  id: number
  filename: string
  sizeBytes: number
  pageCount: number
  chunkCount: number
  status: IndexStatus
  error: string | null
  projectId: number | null
  /** ISO 8601 timestamp */
  createdAt: string
}