import { useState } from 'react'
import type { FormEvent } from 'react'
import { ApiError } from '../../services/apiClient'
import { createProject } from '../../services/projectService'
import type { ProjectStatus } from '../../types/overview'

interface NewProjectFormProps {
  onCreated: () => void
  onCancel: () => void
}

const statusOptions: { value: ProjectStatus; label: string }[] = [
  { value: 'planning', label: 'Planning' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'active', label: 'Active' },
]

const inputClass =
  'mt-1.5 w-full rounded-xl border border-white/10 bg-nx-bg-alt px-4 py-2.5 text-sm text-nx-text placeholder:text-slate-500 focus:border-nx-violet focus:outline-none'

function NewProjectForm({ onCreated, onCancel }: NewProjectFormProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState<ProjectStatus>('planning')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    setError(null)
    setSubmitting(true)
    try {
      await createProject({ name: trimmed, description: description.trim(), status })
      onCreated()
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Could not create the project.')
      setSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-nx-panel/60 p-5"
      aria-label="New project"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={120}
            className={inputClass}
          />
        </label>
        <label className="block text-sm">
          Status
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ProjectStatus)}
            className={inputClass}
          >
            {statusOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-sm">
        Description (optional)
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={2000}
          rows={3}
          className={`${inputClass} resize-none`}
        />
      </label>
      {error && (
        <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
          {error}
        </p>
      )}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={submitting || !name.trim()}
          className="rounded-xl bg-gradient-to-r from-nx-violet to-nx-blue px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-nx-blue"
        >
          {submitting ? 'Creating...' : 'Create project'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-white/15 px-4 py-2 text-sm hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-nx-blue"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default NewProjectForm