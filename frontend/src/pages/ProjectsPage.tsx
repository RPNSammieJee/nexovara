import { useCallback, useMemo, useState } from 'react'
import { Plus, Search, X } from 'lucide-react'
import ErrorNotice from '../components/common/ErrorNotice'
import ProjectCard from '../components/projects/ProjectCard'
import { useAsyncData } from '../hooks/useAsyncData'
import { getProjects } from '../services/projectService'
import type { ProjectStatus } from '../types/overview'

type StatusFilter = 'all' | ProjectStatus
type SortKey = 'recent' | 'name' | 'progress'

const filterOptions: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'planning', label: 'Planning' },
]

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'recent', label: 'Recently updated' },
  { value: 'name', label: 'Name (A-Z)' },
  { value: 'progress', label: 'Progress (high to low)' },
]

function ProjectsPage() {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [sortKey, setSortKey] = useState<SortKey>('recent')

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
    return [...filtered].sort((a, b) => {
      if (sortKey === 'name') return a.name.localeCompare(b.name)
      if (sortKey === 'progress') return b.progress - a.progress
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    })
  }, [data, query, statusFilter, sortKey])

  const clearFilters = () => {
    setQuery('')
    setStatusFilter('all')
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Projects</h1>
          <p className="mt-1 max-w-xl text-sm text-slate-400">
            Organize research into projects. Everything shown here is demo data.
          </p>
        </div>
        <button
          type="button"
          disabled
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm font-medium opacity-50"
          title="Creating projects arrives with the backend"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New project
        </button>
      </header>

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
        <div
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          role="status"
          aria-label="Loading projects"
        >
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-48 animate-pulse rounded-2xl bg-white/5" />
          ))}
        </div>
      ) : data.length === 0 ? (
        <p className="rounded-2xl border border-white/10 bg-nx-panel/40 py-12 text-center text-sm text-slate-400">
          No projects yet. Projects you create will appear here.
        </p>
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
              <ProjectCard key={project.id} project={project} />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default ProjectsPage