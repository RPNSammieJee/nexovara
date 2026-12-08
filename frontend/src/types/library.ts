export type DocumentType = 'pdf' | 'docx' | 'txt'

export type IndexStatus = 'indexed' | 'processing' | 'failed'

export interface LibraryDocument {
  id: string
  title: string
  type: DocumentType
  pages: number
  sizeKb: number
  /** ISO 8601 timestamp */
  addedAt: string
  status: IndexStatus
  tags: string[]
  summary: string
}