// src/components/GameplayModals.tsx - Container for all Gameplay Overlay Modals
import React from 'react'
import type { ActiveRunState, TaskId } from '../data/types'
import { AcademicSidebar } from '../screens/AcademicSidebar'
import { CardDraftModal } from '../screens/CardDraftModal'
import { DeckThinningModal } from '../screens/DeckThinningModal'
import { PauseMenu } from '../screens/PauseMenu'
import { ActionLogModal } from './ActionLogModal'
import { DeckViewerModal } from './DeckViewerModal'
import { PinReplaceModal } from './PinReplaceModal'
import { TaskArrivalModal } from './TaskArrivalModal'
import { TaskTargetSelectorModal } from './TaskTargetSelectorModal'
import { CampusEventModal } from '../screens/CampusEventModal'
import { RestOutcomeModal } from './RestOutcomeModal'
import { useGameStore } from '../store/useGameStore'

interface GameplayModalsProps {
  run: ActiveRunState
  isSidebarOpen: boolean
  onCloseSidebar: () => void
  onSelectTask: (id: TaskId) => void
  isPauseOpen: boolean
  onResumePause: () => void
  onQuit: () => void
  isDraftOpen: boolean
  onCloseDraft: () => void
  isThinningOpen: boolean
  onCloseThinning: () => void
  isDeckOpen: boolean
  onCloseDeck: () => void
  isLogOpen: boolean
  onCloseLog: () => void
  isTargetModalOpen: boolean
  onCloseTargetModal: () => void
  onAcceptArrivalTask: () => void
}

export const GameplayModals: React.FC<GameplayModalsProps> = ({
  run,
  isSidebarOpen,
  onCloseSidebar,
  onSelectTask,
  isPauseOpen,
  onResumePause,
  onQuit,
  isDraftOpen,
  onCloseDraft,
  isThinningOpen,
  onCloseThinning,
  isDeckOpen,
  onCloseDeck,
  isLogOpen,
  onCloseLog,
  isTargetModalOpen,
  onCloseTargetModal,
  onAcceptArrivalTask,
}) => {
  return (
    <>
      <AcademicSidebar
        isOpen={isSidebarOpen}
        onClose={onCloseSidebar}
        onSelectTask={onSelectTask}
        selectedTaskId={run.selectedTaskId}
      />
      <TaskArrivalModal
        task={run.pendingTaskArrival ?? null}
        onAccept={onAcceptArrivalTask}
      />
      <TaskTargetSelectorModal
        isOpen={isTargetModalOpen}
        activeTasks={run.activeTasks}
        selectedTaskId={run.selectedTaskId}
        onSelectTask={onSelectTask}
        onClose={onCloseTargetModal}
      />
      <DeckViewerModal
        isOpen={isDeckOpen}
        onClose={onCloseDeck}
        deck={run.deck}
        drawPile={run.drawPile}
        hand={run.hand}
        discardPile={run.discardPile}
        exhaustPile={run.exhaustPile}
      />
      <ActionLogModal
        isOpen={isLogOpen}
        onClose={onCloseLog}
        actionHistory={run.actionHistory ?? []}
      />
      <PauseMenu isOpen={isPauseOpen} onResume={onResumePause} onQuit={onQuit} />
      <CardDraftModal isOpen={isDraftOpen} onClose={onCloseDraft} />
      <DeckThinningModal isOpen={isThinningOpen} onClose={onCloseThinning} />
      <PinReplaceModal
        isOpen={Boolean(run.pendingPinSwapTaskId)}
        newTaskId={run.pendingPinSwapTaskId ?? null}
        pinnedTaskIds={run.pinnedTaskIds ?? []}
        activeTasks={run.activeTasks}
        onSwapSlot={(slotIdx, newId) => useGameStore.getState().swapPinnedSlot(slotIdx, newId)}
        onCancel={() => useGameStore.getState().setPendingPinSwapTaskId(null)}
      />
      <CampusEventModal
        eventId={!isDraftOpen && !isThinningOpen ? run.pendingEventId : null}
        onClose={() =>
          useGameStore.setState((s) => ({
            currentRun: s.currentRun ? { ...s.currentRun, pendingEventId: null, gameState: 'STATE_ACTION_SELECT' } : null,
          }))
        }
      />
      <RestOutcomeModal
        result={run.lastRestResult ?? null}
        onClose={() => useGameStore.getState().clearLastRestResult()}
      />
    </>
  )
}
