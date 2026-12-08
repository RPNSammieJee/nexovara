import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import AppearanceSection from '../components/settings/AppearanceSection'
import ProfileSection from '../components/settings/ProfileSection'
import { resetSettings } from '../store/settingsStore'

function SettingsPage() {
  // Changing the key remounts ProfileSection so its form fields pick up the defaults.
  const [resetCount, setResetCount] = useState(0)

  const reset = () => {
    resetSettings()
    setResetCount((n) => n + 1)
  }

  return (
    <div className="max-w-3xl space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Settings</h1>
          <p className="mt-1 max-w-xl text-sm text-slate-400">
            Saved in this browser only. There are no accounts yet, so these settings do not
            follow you to other devices.
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm font-medium hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-nx-blue"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset to defaults
        </button>
      </header>

      <ProfileSection key={resetCount} />
      <AppearanceSection />

      <p className="rounded-2xl border border-dashed border-white/15 bg-nx-panel/30 p-5 text-sm text-slate-400">
        Model and provider settings arrive with the backend. Nothing here connects to an AI
        service or stores an API key.
      </p>
    </div>
  )
}

export default SettingsPage