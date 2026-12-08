import { useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { Send } from 'lucide-react'

interface ChatInputProps {
  onSend: (text: string) => void
  disabled: boolean
}

function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('')

  const submit = () => {
    const text = value.trim()
    if (!text || disabled) return
    onSend(text)
    setValue('')
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      submit()
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex items-end gap-2 border-t border-white/10 p-4">
      <label className="min-w-0 flex-1">
        <span className="sr-only">Ask a research question</span>
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          rows={2}
          maxLength={2000}
          placeholder="Ask a research question... (Enter to send, Shift+Enter for a new line)"
          className="max-h-32 w-full resize-none rounded-xl border border-white/10 bg-nx-bg-alt px-4 py-2.5 text-sm text-nx-text placeholder:text-slate-500 focus:border-nx-violet focus:outline-none"
        />
      </label>
      <button
        type="submit"
        disabled={disabled || !value.trim()}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-nx-violet to-nx-blue text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-nx-blue"
        aria-label="Send question"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  )
}

export default ChatInput