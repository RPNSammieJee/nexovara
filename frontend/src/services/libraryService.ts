import type { LibraryDocument } from '../types/library'
import { apiFetch, normalizeApiDate } from './apiClient'

// Components call these functions and never call fetch directly.

interface ApiDocument {
  id: number
  filename: string
  size_bytes: number
  page_count: number
  chunk_count: number
  status: LibraryDocument['status']
  error: string | null
  project_id: number | null
  created_at: string
}

const toDocument = (d: ApiDocument): LibraryDocument => ({
  id: d.id,
  filename: d.filename,
  sizeBytes: d.size_bytes,
  pageCount: d.page_count,
  chunkCount: d.chunk_count,
  status: d.status,
  error: d.error,
  projectId: d.project_id,
  createdAt: normalizeApiDate(d.created_at),
})

export async function getDocuments(): Promise<LibraryDocument[]> {
  const documents = await apiFetch<ApiDocument[]>('/documents')
  return documents.map(toDocument)
}

export async function uploadDocument(file: File): Promise<LibraryDocument> {
  const form = new FormData()
  form.append('file', file)
  return toDocument(await apiFetch<ApiDocument>('/documents', { method: 'POST', body: form }))
}

export async function deleteDocument(id: number): Promise<void> {
  await apiFetch<void>(`/documents/${id}`, { method: 'DELETE' })
}