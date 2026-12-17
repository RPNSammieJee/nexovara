import { useEffect, useRef, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Bell, LogOut, Menu, Search } from 'lucide-react'
import Sidebar from './Sidebar'
import Logo from '../common/Logo'
import { useAuth } from '../../auth/useAuth'

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const { user, logout } = useAuth()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSidebarOpen(false)
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="min-h-screen bg-nx-bg text-nx-text">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-white/10 bg-nx-bg/80 px-4 py-3 backdrop-blur sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-slate-300 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-nx-blue lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <Logo className="h-7 w-7 lg:hidden" />

          <div className="relative min-w-0 flex-1 max-w-xl">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              ref={searchRef}
              type="search"
              placeholder="Search across NEXOVARA..."
              aria-label="Search across NEXOVARA"
              className="w-full rounded-xl border border-white/10 bg-nx-panel/60 py-2 pl-9 pr-16 text-sm text-nx-text placeholder:text-slate-500 focus:border-nx-violet focus:outline-none"
            />
            <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-white/10 px-1.5 py-0.5 text-[11px] text-slate-400 sm:block">
              Ctrl K
            </kbd>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              className="relative rounded-lg p-2 text-slate-300 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-nx-blue"
              aria-label="Notifications, 3 unread (demo)"
            >
              <Bell className="h-5 w-5" aria-hidden="true" />
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                3
              </span>
            </button>
            <span className="hidden rounded-full bg-nx-violet px-3 py-1 text-xs font-semibold text-white sm:inline-block">
              Pro
            </span>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-nx-blue"
              aria-label={`Sign out ${user?.fullName ?? ''}`}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppLayout