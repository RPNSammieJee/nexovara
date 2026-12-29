import { FileText, Trash2 } from 'lucide-react'
import { formatRelativeTime } from '../../utils/time'
import type { IndexStatus, LibraryDocument } from '../../types/library'

const statusStyles: Record<IndexStatus, { label: string; chip: string }> = {
  indexed: { label: 'Indexed', chip: 'bg-emerald-500/15 text-emerald-300' },
  processing: { label: 'Processing', chip: 'bg-nx-blue/15 text-nx-blue' },
  failed: { label: 'Failed', chip: 'bg-red-500/15 text-red-300' },
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

interface DocumentCardProps {
  document: LibraryDocument
  onDelete: (document: LibraryDocument) => void
}

function DocumentCard({ document, onDelete }: DocumentCardProps) {
  const status = statusStyles[document.status]

  return (
    <li className="flex flex-col rounded-2xl border border-white/10 bg-nx-panel/60 p-4">
      <div className="flex items-start gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-nx-blue/20 text-nx-blue"
          aria-hidden="true"
        >
          <FileText className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold" title={document.filename}>
            {document.filename}
          </h3>
          <p className="text-xs text-slate-400">
            PDF · {document.pageCount} pages · {formatSize(document.sizeBytes)}
          </p>
        </div>
        <span className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-medium ${status.chip}`}>
          {status.label}
        </span>
      </div>

      <p className="mt-3 text-sm text-slate-300">
        {document.status === 'failed'
          ? (document.error ?? 'This document could not be processed.')
          : `${document.chunkCount} searchable passages extracted.`}
      </p>

      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="text-xs text-slate-500">
          Added {formatRelativeTime(document.createdAt)}
        </span>
        <button
          type="button"
          onClick={() => onDelete(document)}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-slate-400 hover:bg-red-500/10 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-nx-blue"
          aria-label={`Delete ${document.filename}`}
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Delete
        </button>
      </div>
    </li>
  )
}

export default DocumentCard