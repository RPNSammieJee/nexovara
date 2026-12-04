import { RefreshCw, TriangleAlert } from 'lucide-react'

interface ErrorNoticeProps {
  message: string
  onRetry: () => void
}

function ErrorNotice({ message, onRetry }: ErrorNoticeProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center gap-3 py-8 text-center"
    >
      <TriangleAlert className="h-6 w-6 text-red-400" aria-hidden="true" />
      <p className="text-sm text-slate-300">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-1.5 text-sm hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-nx-blue"
      >
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        Retry
      </button>
    </div>
  )
}

export default ErrorNotice