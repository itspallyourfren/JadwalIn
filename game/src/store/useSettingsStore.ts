// src/store/useSettingsStore.ts - Audio & Preferences Store
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AmbiencePreset } from '../data/types'

export type TextSpeed = 'Normal' | 'Cepat' | 'Instan'
export type AutoPlaySpeed = 'Santai' | 'Normal' | 'Cepat'

export type SettingsState = {
  masterVolume: number
  bgmVolume: number
  sfxVolume: number
  isMuted: boolean
  ambiencePreset: AmbiencePreset
  isFocusDucking: boolean
  isStoryEnabled: boolean
  textSpeed: TextSpeed
  autoPlaySpeed: AutoPlaySpeed
  equippedDeskItems: string[]
  setMasterVolume: (val: number) => void
  setBgmVolume: (val: number) => void
  setSfxVolume: (val: number) => void
  toggleMute: () => void
  setAmbiencePreset: (preset: AmbiencePreset) => void
  toggleFocusDucking: () => void
  toggleStoryEnabled: () => void
  setStoryEnabled: (val: boolean) => void
  setTextSpeed: (speed: TextSpeed) => void
  setAutoPlaySpeed: (speed: AutoPlaySpeed) => void
  equipDeskItem: (id: string) => void
  unequipDeskItem: (id: string) => void
  resetToDefaults: () => void
}

const DEFAULT_SETTINGS = {
  masterVolume: 0.8,
  bgmVolume: 0.75,
  sfxVolume: 0.85,
  isMuted: false,
  ambiencePreset: 'Lo-Fi Cozy Study' as AmbiencePreset,
  isFocusDucking: true,
  isStoryEnabled: true,
  textSpeed: 'Normal' as TextSpeed,
  autoPlaySpeed: 'Normal' as AutoPlaySpeed,
  equippedDeskItems: [] as string[],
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
      toggleStoryEnabled: () =>
        set((state) => {
          const next = !state.isStoryEnabled
          try {
            if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
              globalThis.localStorage.setItem('jadwalin-skip-story-pref', String(!next))
            }
          } catch {}
          return { isStoryEnabled: next }
        }),
      setStoryEnabled: (val) => {
        try {
          if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
            globalThis.localStorage.setItem('jadwalin-skip-story-pref', String(!val))
          }
        } catch {}
        set({ isStoryEnabled: val })
      },
      setTextSpeed: (speed) => set({ textSpeed: speed }),
      setAutoPlaySpeed: (speed) => set({ autoPlaySpeed: speed }),
      equipDeskItem: (id) =>
        set((state) => {
          if (state.equippedDeskItems.includes(id)) return state
          if (state.equippedDeskItems.length >= 3) {
            // Maksimal 3 pajangan meja sekaligus
            return { equippedDeskItems: [...state.equippedDeskItems.slice(1), id] }
          }
          return { equippedDeskItems: [...state.equippedDeskItems, id] }
        }),
      unequipDeskItem: (id) =>
        set((state) => ({
          equippedDeskItems: state.equippedDeskItems.filter((x) => x !== id),
        })),
      resetToDefaults: () => {
        try {
          if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
            globalThis.localStorage.removeItem('jadwalin-skip-story-pref')
          }
        } catch {}
        set(DEFAULT_SETTINGS)
      },
    }),
    {
      name: 'jadwalin-settings',
    }
  )
)
