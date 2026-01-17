import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Match, IncidentReport, IncidentType, MatchResult } from '@/lib/data'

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
  reportIncident: (type: IncidentType, description: string) => void
  completeMatch: (result: Omit<MatchResult, 'matchId' | 'incidents'>) => void
  clearMatch: () => void
  setShowGuidelinesModal: (show: boolean) => void
  setShowConfirmModal: (show: boolean) => void
  setShowIncidentModal: (show: boolean) => void
}

const generateId = () => Math.random().toString(36).substring(2, 9)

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
          status: 'pending',
          scheduledTime: scheduledTime || Date.now() + 60 * 60 * 1000, // 1 hour from now
          venue: venue || 'Sân #04',
          sport,
          guidelinesAccepted: false,
          attendanceConfirmed: false,
          incidents: [],
          createdAt: Date.now(),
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

      reportIncident: (type, description) => {
        const { currentMatch } = get()
        if (currentMatch) {
          const incident: IncidentReport = {
            id: generateId(),
            type,
            description,
            timestamp: Date.now(),
            reportedBy: 'user',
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
