import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { MessageSquarePlus, Search } from 'lucide-react'
import ErrorNotice from '../components/common/ErrorNotice'
import ChatInput from '../components/research/ChatInput'
import ChatMessageView from '../components/research/ChatMessageView'
import SourcesPanel from '../components/research/SourcesPanel'
import { suggestedPrompts } from '../data/assistantPrompts'
import { askQuestion } from '../services/researchService'
import type { ChatMessage } from '../types/research'

let idCounter = 0
const makeId = () => `m${Date.now()}-${idCounter++}`

function ResearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [activeMessageId, setActiveMessageId] = useState<string | null>(null)
  const [highlightedId, setHighlightedId] = useState<string | null>(null)

  const lastQuestion = useRef('')
  const handledQuery = useRef<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  const run = useCallback(async (question: string) => {
    setPending(true)
    setError(null)
    try {
      const reply = await askQuestion(question)
      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          role: 'assistant',
          content: reply.answer,
          sources: reply.sources,
          createdAt: new Date().toISOString(),
        },
      ])
      setActiveMessageId(null)
      setHighlightedId(null)
    } catch {
      setError('We could not get an answer. Please try again.')
    } finally {
      setPending(false)
    }
  }, [])

  const send = useCallback(
    (text: string) => {
      const question = text.trim()
      if (!question) return
      lastQuestion.current = question
      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          role: 'user',
          content: question,
          sources: [],
          createdAt: new Date().toISOString(),
        },
      ])
      void run(question)
    },
    [run],
  )

  // Pick up a question handed over from the dashboard (/research?q=...).
  // The ref guard stops React StrictMode's double effect from sending it twice.
  useEffect(() => {
    const q = searchParams.get('q')
    if (q && handledQuery.current !== q) {
      handledQuery.current = q
      setSearchParams({}, { replace: true })
      send(q)
    }
  }, [searchParams, setSearchParams, send])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, pending, error])

  const newChat = () => {
    setMessages([])
    setError(null)
    setActiveMessageId(null)
    setHighlightedId(null)
  }

  const onCite = (messageId: string, sourceId: string) => {
    setActiveMessageId(messageId)
    setHighlightedId(sourceId)
  }

  const assistantMessages = messages.filter((m) => m.role === 'assistant')
  const shownMessage =
    assistantMessages.find((m) => m.id === activeMessageId) ??
    assistantMessages[assistantMessages.length - 1]

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section
        className="flex h-[calc(100dvh-9rem)] min-h-[480px] flex-col rounded-2xl border border-white/10 bg-nx-panel/60"
        aria-labelledby="research-heading"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <h1 id="research-heading" className="text-base font-semibold">
              Research Workspace
            </h1>
            <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-slate-400">
              Demo mode
            </span>
          </div>
          <button
            type="button"
            onClick={newChat}
            disabled={pending || messages.length === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-1.5 text-sm hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-nx-blue"
          >
            <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
            New chat
          </button>
        </div>

        <div
          className="flex-1 space-y-4 overflow-y-auto p-5"
          role="log"
          aria-live="polite"
          aria-label="Conversation"
        >
          {messages.length === 0 && !pending ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-nx-violet to-nx-blue">
                <Search className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-semibold">What would you like to research?</h2>
              <p className="mt-1 max-w-sm text-sm text-slate-400">
                Ask a question or pick a suggestion. Answers in this demo are placeholders.
              </p>
              <ul className="mt-5 flex flex-wrap justify-center gap-2">
                {suggestedPrompts.map((prompt) => (
                  <li key={prompt}>
                    <button
                      type="button"
                      onClick={() => send(prompt)}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200 transition hover:border-nx-violet/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-nx-blue"
                    >
                      {prompt}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            messages.map((message) => (
              <ChatMessageView key={message.id} message={message} onCite={onCite} />
            ))
          )}

          {pending && (
            <div className="flex justify-start" role="status" aria-label="NEXOVARA is thinking">
              <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-white/10 bg-nx-bg-alt px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-2 w-2 animate-pulse rounded-full bg-nx-blue"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
            </div>
          )}

          {error && (
            <ErrorNotice message={error} onRetry={() => void run(lastQuestion.current)} />
          )}

          <div ref={bottomRef} />
        </div>

        <ChatInput onSend={send} disabled={pending} />
      </section>

      <SourcesPanel sources={shownMessage?.sources ?? []} highlightedId={highlightedId} />
    </div>
  )
}

export default ResearchPage