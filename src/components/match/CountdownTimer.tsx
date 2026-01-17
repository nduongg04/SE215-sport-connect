import { useState, useEffect } from 'react'
import { Clock, AlertCircle } from 'lucide-react'

interface CountdownTimerProps {
  targetTime: number
  onTimeUp?: () => void
}

export function CountdownTimer({ targetTime, onTimeUp }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

  function calculateTimeLeft() {
    const diff = targetTime - Date.now()
    if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0, total: 0 }

    return {
      hours: Math.floor(diff / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000),
      total: diff,
    }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft()
      setTimeLeft(newTimeLeft)
      if (newTimeLeft.total <= 0) {
        clearInterval(timer)
        onTimeUp?.()
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [targetTime, onTimeUp])

  const isUrgent = timeLeft.total > 0 && timeLeft.total <= 15 * 60 * 1000 // 15 minutes
  const isWarning = timeLeft.total > 0 && timeLeft.total <= 30 * 60 * 1000 // 30 minutes

  const pad = (n: number) => n.toString().padStart(2, '0')

  // Gestalt: Closure - Timer contained in distinct card
  if (timeLeft.total <= 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 shadow-sm">
        <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
          <Clock size={24} className="text-green-600" />
        </div>
        <div>
          <p className="text-sm font-bold text-green-700 uppercase tracking-wide">
            Đã đến giờ thi đấu
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Trận đấu có thể bắt đầu ngay bây giờ
          </p>
        </div>
      </div>
    )
  }

  return (
    // Gestalt: Similarity - consistent card styling based on state
    <div
      className={`rounded-xl p-4 flex items-center gap-3 border shadow-sm ${
        isUrgent
          ? 'bg-rose-50 border-rose-200'
          : isWarning
            ? 'bg-amber-50 border-amber-200'
            : 'bg-blue-50 border-blue-200'
      }`}
    >
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center ${
          isUrgent
            ? 'bg-rose-100'
            : isWarning
              ? 'bg-amber-100'
              : 'bg-blue-100'
        }`}
      >
        {isUrgent ? (
          <AlertCircle size={24} className="text-rose-600 animate-pulse" />
        ) : (
          <Clock
            size={24}
            className={isWarning ? 'text-amber-600' : 'text-blue-600'}
          />
        )}
      </div>
      <div className="flex-1">
        <p
          className={`text-xs font-bold uppercase tracking-wide ${
            isUrgent
              ? 'text-rose-700'
              : isWarning
                ? 'text-amber-700'
                : 'text-blue-700'
          }`}
        >
          {isUrgent ? 'Sắp bắt đầu!' : 'Đếm ngược'}
        </p>
        {/* Typography: stat-value style for countdown */}
        <div className="flex items-center gap-1 mt-1">
          <span
            className={`text-2xl font-black font-mono ${isUrgent ? 'text-rose-700' : isWarning ? 'text-amber-700' : 'text-slate-900'}`}
          >
            {pad(timeLeft.hours)}:{pad(timeLeft.minutes)}:{pad(timeLeft.seconds)}
          </span>
        </div>
      </div>
      {/* Gestalt: Similarity - consistent badge styling */}
      {isUrgent && (
        <span className="text-[9px] font-bold text-rose-700 uppercase bg-rose-100 border border-rose-200 px-2 py-1 rounded-lg">
          15 phút
        </span>
      )}
      {isWarning && !isUrgent && (
        <span className="text-[9px] font-bold text-amber-700 uppercase bg-amber-100 border border-amber-200 px-2 py-1 rounded-lg">
          30 phút
        </span>
      )}
    </div>
  )
}
