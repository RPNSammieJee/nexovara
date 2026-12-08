import { accents } from '../../data/accents'
import { updateAppearance, useSettings } from '../../store/settingsStore'

function AppearanceSection() {
  const { appearance } = useSettings()

  return (
    <section
      className="rounded-2xl border border-white/10 bg-nx-panel/60 p-5"
      aria-labelledby="appearance-heading"
    >
      <h2 id="appearance-heading" className="text-base font-semibold">
        Appearance
      </h2>
      <p className="mt-1 text-sm text-slate-400">Changes apply immediately.</p>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium">Theme</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          <span className="rounded-full border border-nx-violet bg-nx-violet/20 px-3 py-1.5 text-sm">
            Dark
          </span>
          <span
            className="cursor-not-allowed rounded-full border border-white/10 px-3 py-1.5 text-sm text-slate-500"
            title="A light theme is planned for later"
          >
            Light (coming later)
          </span>
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium">Accent color</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {accents.map((accent) => {
            const selected = appearance.accent === accent.id
            return (
              <label
                key={accent.id}
                className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm transition focus-within:outline-2 focus-within:outline-nx-blue ${
                  selected ? 'border-white/60 bg-white/10' : 'border-white/10 hover:bg-white/5'
                }`}
              >
                <input
                  type="radio"
                  name="accent"
                  value={accent.id}
                  checked={selected}
                  onChange={() => updateAppearance({ accent: accent.id })}
                  className="sr-only"
                />
                <span
                  className="h-4 w-4 rounded-full"
                  style={{ backgroundColor: accent.color }}
                  aria-hidden="true"
                />
                {accent.label}
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div>
          <p id="reduce-motion-label" className="text-sm font-medium">
            Reduce motion
          </p>
          <p className="text-sm text-slate-400">
            Turns off animations and transitions, including loading pulses.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={appearance.reduceMotion}
          aria-labelledby="reduce-motion-label"
          onClick={() => updateAppearance({ reduceMotion: !appearance.reduceMotion })}
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-nx-blue ${
            appearance.reduceMotion ? 'bg-nx-violet' : 'bg-white/15'
          }`}
        >
          <span
            className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
              appearance.reduceMotion ? 'translate-x-5' : ''
            }`}
          />
        </button>
      </div>
    </section>
  )
}

export default AppearanceSection