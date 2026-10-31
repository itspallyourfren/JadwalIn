// src/engine/researchSync.ts - Pure Engine & API Client for Research Data Sync (Google Apps Script Webhook)
import type {
  ActiveRunState,
  Maps15Evaluation,
  TrainingRunBackup,
} from '../data/types'
import { clampStat } from './formula'

const getEnvWebhookUrl = (): string => {
  if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_RESEARCH_WEBHOOK_URL) {
    return import.meta.env.VITE_RESEARCH_WEBHOOK_URL
  }
  return 'https://script.google.com/macros/s/AKfycbxHM_GlA9-gM-FSzX-vOUewlcMBuCX5DfoGmkK8QVCbpGODEK8Q5PoYL69dnlgzu_YC/exec'
}

export const DEFAULT_RESEARCH_WEBHOOK_URL = getEnvWebhookUrl()

export type ResearchSyncPayload = {
  timestamp: string
  groupCode: string
  runNumber: number
  characterId: string
  finalGpa: number
  finalScore: number
  finalEndingId: string
  finalStress: number
  completedTasksCount: number
  initiationScore: number
  timeManagementScore: number
  focusScore: number
  overallSelfRegulation: number
  avgLatencySeconds: number
  impulsiveRate: number
  hesitationRate: number
  taskSwitchCount: number
  tempoLabel: string
  archetypeId: string
  archetypeName: string
  archetype: string
  actionCounts: {
    card: number
    rest: number
    lecture: number
  }
  categoryCounts: {
    init: number
    plan: number
    shield: number
  }
  topCards: string
  committedCardsFulfilled?: string
  telemetryCode: string
  run1BaselineGPA?: number
}

/**
 * Builds the canonical research sync payload from run state, evaluation data, and telemetry code.
 */
export const buildResearchPayload = (
  run: ActiveRunState,
  evalData: Maps15Evaluation,
  telemetryCode: string,
  run1Baseline?: TrainingRunBackup
): ResearchSyncPayload => {
  const effectiveGroup =
    run.trainingSession?.groupCode?.trim().toUpperCase() || '01'
  const effectiveRunNum = run.trainingSession?.runNumber ?? 1

  const topCardsStr =
    evalData.topCards.length > 0
      ? evalData.topCards.map((c) => `${c.id}:${c.count}`).join(',')
      : 'NONE'

  const completedCount = (run.activeTasks ?? []).filter(
    (t) => t.status === 'COMPLETED'
  ).length

  let committedCardsFulfilled: string | undefined
  if (run1Baseline?.plan?.committedCardIds) {
    const playedMap: Record<string, number> = {}
    for (const h of run.actionHistory ?? []) {
      if (h.techniqueId) {
        playedMap[h.techniqueId] = (playedMap[h.techniqueId] ?? 0) + 1
      }
    }
    committedCardsFulfilled = run1Baseline.plan.committedCardIds
      .map((cid) => `${cid}:${playedMap[cid] ? 'OK' : 'MISSED'}`)
      .join(',')
  }

  return {
    timestamp: new Date().toISOString(),
    groupCode: effectiveGroup,
    runNumber: effectiveRunNum,
    characterId: run.characterId ?? 'CHR-01',
    finalGpa: Number((run.finalGpa ?? 0).toFixed(2)),
    finalScore: Math.round(run.finalScore ?? 0),
    finalEndingId: run.finalEndingId ?? 'END_06',
    finalStress: clampStat(Math.round(run.stats?.stress ?? 0), 0, 10),
    completedTasksCount: completedCount,
    initiationScore: evalData.initiation.score,
    timeManagementScore: evalData.timeManagement.score,
    focusScore: evalData.focusPersistence.score,
    overallSelfRegulation: evalData.overallSelfRegulation,
    avgLatencySeconds: Number(evalData.latency.avgDecisionSeconds.toFixed(1)),
    impulsiveRate: evalData.latency.impulsiveRate,
    hesitationRate: evalData.latency.hesitationRate,
    taskSwitchCount: evalData.taskSwitchCount,
    tempoLabel: evalData.latency.tempoLabel,
    archetypeId: evalData.archetype.id,
    archetypeName: evalData.archetype.title,
    archetype: evalData.archetype.title,
    actionCounts: {
      card: evalData.actionCounts.card,
      rest: evalData.actionCounts.rest,
      lecture: evalData.actionCounts.lecture,
    },
    categoryCounts: {
      init: evalData.categoryCounts.init,
      plan: evalData.categoryCounts.plan,
      shield: evalData.categoryCounts.shield,
    },
    topCards: topCardsStr,
    committedCardsFulfilled,
    telemetryCode,
    run1BaselineGPA: run1Baseline?.finalGpa,
  }
}

/**
 * Sends research payload to Google Apps Script Webhook.
 * Uses text/plain or no-cors POST to bypass Google Apps Script CORS redirection limits cleanly.
 */
export const sendResearchDataToWebhook = async (
  payload: ResearchSyncPayload,
  targetUrl: string = DEFAULT_RESEARCH_WEBHOOK_URL
): Promise<{ success: boolean; error?: string }> => {
  if (!targetUrl || !targetUrl.startsWith('http')) {
    return { success: false, error: 'URL webhook tidak valid' }
  }

  try {
    const bodyStr = JSON.stringify(payload)

    // navigator.sendBeacon is preferred on page close / background unload
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([bodyStr], { type: 'text/plain;charset=UTF-8' })
      const beaconSent = navigator.sendBeacon(targetUrl, blob)
      if (beaconSent) {
        return { success: true }
      }
    }

    // Fallback to fetch with no-cors (Google Apps Script redirects 302 -> echo JSON)
    await fetch(targetUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=UTF-8',
      },
      body: bodyStr,
    })

    return { success: true }
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err)
    return { success: false, error: errorMsg }
  }
}
