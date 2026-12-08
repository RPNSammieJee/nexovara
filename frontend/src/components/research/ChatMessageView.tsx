import type { ChatMessage } from '../../types/research'

interface ChatMessageViewProps {
  message: ChatMessage
  onCite: (messageId: string, sourceId: string) => void
}

function AnswerText({ message, onCite }: ChatMessageViewProps) {
  return (
    <div className="space-y-3">
      {message.content.split('\n\n').map((paragraph, i) => (
        <p key={i} className="text-sm leading-relaxed text-slate-200">
          {paragraph.split(/(\[\d+\])/).map((part, j) => {
            const match = /^\[(\d+)\]$/.exec(part)
            const source = match ? message.sources[Number(match[1]) - 1] : undefined
            if (match && source) {
              return (
                <button
                  key={j}
                  type="button"
                  onClick={() => onCite(message.id, source.id)}
                  className="mx-0.5 rounded bg-nx-violet/20 px-1.5 text-xs font-semibold text-nx-violet hover:bg-nx-violet/30 focus-visible:outline-2 focus-visible:outline-nx-blue"
                  aria-label={`Show source ${match[1]}`}
                >
                  {match[1]}
                </button>
              )
            }
            return <span key={j}>{part}</span>
          })}
        </p>
      ))}
    </div>
  )
}

function ChatMessageView({ message, onCite }: ChatMessageViewProps) {
  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-gradient-to-r from-nx-violet to-indigo-600 px-4 py-2.5 text-sm text-white">
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-start">
      <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-white/10 bg-nx-bg-alt px-4 py-3">
        <AnswerText message={message} onCite={onCite} />
      </div>
    </div>
  )
}

export default ChatMessageView