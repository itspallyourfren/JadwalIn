// src/store/useSettingsStore.ts - Audio & Preferences Store
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AmbiencePreset } from '../data/types'
import type { LocaleId } from '../data/locales/types'
import { setActiveLocale, getActiveLocale } from '../engine/i18n'

// Pre-synchronize activeLocale from localStorage on script evaluation before render
try {
  if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
    const raw = globalThis.localStorage.getItem('jadwalin-settings')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed?.state?.locale) {
        setActiveLocale(parsed.state.locale)
      }
    }
  }
} catch {}

export type TextSpeed = 'Normal' | 'Cepat' | 'Instan'
export type AutoPlaySpeed = 'Santai' | 'Normal' | 'Cepat'
export type TextScale = 'Kecil' | 'Normal' | 'Besar' | 'Ekstra'

export type KeyBindings = {
  selectCard1: string
  selectCard2: string
  selectCard3: string
  executeAction: string
  rerollHand: string
  toggleRest: string
  openDossier: string
  openDeck: string
  openLog: string
  cancelOrPause: string
}

export const DEFAULT_KEY_BINDINGS: KeyBindings = {
  selectCard1: '1',
  selectCard2: '2',
  selectCard3: '3',
  executeAction: 'Enter',
  rerollHand: 'r',
  toggleRest: 'e',
  openDossier: 'Tab',
  openDeck: 'd',
  openLog: 'l',
  cancelOrPause: 'Escape',
}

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
  reducedMotion: boolean
  highContrast: boolean
  textScale: TextScale
  locale: LocaleId
  keyBindings: KeyBindings
  setLocale: (locale: LocaleId) => void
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
  toggleReducedMotion: () => void
  setReducedMotion: (val: boolean) => void
  toggleHighContrast: () => void
  setHighContrast: (val: boolean) => void
  setTextScale: (scale: TextScale) => void
  setKeyBinding: (action: keyof KeyBindings, key: string) => void
  resetKeyBindings: () => void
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
  reducedMotion: false,
  highContrast: false,
  textScale: 'Normal' as TextScale,
  locale: getActiveLocale(),
  keyBindings: { ...DEFAULT_KEY_BINDINGS },
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      setLocale: (locale) => {
        setActiveLocale(locale)
        set({ locale })
        try {
          if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
            const raw = globalThis.localStorage.getItem('jadwalin-settings')
            const parsed = raw ? JSON.parse(raw) : { state: {}, version: 0 }
            parsed.state = { ...(parsed.state || {}), locale }
            globalThis.localStorage.setItem('jadwalin-settings', JSON.stringify(parsed))
          }
        } catch {}
      },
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
      toggleReducedMotion: () => set((state) => ({ reducedMotion: !state.reducedMotion })),
      setReducedMotion: (val) => set({ reducedMotion: val }),
      toggleHighContrast: () => set((state) => ({ highContrast: !state.highContrast })),
      setHighContrast: (val) => set({ highContrast: val }),
      setTextScale: (scale) => set({ textScale: scale }),
      setKeyBinding: (action, key) =>
        set((state) => ({
          keyBindings: {
            ...state.keyBindings,
            [action]: key,
          },
        })),
      resetKeyBindings: () => set({ keyBindings: { ...DEFAULT_KEY_BINDINGS } }),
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
      onRehydrateStorage: () => (state) => {
        if (state?.locale) {
          setActiveLocale(state.locale)
        }
      },
    }
  )
)
