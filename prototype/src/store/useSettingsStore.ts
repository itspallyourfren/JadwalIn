// src/store/useSettingsStore.ts - Audio & Preferences Store
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AmbiencePreset } from '../data/types'

export type SettingsState = {
  masterVolume: number
  bgmVolume: number
  sfxVolume: number
  isMuted: boolean
  ambiencePreset: AmbiencePreset
  isFocusDucking: boolean
  setMasterVolume: (val: number) => void
  setBgmVolume: (val: number) => void
  setSfxVolume: (val: number) => void
  toggleMute: () => void
  setAmbiencePreset: (preset: AmbiencePreset) => void
  toggleFocusDucking: () => void
  resetToDefaults: () => void
}

const DEFAULT_SETTINGS = {
  masterVolume: 0.8,
  bgmVolume: 0.75,
  sfxVolume: 0.85,
  isMuted: false,
  ambiencePreset: 'Lo-Fi Cozy Study' as AmbiencePreset,
  isFocusDucking: true,
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      setMasterVolume: (val) => set({ masterVolume: Math.max(0, Math.min(1, val)) }),
      setBgmVolume: (val) => set({ bgmVolume: Math.max(0, Math.min(1, val)) }),
      setSfxVolume: (val) => set({ sfxVolume: Math.max(0, Math.min(1, val)) }),
      toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
      setAmbiencePreset: (preset) => set({ ambiencePreset: preset }),
      toggleFocusDucking: () => set((state) => ({ isFocusDucking: !state.isFocusDucking })),
      resetToDefaults: () => set(DEFAULT_SETTINGS),
    }),
    {
      name: 'jadwalin-settings',
    }
  )
)
