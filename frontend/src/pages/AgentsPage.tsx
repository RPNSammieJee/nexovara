import { useCallback } from 'react'
import ErrorNotice from '../components/common/ErrorNotice'
import AgentCard from '../components/agents/AgentCard'
import { useAsyncData } from '../hooks/useAsyncData'
import { getAgents } from '../services/agentService'

function AgentsPage() {
  const fetchAgents = useCallback(() => getAgents(), [])
  const { data, error, retry } = useAsyncData(fetchAgents)

  return (
    <div className="space-y-6">
      <header>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">AI Agents</h1>
          <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-slate-400">
            Simulated runs
          </span>
        </div>
        <p className="mt-1 max-w-2xl text-sm text-slate-400">
          Research workflows that plan, search, review evidence and write reports. In this
          demo, runs only step through a timer. No model, tool or document is used. Real
          orchestration comes after document retrieval works.
        </p>
      </header>

      {error ? (
        <ErrorNotice message={error} onRetry={retry} />
      ) : !data ? (
        <div
          className="grid gap-4 md:grid-cols-2"
          role="status"
          aria-label="Loading agents"
        >
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="h-64 animate-pulse rounded-2xl bg-white/5" />
          ))}
        </div>
      ) : data.length === 0 ? (
        <p className="rounded-2xl border border-white/10 bg-nx-panel/40 py-12 text-center text-sm text-slate-400">
          No workflows yet. Agent workflows will appear here.
        </p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {data.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </ul>
      )}
    </div>
  )
}

export default AgentsPage