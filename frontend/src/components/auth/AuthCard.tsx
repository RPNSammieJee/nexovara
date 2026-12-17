import type { ReactNode } from 'react'
import Logo from '../common/Logo'

interface AuthCardProps {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}

function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-nx-bg p-4 text-nx-text">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-nx-panel/80 p-8 shadow-2xl">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="text-lg font-semibold tracking-wide">NEXOVARA</span>
        </div>
        <h1 className="mt-6 text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
        <div className="mt-6">{children}</div>
        <div className="mt-6 text-center text-sm text-slate-400">{footer}</div>
      </div>
    </main>
  )
}

export default AuthCard