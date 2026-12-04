interface LogoProps {
  className?: string
}

function Logo({ className = 'h-9 w-9' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label="NEXOVARA logo"
    >
      <defs>
        <linearGradient id="nx-logo-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7c5cff" />
          <stop offset="100%" stopColor="#28a5ff" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="url(#nx-logo-gradient)" />
      <path
        d="M11 29V11l18 18V11"
        fill="none"
        stroke="#fff"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default Logo