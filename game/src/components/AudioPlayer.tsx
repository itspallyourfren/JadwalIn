// src/components/AudioPlayer.tsx - Web Audio API Procedural Synth & Ambience Player
import React, { useEffect, useRef } from 'react'
import { useSettingsStore } from '../store/useSettingsStore'

class ProceduralSoundManager {
  private ctx: AudioContext | null = null

  private init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new AudioCtx()
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
  }

  private audioCache = new Map<string, HTMLAudioElement>()
  private bgmAudio: HTMLAudioElement | null = null
  private ambienceAudio: HTMLAudioElement | null = null
  private currentAmbiencePreset = ''

  preloadSfx() {
    const commonSfx = [
      '/assets/sfx/ui_click.mp3',
      '/assets/sfx/ui_hover.mp3',
      '/assets/sfx/ui_open.mp3',
      '/assets/sfx/ui_close.mp3',
      '/assets/sfx/card_play.mp3',
      '/assets/sfx/task_success.mp3',
    ]
    for (const src of commonSfx) {
      if (!this.audioCache.has(src)) {
        const audio = new Audio(src)
        audio.preload = 'auto'
        this.audioCache.set(src, audio)
      }
    }
  }

  playSfx(type: 'click' | 'hover' | 'open' | 'close' | 'card' | 'success' | 'arrival' | 'penalty' | 'rest' | 'reroll' | 'levelup' | 'bell' | 'stamp_high' | 'stamp_low' | 'victory' | 'defeat') {
    this.init()
    const settings = useSettingsStore.getState()
    if (settings.isMuted) return

    const sfxFileMap: Record<string, string> = {
      click: '/assets/sfx/ui_click.mp3',
      hover: '/assets/sfx/ui_hover.mp3',
      open: '/assets/sfx/ui_open.mp3',
      close: '/assets/sfx/ui_close.mp3',
      card: '/assets/sfx/card_play.mp3',
      success: '/assets/sfx/task_success.mp3',
      arrival: '/assets/sfx/task_arrival.mp3',
      penalty: '/assets/sfx/penalty_warning.mp3',
      rest: '/assets/sfx/action_rest.mp3',
      reroll: '/assets/sfx/dice_reroll.mp3',
      levelup: '/assets/sfx/level_up.mp3',
      bell: '/assets/sfx/campus_bell.mp3',
      stamp_high: '/assets/sfx/stamp_high.mp3',
      stamp_low: '/assets/sfx/stamp_low.mp3',
      victory: '/assets/sfx/ending_victory.mp3',
      defeat: '/assets/sfx/ending_defeat.mp3',
    }

    const soundPath = sfxFileMap[type]
    const vol = Math.max(0, Math.min(1, settings.masterVolume * settings.sfxVolume))

    if (soundPath) {
      try {
        let audio = this.audioCache.get(soundPath)
        if (!audio) {
          audio = new Audio(soundPath)
          audio.preload = 'auto'
          this.audioCache.set(soundPath, audio)
        }
        
        if (!audio.paused && (type === 'hover' || type === 'click' || type === 'card')) {
          const clone = audio.cloneNode() as HTMLAudioElement
          clone.volume = vol
          clone.play().catch(() => {})
        } else {
          audio.volume = vol
          audio.currentTime = 0
          audio.play().catch(() => {
            this.playProceduralFallback(type, vol)
          })
        }
        return
      } catch {
        // Fallback to Web Audio oscillator
      }
    }

    this.playProceduralFallback(type, vol)
  }

  private playProceduralFallback(type: string, vol: number) {
    if (!this.ctx) return
    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()

    gain.gain.setValueAtTime(vol * 0.15, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + (type === 'success' || type === 'levelup' || type === 'victory' ? 0.4 : 0.12))

    if (type === 'click' || type === 'open') {
      osc.frequency.setValueAtTime(440, now)
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08)
    } else if (type === 'card' || type === 'arrival') {
      osc.frequency.setValueAtTime(320, now)
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.1)
    } else if (type === 'success' || type === 'levelup' || type === 'victory') {
      osc.frequency.setValueAtTime(523.25, now)
      osc.frequency.setValueAtTime(659.25, now + 0.1)
      osc.frequency.setValueAtTime(783.99, now + 0.2)
    } else {
      osc.frequency.setValueAtTime(260, now)
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.2)
    }

    osc.connect(gain)
    gain.connect(this.ctx.destination)
    osc.start(now)
    osc.stop(now + (type === 'success' || type === 'levelup' || type === 'victory' ? 0.45 : 0.15))
  }

  playHeartbeat(customVol?: number) {
    this.init()
    if (!this.ctx) return
    const settings = useSettingsStore.getState()
    if (settings.isMuted) return
    const vol = customVol ?? Math.max(0, Math.min(1, settings.masterVolume * settings.sfxVolume))
    if (vol <= 0) return

    const now = this.ctx.currentTime
    // Lub (first thump, deeper resonance)
    this.playHeartbeatThump(now, 58, 38, vol * 0.45, 0.09)
    // Dub (second thump, slightly lower)
    this.playHeartbeatThump(now + 0.13, 50, 32, vol * 0.35, 0.08)
  }

  private playHeartbeatThump(time: number, freqStart: number, freqEnd: number, volume: number, duration: number) {
    if (!this.ctx) return
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freqStart, time)
    osc.frequency.exponentialRampToValueAtTime(freqEnd, time + duration)
    gain.gain.setValueAtTime(volume, time)
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration)
    osc.connect(gain)
    gain.connect(this.ctx.destination)
    osc.start(time)
    osc.stop(time + duration + 0.02)
  }

  updateMusic(screen: 'menu' | 'game' | 'ending', volume: number, isMuted: boolean, isFocusDucking: boolean) {
    this.init()
    const duckingMultiplier = (isFocusDucking && screen === 'game') ? 0.65 : 1.0
    const targetBgmVol = isMuted ? 0 : volume * duckingMultiplier

    const bgmTrack = screen === 'menu' || screen === 'ending' 
      ? '/assets/bgm/bgm_main_menu.mp3' 
      : null

    if (bgmTrack) {
      if (!this.bgmAudio || this.bgmAudio.src.indexOf(bgmTrack) === -1) {
        if (this.bgmAudio) {
          this.bgmAudio.pause()
        }
        this.bgmAudio = new Audio(bgmTrack)
        this.bgmAudio.loop = true
      }
      this.bgmAudio.volume = targetBgmVol
      if (this.bgmAudio.paused && targetBgmVol > 0) {
        this.bgmAudio.play().catch(() => {})
      }
    } else {
      if (this.bgmAudio) {
        this.bgmAudio.pause()
      }
    }
  }

  updateAmbience(screen: 'menu' | 'game' | 'ending', preset: string, volume: number, isMuted: boolean) {
    this.init()
    // Ambience plays primarily during gameplay
    if (screen !== 'game') {
      if (this.ambienceAudio) {
        this.ambienceAudio.pause()
      }
      return
    }

    const presetFileMap: Record<string, string> = {
      'Lo-Fi Cozy Study': '/assets/bgm/ambience_lofi_study.mp3',
      'Kafe Kampus Ramai': '/assets/bgm/ambience_cafe_campus.mp3',
      'Hujan & Perpustakaan': '/assets/bgm/ambience_rain_library.mp3',
      'Hening Malam Kamar Kos': '/assets/bgm/ambience_night_room.mp3',
    }

    const targetAudioSrc = presetFileMap[preset] || '/assets/bgm/ambience_lofi_study.mp3'
    const targetVol = isMuted ? 0 : volume

    if (!this.ambienceAudio || this.currentAmbiencePreset !== preset) {
      if (this.ambienceAudio) {
        this.ambienceAudio.pause()
      }
      this.currentAmbiencePreset = preset
      this.ambienceAudio = new Audio(targetAudioSrc)
      this.ambienceAudio.loop = true
    }

    this.ambienceAudio.volume = targetVol
    if (this.ambienceAudio.paused && targetVol > 0) {
      this.ambienceAudio.play().catch(() => {})
    }
  }
}

export const soundManager = new ProceduralSoundManager()

interface AudioPlayerProps {
  screen?: 'menu' | 'game' | 'ending'
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ screen = 'menu' }) => {
  const masterVolume = useSettingsStore((s) => s.masterVolume)
  const bgmVolume = useSettingsStore((s) => s.bgmVolume)
  const isMuted = useSettingsStore((s) => s.isMuted)
  const ambiencePreset = useSettingsStore((s) => s.ambiencePreset)
  const isFocusDucking = useSettingsStore((s) => s.isFocusDucking)
  const isStarted = useRef(false)

  const syncAudio = () => {
    const netVol = masterVolume * bgmVolume
    soundManager.updateMusic(screen, netVol, isMuted, isFocusDucking)
    soundManager.updateAmbience(screen, ambiencePreset, netVol, isMuted)
  }

  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!isStarted.current) {
        isStarted.current = true
        soundManager.preloadSfx()
        syncAudio()
      }
    }
    const events = ['click', 'keydown', 'touchstart']
    for (const evt of events) {
      window.addEventListener(evt, handleFirstInteraction, { once: true, passive: true })
    }
    return () => {
      for (const evt of events) {
        window.removeEventListener(evt, handleFirstInteraction)
      }
    }
  }, [screen, ambiencePreset, masterVolume, bgmVolume, isMuted, isFocusDucking])

  useEffect(() => {
    if (isStarted.current) {
      syncAudio()
    }
  }, [screen, masterVolume, bgmVolume, isMuted, ambiencePreset, isFocusDucking])

  return null
}
