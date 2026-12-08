import { useCallback, useEffect, useRef, useState } from 'react'
import type { RunStatus } from '../types/agents'

interface RunState {
  status: RunStatus
  /** Index of the running step, or of the step that failed. -1 when not applicable. */
  activeStep: number
  /** ISO timestamp of the last finished run in this session. */
  finishedAt: string | null
}

interface Options {
  stepCount: number
  initialStatus: RunStatus
  willFail: boolean
  stepMs?: number
}

/** Fake execution: advances one step per timer tick. No real work happens. */
export function useSimulatedRun({ stepCount, initialStatus, willFail, stepMs = 900 }: Options) {
  const [state, setState] = useState<RunState>({
    status: initialStatus,
    activeStep: -1,
    finishedAt: null,
  })
  const timer = useRef<number | null>(null)

  const clear = useCallback(() => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current)
      timer.current = null
    }
  }, [])

  // Stop any pending timer when the component unmounts.
  useEffect(() => clear, [clear])

  const start = useCallback(() => {
    clear()
    const failStep = willFail ? stepCount - 1 : -1
    setState((prev) => ({ ...prev, status: 'running', activeStep: 0 }))

    const advance = (step: number) => {
      timer.current = window.setTimeout(() => {
        const now = new Date().toISOString()
        if (step === failStep) {
          setState({ status: 'failed', activeStep: step, finishedAt: now })
          return
        }
        if (step === stepCount - 1) {
          setState({ status: 'completed', activeStep: -1, finishedAt: now })
          return
        }
        setState((prev) => ({ ...prev, status: 'running', activeStep: step + 1 }))
        advance(step + 1)
      }, stepMs)
    }
    advance(0)
  }, [clear, willFail, stepCount, stepMs])

  const cancel = useCallback(() => {
    clear()
    setState((prev) => ({ ...prev, status: 'idle', activeStep: -1 }))
  }, [clear])

  return { ...state, start, cancel }
}