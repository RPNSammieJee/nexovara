import { Link } from 'react-router-dom'
import { BookOpen, Play } from 'lucide-react'

interface HeroBannerProps {
  userName: string
}

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 400 260"
      className="h-full w-full"
      role="img"
      aria-label="Abstract illustration of connected research nodes"
    >
      <defs>
        <radialGradient id="nx-hero-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7c5cff" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#28a5ff" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#28a5ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="130" r="120" fill="url(#nx-hero-glow)" />
      <ellipse cx="200" cy="130" rx="150" ry="50" fill="none" stroke="#28a5ff" strokeOpacity="0.5" />
      <ellipse cx="200" cy="130" rx="110" ry="85" fill="none" stroke="#7c5cff" strokeOpacity="0.5" />
      <g stroke="#a5b4fc" strokeOpacity="0.6" strokeWidth="1.5">
        <line x1="200" y1="130" x2="110" y2="70" />
        <line x1="200" y1="130" x2="300" y2="60" />
        <line x1="200" y1="130" x2="320" y2="170" />
        <line x1="200" y1="130" x2="120" y2="190" />
        <line x1="110" y1="70" x2="300" y2="60" />
      </g>
      <g fill="#f8fafc">
        <circle cx="110" cy="70" r="5" />
        <circle cx="300" cy="60" r="5" />
        <circle cx="320" cy="170" r="5" />
        <circle cx="120" cy="190" r="5" />
      </g>
      <circle cx="200" cy="130" r="14" fill="#7c5cff" />
      <circle cx="200" cy="130" r="6" fill="#fff" />
    </svg>
  )
}

function HeroBanner({ userName }: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-nx-panel via-nx-bg-alt to-nx-bg p-6 sm:p-8 lg:p-10">
      <div className="relative z-10 max-w-xl">
        <span className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm">
          Welcome back, {userName}! <span aria-hidden="true">👋</span>
        </span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Explore. Research.{' '}
          <span className="bg-gradient-to-r from-nx-violet to-nx-blue bg-clip-text text-transparent">
            Innovate.
          </span>
        </h1>
        <p className="mt-4 max-w-md text-base text-slate-300">
          Your AI-powered research workspace for deeper insights and smarter
          decisions.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/research"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-nx-violet to-nx-blue px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-nx-violet/30 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-nx-blue"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            Start a New Research
          </Link>
          <Link
            to="/library"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-nx-blue"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Browse Knowledge
          </Link>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 md:block"
        aria-hidden="false"
      >
        <HeroIllustration />
      </div>
    </section>
  )
}

export default HeroBanner