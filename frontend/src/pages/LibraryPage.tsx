import { useCallback, useMemo, useState } from 'react'
import { Search, Upload, X } from 'lucide-react'
import ErrorNotice from '../components/common/ErrorNotice'
import DocumentCard from '../components/library/DocumentCard'
import { useAsyncData } from '../hooks/useAsyncData'
import { getDocuments } from '../services/libraryService'
import type { DocumentType } from '../types/library'

type TypeFilter = 'all' | DocumentType

const filterOptions: { value: TypeFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pdf', label: 'PDF' },
  { value: 'docx', label: 'DOCX' },
  { value: 'txt', label: 'TXT' },
]

function LibraryPage() {
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')

  const fetchDocuments = useCallback(() => getDocuments(), [])
  const { data, error, retry } = useAsyncData(fetchDocuments)

  const visible = useMemo(() => {
    if (!data) return []
    const needle = query.trim().toLowerCase()
    return data.filter((doc) => {
      if (typeFilter !== 'all' && doc.type !== typeFilter) return false
      if (!needle) return true
      return (
        doc.title.toLowerCase().includes(needle) ||
        doc.summary.toLowerCase().includes(needle) ||
        doc.tags.some((tag) => tag.toLowerCase().includes(needle))
      )
    })
  }, [data, query, typeFilter])

  const clearFilters = () => {
    setQuery('')
    setTypeFilter('all')
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Knowledge Library</h1>
          <p className="mt-1 max-w-xl text-sm text-slate-400">
            Browse and search your documents. Everything shown here is demo data.
          </p>
        </div>
        <button
          type="button"
          disabled
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm font-medium opacity-50"
          title="Uploads arrive with the backend"
        >
          <Upload className="h-4 w-4" aria-hidden="true" />
          Upload document
        </button>
      </header>

      <div className="rounded-2xl border border-dashed border-white/15 bg-nx-panel/30 p-5 text-center text-sm text-slate-400">
        Document upload is coming soon. It needs the backend first, so files can be
        validated, parsed and indexed safely. This page accepts no files yet.
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-0 flex-1 sm:max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documents, tags or summaries..."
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

        <div className="flex gap-2" role="group" aria-label="Filter by file type">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setTypeFilter(option.value)}
              aria-pressed={typeFilter === option.value}
              className={`rounded-full border px-3 py-1.5 text-sm transition focus-visible:outline-2 focus-visible:outline-nx-blue ${
                typeFilter === option.value
                  ? 'border-nx-violet bg-nx-violet/20 text-white'
                  : 'border-white/10 text-slate-300 hover:bg-white/5'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {error ? (
        <ErrorNotice message={error} onRetry={retry} />
      ) : !data ? (
        <div
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          role="status"
          aria-label="Loading documents"
        >
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-40 animate-pulse rounded-2xl bg-white/5" />
          ))}
        </div>
      ) : data.length === 0 ? (
        <p className="rounded-2xl border border-white/10 bg-nx-panel/40 py-12 text-center text-sm text-slate-400">
          Your library is empty. Documents you add will appear here.
        </p>
      ) : visible.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-nx-panel/40 py-12 text-center">
          <p className="text-sm text-slate-300">No documents match your search.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-3 rounded-lg border border-white/15 px-3 py-1.5 text-sm hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-nx-blue"
          >
            Clear search and filters
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-400" aria-live="polite">
            Showing {visible.length} of {data.length} documents
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((doc) => (
              <DocumentCard key={doc.id} document={doc} />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default LibraryPage