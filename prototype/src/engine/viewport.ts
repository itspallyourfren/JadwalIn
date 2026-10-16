// src/engine/viewport.ts - Pure Viewport Evaluation & 16:9 Stage Scaling
export const DESIGN_WIDTH = 1920
export const DESIGN_HEIGHT = 1080
export const MIN_DESKTOP_WIDTH = 960
export const MIN_DESKTOP_HEIGHT = 500

export type ViewportMode = 'DESKTOP_READY' | 'NEED_LANDSCAPE' | 'SCREEN_TOO_SMALL'

export type ViewportStatus = {
  mode: ViewportMode
  scale: number
  isPortrait: boolean
  isTooSmall: boolean
  width: number
  height: number
}

export const evaluateViewport = (width: number, height: number): ViewportStatus => {
  const isPortrait = height > width
  const isTooSmall = width < MIN_DESKTOP_WIDTH || height < MIN_DESKTOP_HEIGHT

  let mode: ViewportMode = 'DESKTOP_READY'
  if (isPortrait) {
    mode = 'NEED_LANDSCAPE'
  } else if (isTooSmall) {
    mode = 'SCREEN_TOO_SMALL'
  }

  const scaleX = width / DESIGN_WIDTH
  const scaleY = height / DESIGN_HEIGHT
  const scale = Math.min(scaleX, scaleY)

  return {
    mode,
    scale,
    isPortrait,
    isTooSmall,
    width,
    height,
  }
}
