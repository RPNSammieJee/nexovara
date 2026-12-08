import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send, Sparkles } from 'lucide-react'
import { suggestedPrompts } from '../../data/assistantPrompts'
import { useProfile } from '../../store/settingsStore'

function AssistantPanel() {
  const navigate = useNavigate()
  const profile = useProfile()
  const [question, setQuestion] = useState('')

  const ask = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    navigate(`/research?q=${encodeURIComponent(trimmed)}`)
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    ask(question)
  }

  const firstName = profile.name.split(' ')[0]

  return (
    <section
      className="flex h-full flex-col rounded-2xl border border-white/10 bg-nx-panel/60 p-5"
      aria-labelledby="assistant-heading"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="assistant-heading" className="flex items-center gap-2 text-base font-semibold">
          <Sparkles className="h-5 w-5 text-nx-blue" aria-hidden="true" />
          NEXOVARA AI Assistant
        </h2>
        <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-slate-400">
          Demo mode
        </span>
      </div>

      <div className="mt-5">
        <p className="text-lg font-semibold">Hello {firstName}!</p>
        <p className="text-slate-300">What would you like to explore today?</p>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2">
        {suggestedPrompts.map((prompt) => (
          <li key={prompt}>
            <button
              type="button"
              onClick={() => ask(prompt)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200 transition hover:border-nx-violet/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-nx-blue"
            >
              {prompt}
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={onSubmit} className="mt-auto flex items-center gap-2 pt-6">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Ask NEXOVARA a question</span>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask anything..."
            maxLength={500}
            className="w-full rounded-xl border border-white/10 bg-nx-bg-alt px-4 py-2.5 text-sm text-nx-text placeholder:text-slate-500 focus:border-nx-violet focus:outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={!question.trim()}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-nx-violet to-nx-blue text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-nx-blue"
          aria-label="Send question to Research Workspace"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </section>
  )
}

export default AssistantPanel