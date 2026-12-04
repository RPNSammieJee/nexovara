import {
  Activity,
  Bot,
  FolderOpen,
  LayoutDashboard,
  Library,
  Search,
  Settings,
} from 'lucide-react'
import type { NavItem } from '../types/navigation'

export const navItems: NavItem[] = [
  {
    label: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
    description: 'Overview of your research activity.',
  },
  {
    label: 'Research Workspace',
    path: '/research',
    icon: Search,
    description: 'Ask questions and review evidence-backed answers.',
  },
  {
    label: 'Knowledge Library',
    path: '/library',
    icon: Library,
    description: 'Browse and search your documents.',
  },
  {
    label: 'Projects',
    path: '/projects',
    icon: FolderOpen,
    description: 'Organize research into projects.',
  },
  {
    label: 'AI Agents',
    path: '/agents',
    icon: Bot,
    description: 'Automated research workflows.',
  },
  {
    label: 'Analytics',
    path: '/analytics',
    icon: Activity,
    description: 'Usage and research insights (coming later).',
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
    description: 'Profile and appearance preferences.',
  },
]