import { FileText } from 'lucide-react'
import type { Source } from '../../types/research'

interface SourcesPanelProps {
  sources: Source[]
  highlightedId: string | null
}

function SourcesPanel({ sources, highlightedId }: SourcesPanelProps) {
  return (
    <aside
      className="flex max-h-[480px] flex-col rounded-2xl border border-white/10 bg-nx-panel/60 lg:h-[calc(100dvh-9rem)] lg:max-h-none"
      aria-labelledby="sources-heading"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <h2 id="sources-heading" className="text-base font-semibold">
          Sources
        </h2>
        <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-slate-400">
          Demo samples
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {sources.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-400">
            Sources appear here when an answer cites them.
          </p>
        ) : (
          <ol className="space-y-3">
            {sources.map((source, i) => (
              <li
                key={source.id}
                className={`rounded-xl border p-3 transition-colors ${
                  source.id === highlightedId
                    ? 'border-nx-violet bg-nx-violet/10'
                    : 'border-white/10 bg-nx-bg-alt'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-nx-violet/20 text-xs font-semibold text-nx-violet"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-sm font-medium">
                      <FileText className="h-3.5 w-3.5 shrink-0 text-nx-blue" aria-hidden="true" />
                      <span className="truncate">{source.title}</span>
                    </p>
                    <p className="text-xs text-slate-400">{source.location}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{source.excerpt}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </aside>
  )
}

export default SourcesPanel