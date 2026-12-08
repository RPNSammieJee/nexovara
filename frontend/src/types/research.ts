export interface Source {
  id: string
  title: string
  /** Where in the document the passage sits, e.g. "Page 4" */
  location: string
  excerpt: string
}

export type MessageRole = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  /** Sources cited by an assistant message. Always empty for user messages. */
  sources: Source[]
  /** ISO 8601 timestamp */
  createdAt: string
}

export interface AssistantReply {
  answer: string
  sources: Source[]
}