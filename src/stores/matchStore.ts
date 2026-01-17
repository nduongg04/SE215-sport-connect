import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  DisputeInfo,
  DisputeReason,
  IncidentReport,
  IncidentType,
  Match,
  MatchResult,
  MatchResultReport,
} from '@/lib/data'

interface MatchState {
  currentMatch: Match | null
  matchHistory: MatchResult[]
  showGuidelinesModal: boolean
  showConfirmModal: boolean
  showIncidentModal: boolean
}

interface MatchActions {
  createMatch: (opponentId: number, sport: string, scheduledTime?: number, venue?: string) => void
  acceptGuidelines: () => void
  confirmAttendance: () => void
  startMatch: () => void
  reportIncident: (type: IncidentType, description: string, reportedBy: 'requester' | 'opponent') => void
  completeMatch: (result: Omit<MatchResult, 'matchId' | 'incidents'>) => void
  clearMatch: () => void
  setShowGuidelinesModal: (show: boolean) => void
  setShowConfirmModal: (show: boolean) => void
  setShowIncidentModal: (show: boolean) => void
  // New actions for result reporting flow
  submitRequesterResult: (report: Omit<MatchResultReport, 'reportedBy' | 'submittedAt'>) => void
  confirmOpponentResult: (report: Omit<MatchResultReport, 'reportedBy' | 'submittedAt'>) => void
  disputeResult: (reason: DisputeReason, description: string, images: string[]) => void
  // Helper to check if dispute window is still open (24 hours)
  isDisputeWindowOpen: () => boolean
  // Helper to get remaining dispute time in ms
  getRemainingDisputeTime: () => number
}

const generateId = () => Math.random().toString(36).substring(2, 9)

const DISPUTE_WINDOW_MS = 24 * 60 * 60 * 1000 // 24 hours in milliseconds

export const useMatchStore = create<MatchState & MatchActions>()(
  persist(
    (set, get) => ({
      currentMatch: null,
      matchHistory: [],
      showGuidelinesModal: false,
      showConfirmModal: false,
      showIncidentModal: false,

      createMatch: (opponentId, sport, scheduledTime, venue) => {
        const match: Match = {
          id: generateId(),
          opponentId,
          requesterId: 'me', // Current user is always the requester in this demo
          status: 'pending',
          scheduledTime: scheduledTime || Date.now() + 60 * 60 * 1000, // 1 hour from now
          venue: venue || 'Sân #04',
          sport,
          guidelinesAccepted: false,
          attendanceConfirmed: false,
          incidents: [],
          createdAt: Date.now(),
          resultStatus: 'pending_report',
        }
        set({ currentMatch: match, showGuidelinesModal: true })
      },

      acceptGuidelines: () => {
        const { currentMatch } = get()
        if (currentMatch) {
          set({
            currentMatch: { ...currentMatch, guidelinesAccepted: true },
            showGuidelinesModal: false,
          })
        }
      },

      confirmAttendance: () => {
        const { currentMatch } = get()
        if (currentMatch) {
          set({
            currentMatch: {
              ...currentMatch,
              attendanceConfirmed: true,
              status: 'confirmed',
            },
            showConfirmModal: false,
          })
        }
      },

      startMatch: () => {
        const { currentMatch } = get()
        if (currentMatch) {
          set({
            currentMatch: { ...currentMatch, status: 'in_progress' },
          })
        }
      },

      reportIncident: (type, description, reportedBy) => {
        const { currentMatch } = get()
        if (currentMatch) {
          const incident: IncidentReport = {
            id: generateId(),
            type,
            description,
            timestamp: Date.now(),
            reportedBy,
          }
          set({
            currentMatch: {
              ...currentMatch,
              incidents: [...currentMatch.incidents, incident],
            },
            showIncidentModal: false,
          })
        }
      },

      // Requester submits the initial result report
      submitRequesterResult: (report) => {
        const { currentMatch } = get()
        if (currentMatch) {
          const fullReport: MatchResultReport = {
            ...report,
            reportedBy: 'requester',
            submittedAt: Date.now(),
          }
          set({
            currentMatch: {
              ...currentMatch,
              requesterReport: fullReport,
              resultStatus: 'pending_confirmation',
              resultSubmittedAt: Date.now(),
            },
          })
        }
      },

      // Opponent confirms and submits their own review
      confirmOpponentResult: (report) => {
        const { currentMatch } = get()
        if (currentMatch) {
          const fullReport: MatchResultReport = {
            ...report,
            reportedBy: 'opponent',
            submittedAt: Date.now(),
          }
          set({
            currentMatch: {
              ...currentMatch,
              opponentReport: fullReport,
              resultStatus: 'confirmed',
              status: 'completed',
            },
          })
        }
      },

      // Opponent disputes the result (one-time only)
      disputeResult: (reason, description, images) => {
        const { currentMatch } = get()
        if (currentMatch && !currentMatch.dispute) {
          const dispute: DisputeInfo = {
            reason,
            description,
            images,
            submittedAt: Date.now(),
          }
          set({
            currentMatch: {
              ...currentMatch,
              dispute,
              resultStatus: 'disputed',
            },
          })
        }
      },

      // Check if 24h dispute window is still open
      isDisputeWindowOpen: () => {
        const { currentMatch } = get()
        if (!currentMatch?.resultSubmittedAt) return false
        return Date.now() - currentMatch.resultSubmittedAt < DISPUTE_WINDOW_MS
      },

      // Get remaining time in dispute window (in ms)
      getRemainingDisputeTime: () => {
        const { currentMatch } = get()
        if (!currentMatch?.resultSubmittedAt) return 0
        const elapsed = Date.now() - currentMatch.resultSubmittedAt
        return Math.max(0, DISPUTE_WINDOW_MS - elapsed)
      },

      completeMatch: (result) => {
        const { currentMatch, matchHistory } = get()
        if (currentMatch) {
          const fullResult: MatchResult = {
            ...result,
            matchId: currentMatch.id,
            incidents: currentMatch.incidents,
          }
          set({
            currentMatch: { ...currentMatch, status: 'completed' },
            matchHistory: [...matchHistory, fullResult],
          })
        }
      },

      clearMatch: () => {
        set({ currentMatch: null })
      },

      setShowGuidelinesModal: (show) => set({ showGuidelinesModal: show }),
      setShowConfirmModal: (show) => set({ showConfirmModal: show }),
      setShowIncidentModal: (show) => set({ showIncidentModal: show }),
    }),
    {
      name: 'match-storage',
      partialize: (state) => ({
        currentMatch: state.currentMatch,
        matchHistory: state.matchHistory,
      }),
    }
  )
)
