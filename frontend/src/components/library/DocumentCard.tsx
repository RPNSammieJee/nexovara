import { FileText } from 'lucide-react'
import { formatRelativeTime } from '../../utils/time'
import type { IndexStatus, LibraryDocument } from '../../types/library'

const statusStyles: Record<IndexStatus, { label: string; chip: string }> = {
  indexed: { label: 'Indexed', chip: 'bg-emerald-500/15 text-emerald-300' },
  processing: { label: 'Processing', chip: 'bg-nx-blue/15 text-nx-blue' },
  failed: { label: 'Failed', chip: 'bg-red-500/15 text-red-300' },
}

function formatSize(kb: number): string {
  return kb < 1024 ? `${kb} KB` : `${(kb / 1024).toFixed(1)} MB`
}

function DocumentCard({ document }: { document: LibraryDocument }) {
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
          <h3 className="truncate text-sm font-semibold">{document.title}</h3>
          <p className="text-xs text-slate-400">
            {document.type.toUpperCase()} · {document.pages} pages · {formatSize(document.sizeKb)}
          </p>
        </div>
        <span className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-medium ${status.chip}`}>
          {status.label}
        </span>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-slate-300">{document.summary}</p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
          {document.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-slate-300"
            >
              {tag}
            </li>
          ))}
        </ul>
        <span className="text-xs text-slate-500">
          Added {formatRelativeTime(document.addedAt)}
        </span>
      </div>
    </li>
  )
}

export default DocumentCard