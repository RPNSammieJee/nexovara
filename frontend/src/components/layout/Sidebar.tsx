import { NavLink } from 'react-router-dom'
import { X } from 'lucide-react'
import Logo from '../common/Logo'
import { navItems } from '../../data/navigation'
import { getInitials, useProfile } from '../../store/settingsStore'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

function Sidebar({ isOpen, onClose }: SidebarProps) {
  const profile = useProfile()

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/10 bg-nx-bg-alt transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <p className="text-base font-semibold tracking-wide text-nx-text">
                NEXOVARA
              </p>
              <p className="text-[11px] text-slate-400">
                Research. Discover. Innovate.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-nx-blue lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Main navigation" className="flex-1 space-y-1 px-3 py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-nx-blue ${
                  isActive
                    ? 'bg-gradient-to-r from-nx-violet to-indigo-600 text-white shadow-lg shadow-nx-violet/20'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <item.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-full bg-nx-panel text-sm font-semibold text-nx-text"
              aria-hidden="true"
            >
              {getInitials(profile.name)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-nx-text">{profile.name}</p>
              <p className="truncate text-xs text-slate-400">{profile.role}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar