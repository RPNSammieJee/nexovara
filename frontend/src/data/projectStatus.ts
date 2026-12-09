import type { ProjectStatus } from '../types/overview'

export const projectStatusStyles: Record<
  ProjectStatus,
  { label: string; chip: string; bar: string }
> = {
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