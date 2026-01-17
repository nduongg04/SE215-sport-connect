import { createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  AlertTriangle,
  Calendar,
  ChevronRight,
  Clock,
  MapPin,
  Play,
  Shield,
  Swords,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { ConfirmationModal } from '@/components/modals/ConfirmationModal'
import { GuidelinesModal } from '@/components/modals/GuidelinesModal'
import { IncidentReportModal } from '@/components/modals/IncidentReportModal'
import { CHALLENGERS, USER_MOCK } from '@/lib/data'
import { useMatchStore } from '@/stores/matchStore'

export const Route = createFileRoute('/match')({
  component: MatchCenter,
})

function MatchCenter() {
  const navigate = useNavigate()
  const [elapsedTime, setElapsedTime] = useState(0)
  const [matchStartTime, setMatchStartTime] = useState<number | null>(null)
  const [showGuidelines, setShowGuidelines] = useState(false)

  const {
    currentMatch,
    showConfirmModal,
    showIncidentModal,
    startMatch,
    confirmAttendance,
    reportIncident,
    setShowConfirmModal,
    setShowIncidentModal,
    clearMatch,
  } = useMatchStore()

  const opponent = currentMatch
    ? CHALLENGERS.find((c) => c.id === currentMatch.opponentId)
    : null

  // Check if we should show confirmation modal (30 min before match)
  useEffect(() => {
    if (!currentMatch) return

    const checkConfirmation = () => {
      const timeUntilMatch = currentMatch.scheduledTime - Date.now()
      const thirtyMinutes = 30 * 60 * 1000

      if (
        timeUntilMatch <= thirtyMinutes &&
        timeUntilMatch > 0 &&
        !currentMatch.attendanceConfirmed &&
        currentMatch.guidelinesAccepted
      ) {
        setShowConfirmModal(true)
      }
    }

    checkConfirmation()
    const interval = setInterval(checkConfirmation, 60000)

    return () => clearInterval(interval)
  }, [currentMatch, setShowConfirmModal])

  // Timer for match duration
  useEffect(() => {
    if (currentMatch?.status !== 'in_progress') return

    if (!matchStartTime) {
      setMatchStartTime(Date.now())
    }

    const timer = setInterval(() => {
      if (matchStartTime) {
        setElapsedTime(Math.floor((Date.now() - matchStartTime) / 1000))
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [currentMatch?.status, matchStartTime])

  // Countdown timer state
  const [countdown, setCountdown] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
    total: 0,
  })

  useEffect(() => {
    if (!currentMatch) return

    const calculateTimeLeft = () => {
      const diff = currentMatch.scheduledTime - Date.now()
      if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0, total: 0 }
      return {
        hours: Math.floor(diff / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
        total: diff,
      }
    }

    const timer = setInterval(() => {
      const newTime = calculateTimeLeft()
      setCountdown(newTime)
      if (newTime.total <= 0 && currentMatch.status === 'confirmed') {
        startMatch()
        setMatchStartTime(Date.now())
      }
    }, 1000)

    setCountdown(calculateTimeLeft())
    return () => clearInterval(timer)
  }, [currentMatch, startMatch])

  const handleConfirmAttendance = () => {
    confirmAttendance()
  }

  const handleCancelAttendance = () => {
    setShowConfirmModal(false)
    clearMatch()
    navigate({ to: '/arena' })
  }

  const handleReportIncident = (
    type: 'no_show' | 'misconduct' | 'safety_issue',
    description: string,
  ) => {
    reportIncident(type, description, 'requester')
  }

  const formatElapsed = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const pad = (n: number) => n.toString().padStart(2, '0')

  const formatMatchTime = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleString('vi-VN', {
      weekday: 'short',
      day: 'numeric',
      month: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const isInProgress = currentMatch?.status === 'in_progress' || countdown.total <= 0

  // Determine urgency level for countdown
  const isUrgent = countdown.total > 0 && countdown.total <= 15 * 60 * 1000
  const isWarning = countdown.total > 0 && countdown.total <= 30 * 60 * 1000

  // No match state
  if (!currentMatch) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-slate-50 p-8 text-center">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
          <Swords size={32} className="text-slate-400" />
        </div>
        <h2 className="text-xl font-black italic uppercase text-slate-900 mb-2">
          Chưa có trận đấu
        </h2>
        <p className="text-slate-500 text-sm mb-6">
          Hãy thách đấu một đối thủ để bắt đầu
        </p>
        <button
          onClick={() => navigate({ to: '/arena' })}
          className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition"
        >
          Tìm đối thủ
        </button>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-slate-50">
      {/* Header Section */}
      <div className="px-5 pt-5 pb-3">
        <h1 className="text-xl font-black italic uppercase tracking-tighter text-slate-900">
          {isInProgress ? 'Đang thi đấu' : 'Chuẩn bị'}
        </h1>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-5 pb-4 overflow-y-auto no-scrollbar space-y-3">
        {/* Timer Card */}
        <div
          className={`rounded-2xl p-4 ${
            isInProgress
              ? 'bg-blue-50 border border-blue-200'
              : isUrgent
                ? 'bg-rose-50 border border-rose-200'
                : isWarning
                  ? 'bg-amber-50 border border-amber-200'
                  : 'bg-blue-50 border border-blue-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  isInProgress
                    ? 'bg-blue-100'
                    : isUrgent
                      ? 'bg-rose-100'
                      : isWarning
                        ? 'bg-amber-100'
                        : 'bg-blue-100'
                }`}
              >
                {isInProgress ? (
                  <Play size={22} className="text-blue-600 fill-blue-600" />
                ) : (
                  <Clock
                    size={22}
                    className={
                      isUrgent
                        ? 'text-rose-600'
                        : isWarning
                          ? 'text-amber-600'
                          : 'text-blue-600'
                    }
                  />
                )}
              </div>
              <div>
                <p
                  className={`text-[10px] font-bold uppercase tracking-widest ${
                    isInProgress
                      ? 'text-blue-600'
                      : isUrgent
                        ? 'text-rose-600'
                        : isWarning
                          ? 'text-amber-600'
                          : 'text-blue-600'
                  }`}
                >
                  {isInProgress
                    ? 'Thời gian thi đấu'
                    : countdown.total <= 0
                      ? 'Sẵn sàng'
                      : 'Bắt đầu sau'}
                </p>
                <p
                  className={`text-2xl font-black font-mono tracking-tight ${
                    isInProgress
                      ? 'text-blue-700'
                      : isUrgent
                        ? 'text-rose-700'
                        : isWarning
                          ? 'text-amber-700'
                          : 'text-slate-900'
                  }`}
                >
                  {isInProgress
                    ? formatElapsed(elapsedTime)
                    : countdown.total <= 0
                      ? '00:00:00'
                      : `${pad(countdown.hours)}:${pad(countdown.minutes)}:${pad(countdown.seconds)}`}
                </p>
              </div>
            </div>
            {isInProgress && (
              <span className="flex items-center gap-1.5 text-[9px] font-bold text-blue-700 uppercase bg-blue-100 px-2.5 py-1.5 rounded-lg">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                Live
              </span>
            )}
          </div>
        </div>

        {/* VS Card */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5">
          <div className="flex items-center justify-between">
            {/* User */}
            <div className="flex flex-col items-center gap-2">
              <img
                src={USER_MOCK.photo}
                alt={USER_MOCK.name}
                className="w-16 h-16 rounded-full border-4 border-blue-500 shadow-lg shadow-blue-100"
              />
              <div className="text-center">
                <p className="text-xs font-bold text-slate-900">Bạn</p>
                <p className="text-[10px] text-slate-500 font-mono">
                  {USER_MOCK.elo} ELO
                </p>
              </div>
            </div>

            {/* VS Divider */}
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black italic text-slate-300">
                VS
              </span>
            </div>

            {/* Opponent */}
            <div className="flex flex-col items-center gap-2">
              <img
                src={opponent?.photo || ''}
                alt={opponent?.name}
                className="w-16 h-16 rounded-full border-4 border-rose-500 shadow-lg shadow-rose-100"
              />
              <div className="text-center">
                <p className="text-xs font-bold text-slate-900">
                  {opponent?.name || 'Đối thủ'}
                </p>
                <p className="text-[10px] text-slate-500 font-mono">
                  {opponent?.elo || 0} ELO
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Match Details Card */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4 space-y-3">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            Chi tiết trận đấu
          </p>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
              <Swords size={16} className="text-slate-600" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500">Bộ môn</p>
              <p className="text-sm font-semibold text-slate-900">
                {currentMatch.sport === 'Badminton'
                  ? 'Cầu lông'
                  : currentMatch.sport}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
              <MapPin size={16} className="text-slate-600" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500">Địa điểm</p>
              <p className="text-sm font-semibold text-slate-900">
                {currentMatch.venue}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
              <Calendar size={16} className="text-slate-600" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500">Thời gian</p>
              <p className="text-sm font-semibold text-slate-900">
                {formatMatchTime(currentMatch.scheduledTime)}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          {/* Safety Protocol */}
          <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                  isInProgress ? 'bg-blue-100' : 'bg-blue-100'
                }`}
              >
                <Shield
                  size={14}
                  className={isInProgress ? 'text-blue-600' : 'text-blue-600'}
                />
              </div>
            </div>
            <p className="text-xs font-bold text-slate-900">An toàn</p>
            <p className="text-[10px] text-slate-500">
              {isInProgress ? 'Đang theo dõi' : 'GPS sẵn sàng'}
            </p>
          </div>

          {/* Guidelines */}
          <button
            onClick={() => setShowGuidelines(true)}
            className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm text-left hover:border-slate-300 transition"
          >
            <div className="flex items-center justify-between mb-1">
              <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center">
                <Shield size={14} className="text-slate-600" />
              </div>
              <ChevronRight size={12} className="text-slate-400" />
            </div>
            <p className="text-xs font-bold text-slate-900">Quy tắc</p>
            <p className="text-[10px] text-slate-500">Xem quy tắc</p>
          </button>
        </div>

        {/* Incident Summary */}
        {currentMatch.incidents.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
            <div className="flex items-center gap-2">
              <AlertTriangle size={14} className="text-amber-600" />
              <p className="text-xs font-bold text-amber-700">
                {currentMatch.incidents.length} sự cố đã báo cáo
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="px-5 py-4 space-y-2 bg-white border-t border-slate-100">
        <button
          onClick={() => setShowIncidentModal(true)}
          className="w-full h-11 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 font-bold text-sm tracking-wide flex items-center justify-center gap-2 active:scale-[0.98] transition hover:bg-slate-200"
        >
          <AlertTriangle size={15} />
          <span>Báo cáo sự cố</span>
          {currentMatch.incidents.length > 0 && (
            <span className="bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
              {currentMatch.incidents.length}
            </span>
          )}
        </button>

        {isInProgress ? (
          <button
            onClick={() => navigate({ to: '/validate' })}
            className="w-full h-12 rounded-xl font-black italic tracking-wider shadow-lg active:scale-[0.98] transition bg-blue-600 text-white shadow-blue-200 hover:bg-blue-700"
          >
            GỬI KẾT QUẢ
          </button>
        ) : (
          <button
            onClick={() => {
              clearMatch()
              navigate({ to: '/arena' })
            }}
            className="w-full h-12 rounded-xl font-black italic tracking-wider shadow-lg active:scale-[0.98] transition bg-rose-600 text-white shadow-rose-200 hover:bg-rose-700"
          >
            HỦY TRẬN ĐẤU
          </button>
        )}
      </div>

      {/* Modals */}
      <GuidelinesModal
        open={showGuidelines}
        onAccept={() => setShowGuidelines(false)}
      />

      <ConfirmationModal
        open={showConfirmModal}
        onConfirm={handleConfirmAttendance}
        onCancel={handleCancelAttendance}
      />

      <IncidentReportModal
        open={showIncidentModal}
        onClose={() => setShowIncidentModal(false)}
        onSubmit={handleReportIncident}
      />
    </div>
  )
}
