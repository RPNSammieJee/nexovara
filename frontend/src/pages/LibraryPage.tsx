import { useCallback, useMemo, useRef, useState } from 'react'
import { LoaderCircle, Search, Upload, X } from 'lucide-react'
import ErrorNotice from '../components/common/ErrorNotice'
import DocumentCard from '../components/library/DocumentCard'
import { useAsyncData } from '../hooks/useAsyncData'
import { ApiError } from '../services/apiClient'
import { deleteDocument, getDocuments, uploadDocument } from '../services/libraryService'
import type { LibraryDocument } from '../types/library'

const MAX_MB = 10

function LibraryPage() {
  const [query, setQuery] = useState('')
  const [uploading, setUploading] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)

  const fetchDocuments = useCallback(() => getDocuments(), [])
  const { data, error, retry } = useAsyncData(fetchDocuments)

  const visible = useMemo(() => {
    if (!data) return []
    const needle = query.trim().toLowerCase()
    return needle ? data.filter((d) => d.filename.toLowerCase().includes(needle)) : data
  }, [data, query])

  const onFileChosen = async (file: File | undefined) => {
    if (fileInput.current) fileInput.current.value = '' // allows choosing the same file again
    if (!file) return
    setActionError(null)
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setActionError('Only PDF files are supported.')
      return
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setActionError(`File is larger than ${MAX_MB} MB.`)
      return
    }
    setUploading(true)
    try {
      await uploadDocument(file)
      retry()
    } catch (e) {
      setActionError(e instanceof ApiError ? e.message : 'Upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (document: LibraryDocument) => {
    if (!window.confirm(`Delete "${document.filename}"? This cannot be undone.`)) return
    setActionError(null)
    try {
      await deleteDocument(document.id)
      retry()
    } catch (e) {
      setActionError(e instanceof ApiError ? e.message : 'Could not delete the document.')
    }
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Knowledge Library</h1>
          <p className="mt-1 max-w-xl text-sm text-slate-400">
            Upload PDFs with selectable text. They are split into searchable passages and
            stored in your account. Scanned PDFs are not supported yet.
          </p>
        </div>
        <div>
          <input
            ref={fileInput}
            type="file"
            accept="application/pdf,.pdf"
            className="sr-only"
            tabIndex={-1}
            aria-label="Choose a PDF to upload"
            onChange={(e) => void onFileChosen(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-nx-violet to-nx-blue px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-nx-blue"
          >
            {uploading ? (
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Upload className="h-4 w-4" aria-hidden="true" />
            )}
            {uploading ? 'Uploading...' : 'Upload PDF'}
          </button>
        </div>
      </header>

      {actionError && (
        <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
          {actionError}
        </p>
      )}

      <div className="relative min-w-0 sm:max-w-md">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by filename..."
          aria-label="Search documents"
          maxLength={200}
          className="w-full rounded-xl border border-white/10 bg-nx-panel/60 py-2 pl-9 pr-9 text-sm text-nx-text placeholder:text-slate-500 focus:border-nx-violet focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-white focus-visible:outline-2 focus-visible:outline-nx-blue"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {error ? (
        <ErrorNotice message={error} onRetry={retry} />
      ) : !data ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Loading documents">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="h-36 animate-pulse rounded-2xl bg-white/5" />
          ))}
        </div>
      ) : data.length === 0 ? (
        <p className="rounded-2xl border border-white/10 bg-nx-panel/40 py-12 text-center text-sm text-slate-400">
          Your library is empty. Upload a PDF to get started.
        </p>
      ) : visible.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-nx-panel/40 py-12 text-center">
          <p className="text-sm text-slate-300">No documents match your search.</p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-3 rounded-lg border border-white/15 px-3 py-1.5 text-sm hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-nx-blue"
          >
            Clear search
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-400" aria-live="polite">
            Showing {visible.length} of {data.length} documents
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((doc) => (
              <DocumentCard key={doc.id} document={doc} onDelete={handleDelete} />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default LibraryPage