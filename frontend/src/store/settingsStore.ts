import { useSyncExternalStore } from 'react'
import { accents } from '../data/accents'
import { demoUser } from '../data/user'
import type { AccentId, Appearance, Profile, Settings } from '../types/settings'

// Settings live in this browser's localStorage only. No account, no server.
const STORAGE_KEY = 'nexovara.settings.v1'
const MAX_TEXT = 60

export const defaultSettings: Settings = {
  profile: { name: demoUser.name, role: demoUser.role },
  appearance: { accent: 'violet', reduceMotion: false },
}

function isAccentId(value: unknown): value is AccentId {
  return accents.some((a) => a.id === value)
}

// Never trust stored data: validate every field and fall back to defaults.
function sanitize(raw: unknown): Settings {
  const fallback = defaultSettings
  if (typeof raw !== 'object' || raw === null) return fallback
  const input = raw as { profile?: Partial<Profile>; appearance?: Partial<Appearance> }

  const name = typeof input.profile?.name === 'string' ? input.profile.name.trim().slice(0, MAX_TEXT) : ''
  const role = typeof input.profile?.role === 'string' ? input.profile.role.trim().slice(0, MAX_TEXT) : ''
  const accent = input.appearance?.accent
  const reduceMotion = input.appearance?.reduceMotion

  return {
    profile: {
      name: name || fallback.profile.name,
      role: role || fallback.profile.role,
    },
    appearance: {
      accent: isAccentId(accent) ? accent : fallback.appearance.accent,
      reduceMotion: typeof reduceMotion === 'boolean' ? reduceMotion : fallback.appearance.reduceMotion,
    },
  }
}

function load(): Settings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? sanitize(JSON.parse(raw)) : defaultSettings
  } catch {
    return defaultSettings
  }
}

function applyAppearance(appearance: Appearance) {
  const root = document.documentElement
  const accent = accents.find((a) => a.id === appearance.accent) ?? accents[0]
  root.style.setProperty('--color-nx-violet', accent.color)
  root.dataset.reduceMotion = String(appearance.reduceMotion)
}

let current: Settings = load()
applyAppearance(current.appearance)

const listeners = new Set<() => void>()

function commit(next: Settings) {
  current = next
  applyAppearance(next.appearance)
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage can be blocked (private mode, full disk). The change then lasts this session only.
  }
  listeners.forEach((listener) => listener())
}

export function updateProfile(profile: Profile) {
  commit(sanitize({ ...current, profile }))
}

export function updateAppearance(patch: Partial<Appearance>) {
  commit(sanitize({ ...current, appearance: { ...current.appearance, ...patch } }))
}

export function resetSettings() {
  commit(defaultSettings)
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const getSnapshot = () => current

export function useSettings(): Settings {
  return useSyncExternalStore(subscribe, getSnapshot)
}

export function useProfile(): Profile {
  return useSettings().profile
}

export function getInitials(name: string): string {
  const letters = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
  return letters || '?'
}