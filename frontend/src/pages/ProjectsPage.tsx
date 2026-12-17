import { useCallback, useMemo, useState } from 'react'
import { Plus, Search, X } from 'lucide-react'
import ErrorNotice from '../components/common/ErrorNotice'
import NewProjectForm from '../components/projects/NewProjectForm'
import ProjectCard from '../components/projects/ProjectCard'
import { useAsyncData } from '../hooks/useAsyncData'
import { ApiError } from '../services/apiClient'
import { deleteProject, getProjects } from '../services/projectService'
import type { ProjectStatus } from '../types/overview'
import type { Project } from '../types/projects'

type StatusFilter = 'all' | ProjectStatus
type SortKey = 'recent' | 'name'

const filterOptions: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'planning', label: 'Planning' },
]

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'recent', label: 'Recently updated' },
  { value: 'name', label: 'Name (A-Z)' },
]

function ProjectsPage() {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [sortKey, setSortKey] = useState<SortKey>('recent')
  const [showForm, setShowForm] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)

  const fetchProjects = useCallback(() => getProjects(), [])
  const { data, error, retry } = useAsyncData(fetchProjects)

  const visible = useMemo(() => {
    if (!data) return []
    const needle = query.trim().toLowerCase()
    const filtered = data.filter((project) => {
      if (statusFilter !== 'all' && project.status !== statusFilter) return false
      if (!needle) return true
      return (
        project.name.toLowerCase().includes(needle) ||
        project.description.toLowerCase().includes(needle)
      )
    })
    return [...filtered].sort((a, b) =>
      sortKey === 'name'
        ? a.name.localeCompare(b.name)
        : new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    )
  }, [data, query, statusFilter, sortKey])

  const clearFilters = () => {
    setQuery('')
    setStatusFilter('all')
  }

  const handleCreated = () => {
    setShowForm(false)
    retry()
  }

  const handleDelete = async (project: Project) => {
    if (!window.confirm(`Delete "${project.name}"? This cannot be undone.`)) return
    setActionError(null)
    try {
      await deleteProject(project.id)
      retry()
    } catch (e) {
      setActionError(e instanceof ApiError ? e.message : 'Could not delete the project.')
    }
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Projects</h1>
          <p className="mt-1 max-w-xl text-sm text-slate-400">
            Organize research into projects. These are saved to your account.
          </p>
        </div>
        {!showForm && (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-nx-violet to-nx-blue px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-nx-blue"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            New project
          </button>
        )}
      </header>

      {showForm && <NewProjectForm onCreated={handleCreated} onCancel={() => setShowForm(false)} />}

      {actionError && (
        <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
          {actionError}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-0 flex-1 sm:max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            maxLength={200}
            className="w-full rounded-xl border border-white/10 bg-nx-panel/60 py-2 pl-9 pr-9 text-sm text-nx-text placeholder:text-slate-500 focus:border-nx-violet focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-white focus-visible:outline-2 focus-visible:outline-nx-blue"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setStatusFilter(option.value)}
              aria-pressed={statusFilter === option.value}
              className={`rounded-full border px-3 py-1.5 text-sm transition focus-visible:outline-2 focus-visible:outline-nx-blue ${
                statusFilter === option.value
                  ? 'border-nx-violet bg-nx-violet/20 text-white'
                  : 'border-white/10 text-slate-300 hover:bg-white/5'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <label className="ml-auto text-sm">
          <span className="sr-only">Sort projects</span>
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as SortKey)}
            className="rounded-lg border border-white/10 bg-nx-bg-alt px-3 py-1.5 text-sm text-nx-text focus:border-nx-violet focus:outline-none"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error ? (
        <ErrorNotice message={error} onRetry={retry} />
      ) : !data ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Loading projects">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="h-40 animate-pulse rounded-2xl bg-white/5" />
          ))}
        </div>
      ) : data.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-nx-panel/40 py-12 text-center">
          <p className="text-sm text-slate-300">You have no projects yet.</p>
          {!showForm && (
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="mt-3 rounded-lg border border-white/15 px-3 py-1.5 text-sm hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-nx-blue"
            >
              Create your first project
            </button>
          )}
        </div>
      ) : visible.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-nx-panel/40 py-12 text-center">
          <p className="text-sm text-slate-300">No projects match your search.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-3 rounded-lg border border-white/15 px-3 py-1.5 text-sm hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-nx-blue"
          >
            Clear search and filters
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-400" aria-live="polite">
            Showing {visible.length} of {data.length} projects
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} onDelete={handleDelete} />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default ProjectsPage