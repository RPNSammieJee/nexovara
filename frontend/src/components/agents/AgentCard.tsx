import { Circle, CircleCheck, CircleX, LoaderCircle, Play, Square } from 'lucide-react'
import { useSimulatedRun } from '../../hooks/useSimulatedRun'
import { formatRelativeTime } from '../../utils/time'
import type { AgentWorkflow, RunStatus } from '../../types/agents'

const statusStyles: Record<RunStatus, { label: string; chip: string }> = {
  idle: { label: 'Idle', chip: 'bg-slate-500/20 text-slate-300' },
  running: { label: 'Running', chip: 'bg-nx-blue/15 text-nx-blue' },
  completed: { label: 'Completed', chip: 'bg-emerald-500/15 text-emerald-300' },
  failed: { label: 'Failed', chip: 'bg-red-500/15 text-red-300' },
}

type StepState = 'pending' | 'running' | 'done' | 'failed'

function stepState(index: number, status: RunStatus, activeStep: number): StepState {
  if (status === 'completed') return 'done'
  if (status === 'running') {
    if (index < activeStep) return 'done'
    return index === activeStep ? 'running' : 'pending'
  }
  if (status === 'failed') {
    if (index < activeStep) return 'done'
    return index === activeStep ? 'failed' : 'pending'
  }
  return 'pending'
}

function StepIcon({ state }: { state: StepState }) {
  switch (state) {
    case 'done':
      return <CircleCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
    case 'running':
      return (
        <LoaderCircle
          className="h-4 w-4 animate-spin text-nx-blue motion-reduce:animate-none"
          aria-hidden="true"
        />
      )
    case 'failed':
      return <CircleX className="h-4 w-4 text-red-400" aria-hidden="true" />
    default:
      return <Circle className="h-4 w-4 text-slate-600" aria-hidden="true" />
  }
}

const stepText: Record<StepState, string> = {
  pending: 'pending',
  running: 'in progress',
  done: 'done',
  failed: 'failed',
}

function AgentCard({ agent }: { agent: AgentWorkflow }) {
  const run = useSimulatedRun({
    stepCount: agent.steps.length,
    initialStatus: agent.initialStatus,
    willFail: agent.demoOutcome === 'failure',
  })
  const status = statusStyles[run.status]
  const lastRun = run.finishedAt ?? agent.lastRunAt

  const buttonLabel =
    run.status === 'running'
      ? 'Cancel'
      : run.status === 'failed'
        ? 'Retry'
        : run.status === 'completed'
          ? 'Run again'
          : 'Run demo'

  return (
    <li className="flex flex-col rounded-2xl border border-white/10 bg-nx-panel/60 p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold">{agent.name}</h3>
        <span
          className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-medium ${status.chip}`}
          role="status"
        >
          {status.label}
        </span>
      </div>

      <p className="mt-2 text-sm text-slate-300">{agent.description}</p>

      <ol className="mt-4 space-y-2" aria-label={`${agent.name} steps`}>
        {agent.steps.map((step, i) => {
          const state = stepState(i, run.status, run.activeStep)
          return (
            <li
              key={step}
              className={`flex items-center gap-2.5 text-sm ${
                state === 'pending' ? 'text-slate-500' : 'text-slate-200'
              }`}
            >
              <StepIcon state={state} />
              <span>{step}</span>
              <span className="sr-only"> ({stepText[state]})</span>
            </li>
          )
        })}
      </ol>

      {run.status === 'failed' && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-200"
        >
          Simulated failure at "{agent.steps[run.activeStep]}". This shows how real errors
          will appear. Nothing actually ran.
        </p>
      )}

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-xs text-slate-500">
          {lastRun ? `Last run ${formatRelativeTime(lastRun)}` : 'Never run'}
        </span>
        <button
          type="button"
          onClick={run.status === 'running' ? run.cancel : run.start}
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-1.5 text-sm hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-nx-blue"
        >
          {run.status === 'running' ? (
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {buttonLabel}
        </button>
      </div>
    </li>
  )
}

export default AgentCard