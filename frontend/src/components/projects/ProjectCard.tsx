import { FolderOpen, Trash2 } from 'lucide-react'
import { projectStatusStyles } from '../../data/projectStatus'
import { formatRelativeTime } from '../../utils/time'
import type { Project } from '../../types/projects'

interface ProjectCardProps {
  project: Project
  onDelete: (project: Project) => void
}

function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const style = projectStatusStyles[project.status]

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
          <p className="text-xs text-slate-400">Updated {formatRelativeTime(project.updatedAt)}</p>
        </div>
        <span className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-medium ${style.chip}`}>
          {style.label}
        </span>
      </div>

      <p className="mt-3 line-clamp-3 text-sm text-slate-300">
        {project.description || 'No description yet.'}
      </p>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={() => onDelete(project)}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-slate-400 hover:bg-red-500/10 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-nx-blue"
          aria-label={`Delete project ${project.name}`}
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Delete
        </button>
      </div>
    </li>
  )
}

export default ProjectCard