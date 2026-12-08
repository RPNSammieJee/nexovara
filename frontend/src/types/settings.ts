export type AccentId = 'violet' | 'fuchsia' | 'emerald'

export interface Profile {
  name: string
  role: string
}

export interface Appearance {
  accent: AccentId
  reduceMotion: boolean
}

export interface Settings {
  profile: Profile
  appearance: Appearance
}