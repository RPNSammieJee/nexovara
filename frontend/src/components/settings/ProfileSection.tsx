import { useState } from 'react'
import type { FormEvent } from 'react'
import { getInitials, updateProfile, useSettings } from '../../store/settingsStore'

function ProfileSection() {
  const { profile } = useSettings()
  const [name, setName] = useState(profile.name)
  const [role, setRole] = useState(profile.role)
  const [saved, setSaved] = useState(false)

  const trimmedName = name.trim()
  const trimmedRole = role.trim()
  const valid = trimmedName.length > 0 && trimmedRole.length > 0
  const dirty = trimmedName !== profile.name || trimmedRole !== profile.role

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!valid || !dirty) return
    updateProfile({ name: trimmedName, role: trimmedRole })
    setSaved(true)
  }

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-white/10 bg-nx-bg-alt px-4 py-2.5 text-sm text-nx-text placeholder:text-slate-500 focus:border-nx-violet focus:outline-none'

  return (
    <section
      className="rounded-2xl border border-white/10 bg-nx-panel/60 p-5"
      aria-labelledby="profile-heading"
    >
      <h2 id="profile-heading" className="text-base font-semibold">
        Profile
      </h2>
      <p className="mt-1 text-sm text-slate-400">
        Shown in the sidebar and in your dashboard greeting.
      </p>

      <div className="mt-5 flex items-center gap-3">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-full bg-nx-bg-alt text-base font-semibold"
          aria-hidden="true"
        >
          {getInitials(trimmedName)}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{trimmedName || 'Your name'}</p>
          <p className="truncate text-xs text-slate-400">{trimmedRole || 'Your role'}</p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          Display name
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setSaved(false)
            }}
            maxLength={60}
            className={inputClass}
            aria-invalid={trimmedName.length === 0}
          />
          {trimmedName.length === 0 && (
            <span className="mt-1 block text-xs text-red-300">Name is required.</span>
          )}
        </label>

        <label className="block text-sm">
          Role
          <input
            type="text"
            value={role}
            onChange={(e) => {
              setRole(e.target.value)
              setSaved(false)
            }}
            maxLength={60}
            className={inputClass}
            aria-invalid={trimmedRole.length === 0}
          />
          {trimmedRole.length === 0 && (
            <span className="mt-1 block text-xs text-red-300">Role is required.</span>
          )}
        </label>

        <div className="flex items-center gap-3 sm:col-span-2">
          <button
            type="submit"
            disabled={!valid || !dirty}
            className="rounded-xl bg-gradient-to-r from-nx-violet to-nx-blue px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-nx-blue"
          >
            Save profile
          </button>
          <span role="status" className="text-sm text-emerald-300">
            {saved ? 'Profile saved.' : ''}
          </span>
        </div>
      </form>
    </section>
  )
}

export default ProfileSection