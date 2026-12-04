import { Link } from 'react-router-dom'
import { ArrowRight, FolderOpen } from 'lucide-react'
import ErrorNotice from '../common/ErrorNotice'
import { formatRelativeTime } from '../../utils/time'
import type { ProjectStatus, ProjectSummary } from '../../types/overview'

interface RecentProjectsProps {
  projects: ProjectSummary[] | null
  error: string | null
  onRetry: () => void
}

const statusStyles: Record<ProjectStatus, { label: string; chip: string; bar: string }> = {
  active: {
    label: 'Active',
    chip: 'bg-emerald-500/15 text-emerald-300',
    bar: 'bg-nx-violet',
  },
  'in-progress': {
    label: 'In Progress',
    chip: 'bg-nx-blue/15 text-nx-blue',
    bar: 'bg-nx-blue',
  },
  planning: {
    label: 'Planning',
    chip: 'bg-slate-500/20 text-slate-300',
    bar: 'bg-slate-500',
  },
}

function ProjectRow({ project }: { project: ProjectSummary }) {
  const style = statusStyles[project.status]
  return (
    <li className="flex items-center gap-4 py-3">
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-nx-violet/60 to-nx-blue/60"
        aria-hidden="true"
      >
        <FolderOpen className="h-5 w-5 text-white" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{project.name}</p>
        <p className="text-xs text-slate-400">
          Updated {formatRelativeTime(project.updatedAt)}
        </p>
      </div>
      <div className="w-32 shrink-0 sm:w-40">
        <div className="flex items-center justify-between gap-2">
          <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${style.chip}`}>
            {style.label}
          </span>
          <span className="text-xs text-slate-400">{project.progress}%</span>
        </div>
        <div
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-label={`${project.name} progress`}
          aria-valuenow={project.progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full rounded-full ${style.bar}`}
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>
    </li>
  )
}

function RecentProjects({ projects, error, onRetry }: RecentProjectsProps) {
  return (
    <section
      className="rounded-2xl border border-white/10 bg-nx-panel/60 p-5"
      aria-labelledby="recent-projects-heading"
    >
      <div className="flex items-center justify-between">
        <h2 id="recent-projects-heading" className="text-base font-semibold">
          Recent Projects
        </h2>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1 text-sm text-nx-violet hover:underline focus-visible:outline-2 focus-visible:outline-nx-blue"
        >
          View all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {error ? (
        <ErrorNotice message={error} onRetry={onRetry} />
      ) : !projects ? (
        <div className="mt-3 space-y-3" role="status" aria-label="Loading projects">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-14 animate-pulse rounded-xl bg-white/5" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-400">
          No projects yet. Start a new research to create one.
        </p>
      ) : (
        <ul className="mt-2 divide-y divide-white/5">
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </ul>
      )}
    </section>
  )
}

export default RecentProjects