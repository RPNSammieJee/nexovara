import { FileText, FolderOpen, Search } from 'lucide-react'
import { formatRelativeTime } from '../../utils/time'
import type { ProjectStatus } from '../../types/overview'
import type { Project } from '../../types/projects'

export const statusStyles: Record<ProjectStatus, { label: string; chip: string; bar: string }> = {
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

function ProjectCard({ project }: { project: Project }) {
  const style = statusStyles[project.status]

  return (
    <li className="flex flex-col rounded-2xl border border-white/10 bg-nx-panel/60 p-5">
      <div className="flex items-start gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-nx-violet/60 to-nx-blue/60"
          aria-hidden="true"
        >
          <FolderOpen className="h-5 w-5 text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold">{project.name}</h3>
          <p className="text-xs text-slate-400">
            Updated {formatRelativeTime(project.updatedAt)}
          </p>
        </div>
        <span className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-medium ${style.chip}`}>
          {style.label}
        </span>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-slate-300">{project.description}</p>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Progress</span>
          <span>{project.progress}%</span>
        </div>
        <div
          className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10"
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

      <div className="mt-4 flex items-center gap-4 text-xs text-slate-400">
        <span className="flex items-center gap-1.5">
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          {project.documentCount} documents
        </span>
        <span className="flex items-center gap-1.5">
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          {project.queryCount} queries
        </span>
      </div>
    </li>
  )
}

export default ProjectCard