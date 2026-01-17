import { createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  AlertTriangle,
  Bell,
  ChevronRight,
  Filter,
  Flame,
  ShieldCheck,
  Swords,
  XCircle,
  Zap,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import type { SportType } from '@/lib/data'
import { GuidelinesModal } from '@/components/modals/GuidelinesModal'
import { MatchRequestModal } from '@/components/modals/MatchRequestModal'
import { CHALLENGERS, SPORT_METRICS, USER_MOCK } from '@/lib/data'
import { useMatchStore } from '@/stores/matchStore'
import { useNotificationStore } from '@/stores/notificationStore'

const SPORTS = [
  { id: 'All', label: 'Tất cả', icon: '🎯' },
  { id: 'Badminton', label: 'Cầu lông', icon: '🏸' },
  { id: 'Tennis', label: 'Tennis', icon: '🎾' },
  { id: 'Football', label: 'Bóng đá', icon: '⚽' },
  { id: 'Basketball', label: 'Bóng rổ', icon: '🏀' },
]

export const Route = createFileRoute('/arena')({
  component: ArenaFeed,
})

// Helper function to get user stats for a specific sport
function getUserSportStats(sport: SportType) {
  return USER_MOCK.sportStats?.[sport]
}

// Helper function to get threat level
function getThreatLevel(userElo: number, oppElo: number): { level: string; color: string; bgColor: string } {
  const diff = oppElo - userElo
  if (diff > 100) return { level: 'RẤT CAO', color: 'text-rose-600', bgColor: 'bg-rose-50 border-rose-300' }
  if (diff > 50) return { level: 'CAO', color: 'text-orange-600', bgColor: 'bg-orange-50 border-orange-300' }
  if (diff > -50) return { level: 'TRUNG BÌNH', color: 'text-amber-600', bgColor: 'bg-amber-50 border-amber-300' }
  return { level: 'THẤP', color: 'text-emerald-600', bgColor: 'bg-emerald-50 border-emerald-300' }
}

// Component for comparing a single stat
function StatComparison({
  icon,
  label,
  userVal,
  oppVal,
  unit = '',
  max,
  higherIsBetter = true,
}: {
  icon: string
  label: string
  userVal: number
  oppVal: number
  unit?: string
  max: number
  higherIsBetter?: boolean
}) {
  const userWins = higherIsBetter ? userVal > oppVal : userVal < oppVal
  const tie = userVal === oppVal

  // For rate metrics (%), always use 100 as max to show accurate proportions
  const effectiveMax = unit === '%' ? 100 : max

  // Calculate width with minimum of 5% for visibility, proportional to effective max
  const userWidth = Math.max(5, Math.min(95, (userVal / effectiveMax) * 100))
  const oppWidth = Math.max(5, Math.min(95, (oppVal / effectiveMax) * 100))

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">{icon}</span>
        <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
          {label}
        </span>
      </div>

      <div className="flex items-center justify-between mb-2">
        <span className="text-blue-600 font-bold text-sm">
          {userVal}{unit}
        </span>
        <span className="text-rose-600 font-bold text-sm">
          {oppVal}{unit}
        </span>
      </div>

      {/* Mirrored progress bars */}
      <div className="h-2 bg-slate-100 rounded-full relative flex overflow-hidden mb-3">
        <div className="w-1/2 flex justify-end">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-l-full"
            style={{ width: `${userWidth}%` }}
          />
        </div>
        <div className="w-[2px] bg-slate-300" />
        <div className="w-1/2 flex justify-start">
          <div
            className="h-full bg-gradient-to-r from-rose-400 to-rose-500 rounded-r-full"
            style={{ width: `${oppWidth}%` }}
          />
        </div>
      </div>

      {/* Result indicator */}
      <div className="text-center">
        {tie ? (
          <span className="text-xs font-bold text-slate-500 uppercase">
            ⚖️ HÒA
          </span>
        ) : userWins ? (
          <span className="text-xs font-bold text-emerald-600 uppercase">
            ✅ BẠN THẮNG
          </span>
        ) : (
          <span className="text-xs font-bold text-rose-600 uppercase">
            ❌ BẠN THUA
          </span>
        )}
      </div>
    </div>
  )
}

// Component for DNA stat row
function DNAStatRow({
  icon,
  label,
  userVal,
  oppVal,
}: {
  icon: string
  label: string
  userVal: number
  oppVal: number
}) {
  const userWins = userVal > oppVal
  const tie = userVal === oppVal

  return (
    <div className="flex items-center py-2 border-b border-slate-200 last:border-0">
      <div className="flex items-center gap-2 w-1/3">
        <span className="text-sm">{icon}</span>
        <span className="text-[10px] text-slate-600 uppercase font-medium truncate">
          {label}
        </span>
      </div>
      <div className="w-1/3 flex justify-center items-center gap-3">
        <span className={`text-sm font-bold ${userWins || tie ? 'text-blue-600' : 'text-slate-400'}`}>
          {userVal}
        </span>
        <span className="text-slate-400">vs</span>
        <span className={`text-sm font-bold ${!userWins || tie ? 'text-rose-600' : 'text-slate-400'}`}>
          {oppVal}
        </span>
      </div>
      <div className="w-1/3 flex justify-end">
        {tie ? (
          <span className="text-[10px] font-bold text-slate-500">⚖️</span>
        ) : userWins ? (
          <span className="text-[10px] font-bold text-emerald-600">✅ THẮNG</span>
        ) : (
          <span className="text-[10px] font-bold text-rose-600">❌ THUA</span>
        )}
      </div>
    </div>
  )
}

function ArenaFeed() {
  const navigate = useNavigate()
  const [idx, setIdx] = useState(0)
  const [showSafetyCheck, setShowSafetyCheck] = useState(false)
  const [selectedSport, setSelectedSport] = useState('All')
  const [showFilter, setShowFilter] = useState(false)
  const [showMatchRequest, setShowMatchRequest] = useState(false)

  const { showGuidelinesModal, acceptGuidelines } = useMatchStore()
  const { unreadCount, addNotification } = useNotificationStore()

  const filteredChallengers = useMemo(() => {
    if (selectedSport === 'All') return CHALLENGERS
    return CHALLENGERS.filter((c) => c.sport === selectedSport)
  }, [selectedSport])

  const p = filteredChallengers.length > 0
    ? filteredChallengers[idx % filteredChallengers.length]
    : undefined

  const handleChallenge = () => {
    setShowMatchRequest(true)
  }

  const handleAcceptGuidelines = () => {
    acceptGuidelines()
    setShowSafetyCheck(true)
    setTimeout(() => {
      setShowSafetyCheck(false)
      navigate({ to: '/match' })
    }, 1800)
  }

  const handleNext = () => {
    if (filteredChallengers.length > 0) {
      setIdx((idx + 1) % filteredChallengers.length)
    }
  }

  if (!p) {
    return (
      <div className="flex flex-col h-full items-center justify-center bg-slate-50">
        <p className="text-slate-500 text-sm">
          Không tìm thấy đối thủ cho {selectedSport}
        </p>
        <button
          onClick={() => setSelectedSport('All')}
          className="mt-4 text-blue-600 text-xs underline"
        >
          Hiển thị tất cả
        </button>
      </div>
    )
  }

  const sportConfig = SPORT_METRICS[p.sport]
  const userSportStats = getUserSportStats(p.sport)
  const threatLevel = getThreatLevel(USER_MOCK.elo, p.elo)

  const handleSubmitMatchRequest = (data: {
    venue: string
    date: string
    time: string
    message: string
  }) => {
    const [hours, minutes] = data.time.split(':').map(Number)
    const scheduledDate = new Date(data.date)
    scheduledDate.setHours(hours, minutes, 0, 0)
    const scheduledTime = scheduledDate.getTime()

    addNotification({
      type: 'match_request',
      title: `${p.name} đã nhận lời thách đấu`,
      message: data.message || 'Đang chờ phản hồi từ đối thủ...',
      data: {
        opponentId: p.id,
        opponentName: p.name,
        opponentPhoto: p.photo,
        sport: p.sport,
        venue: data.venue,
        scheduledTime,
        message: data.message,
      },
    })

    setShowMatchRequest(false)
  }

  // Calculate win prediction
  const eloDiff = p.elo - USER_MOCK.elo
  const userWinChance = Math.max(15, Math.min(85, 50 - (eloDiff / 10)))
  const oppWinChance = 100 - userWinChance

  // Calculate DNA wins
  const dnaKeys = sportConfig.dnaStats.map((d) => d.key)
  let userDNAWins = 0
  dnaKeys.forEach((key) => {
    const userStats = userSportStats as unknown as Record<string, number> | undefined
    const oppStats = p.sportDNA as unknown as Record<string, number>
    const userVal = userStats?.[key] ?? 0
    const oppVal = oppStats[key]
    if (userVal > oppVal) userDNAWins++
  })

  return (
    <div className="flex flex-col h-full overflow-hidden bg-slate-50">
      {/* Header */}
      <header className="px-4 py-3 bg-white border-b border-slate-200 flex justify-between items-center shrink-0 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={USER_MOCK.photo}
              className="w-10 h-10 rounded-full border-2 border-blue-500 shadow-md"
            />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
              <Zap size={10} className="text-white" />
            </div>
          </div>
          <div>
            <p className="text-[9px] font-mono text-blue-600 font-bold uppercase tracking-widest">
              XP: {USER_MOCK.xp.toLocaleString()}
            </p>
            <h1 className="text-sm font-bold text-slate-900 uppercase tracking-tight">
              {USER_MOCK.name}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate({ to: '/notifications' })}
            className="relative p-2.5 rounded-xl border bg-white border-slate-200 text-slate-500 hover:bg-slate-50 transition shadow-sm"
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setShowFilter(!showFilter)}
            className={`p-2.5 rounded-xl border transition shadow-sm ${
              showFilter
                ? 'bg-blue-50 border-blue-300 text-blue-600'
                : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            <Filter size={16} />
          </button>
          <div className="flex items-center gap-1.5 bg-orange-50 border border-orange-200 px-2.5 py-1.5 rounded-xl shadow-sm">
            <Flame size={14} className="text-orange-500" />
            <span className="text-[11px] font-black text-orange-600">
              {USER_MOCK.streak}
            </span>
          </div>
        </div>
      </header>

      {/* Sport Filter */}
      {showFilter && (
        <div className="px-4 py-3 bg-white border-b border-slate-200 shrink-0">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {SPORTS.map((sport) => (
              <button
                key={sport.id}
                onClick={() => {
                  setSelectedSport(sport.id)
                  setIdx(0)
                }}
                className={`px-3 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wide whitespace-nowrap transition flex items-center gap-1.5 shadow-sm ${
                  selectedSport === sport.id
                    ? 'bg-blue-600 text-white shadow-blue-200'
                    : 'bg-slate-100 text-slate-600 border border-slate-200'
                }`}
              >
                <span>{sport.icon}</span>
                {sport.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Content - Scrollable */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Sport Badge */}
        <div className="px-4 pt-4 pb-2">
          <div className="flex items-center justify-center gap-2">
            <span className="text-2xl">{sportConfig.icon}</span>
            <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">
              {sportConfig.name} • RANKED
            </span>
          </div>
        </div>

        {/* Challenger Found Banner */}
        <div className="px-4 py-2">
          <div className="text-center">
            <span className="text-orange-600 text-xs font-bold uppercase tracking-widest animate-pulse">
              🔥🔥🔥 ĐỐI THỦ XUẤT HIỆN 🔥🔥🔥
            </span>
          </div>
        </div>

        {/* VS Avatar Section */}
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            {/* User Avatar */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl" />
                <img
                  src={USER_MOCK.photo}
                  className="relative w-24 h-24 rounded-full border-4 border-blue-500 object-cover shadow-lg shadow-blue-500/20"
                />
              </div>
              <h3 className="mt-2 text-sm font-bold text-slate-800 uppercase tracking-tight">
                {USER_MOCK.name}
              </h3>
              <p className="text-[10px] text-slate-500 uppercase">
                {USER_MOCK.rank}
              </p>
              <div className="mt-1 flex items-center gap-1 bg-blue-50 border border-blue-300 px-2 py-0.5 rounded-full">
                <Zap size={10} className="text-blue-600" />
                <span className="text-[10px] font-bold text-blue-600">
                  {USER_MOCK.elo} ELO
                </span>
              </div>
            </div>

            {/* VS Badge */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-amber-500/20 blur-2xl" />
                <div className="relative bg-gradient-to-br from-amber-400 to-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/20 rotate-3">
                  <span className="text-white font-black text-xl">VS</span>
                </div>
              </div>
              <div className="mt-3 flex items-center">
                <Swords size={14} className="text-amber-500" />
              </div>
            </div>

            {/* Opponent Avatar */}
            <div
              className="flex flex-col items-center cursor-pointer"
              onClick={() =>
                navigate({ to: '/profile/$id', params: { id: String(p.id) } })
              }
            >
              <div className="relative">
                <div className="absolute inset-0 bg-rose-500/20 rounded-full blur-xl" />
                <img
                  src={p.photo}
                  className="relative w-24 h-24 rounded-full border-4 border-rose-500 object-cover shadow-lg shadow-rose-500/20"
                />
                {p.verified && (
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white">
                    <ShieldCheck size={12} className="text-white" />
                  </div>
                )}
              </div>
              <h3 className="mt-2 text-sm font-bold text-slate-800 uppercase tracking-tight flex items-center gap-1">
                {p.name}
                <ChevronRight size={14} className="text-slate-400" />
              </h3>
              <p className="text-[10px] text-slate-500 uppercase">{p.rank}</p>
              <div className="mt-1 flex items-center gap-1 bg-rose-50 border border-rose-300 px-2 py-0.5 rounded-full">
                <Flame size={10} className="text-rose-600" />
                <span className="text-[10px] font-bold text-rose-600">
                  {p.elo} ELO
                </span>
              </div>
            </div>
          </div>

          {/* Threat Level */}
          <div className="mt-4 flex justify-center">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full border ${threatLevel.bgColor}`}
            >
              <AlertTriangle size={14} className={threatLevel.color} />
              <span
                className={`text-[10px] font-bold uppercase tracking-wider ${threatLevel.color}`}
              >
                Mức độ nguy hiểm: {threatLevel.level}
              </span>
            </div>
          </div>
        </div>

        {/* Primary Stats Comparison */}
        <div className="px-4 py-4">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={16} className="text-amber-500" />
            <h3 className="text-xs font-bold text-slate-600 uppercase tracking-widest">
              Thông số đối đầu
            </h3>
          </div>

          <div className="space-y-3">
            {sportConfig.primaryStats.map((stat) => {
              const userStats = userSportStats as unknown as Record<string, number> | undefined
              const oppStats = p.sportStats as unknown as Record<string, number>
              const userVal =
                stat.key === 'stamina'
                  ? USER_MOCK.stamina ?? 80
                  : userStats?.[stat.key] ?? 0
              const oppVal =
                stat.key === 'stamina' ? p.stamina : oppStats[stat.key]

              return (
                <StatComparison
                  key={stat.key}
                  icon={stat.icon}
                  label={stat.label}
                  userVal={userVal}
                  oppVal={oppVal}
                  unit={stat.unit}
                  max={stat.max}
                />
              )
            })}
          </div>
        </div>

        {/* DNA Skills Showdown */}
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-lg">💀</span>
              <h3 className="text-xs font-bold text-slate-600 uppercase tracking-widest">
                Kỹ năng đối đầu
              </h3>
            </div>
            <div
              className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${
                userDNAWins >= 3
                  ? 'bg-emerald-50 text-emerald-600 border border-emerald-300'
                  : userDNAWins >= 2
                    ? 'bg-amber-50 text-amber-600 border border-amber-300'
                    : 'bg-rose-50 text-rose-600 border border-rose-300'
              }`}
            >
              Bạn thắng {userDNAWins}/5 chỉ số
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            {sportConfig.dnaStats.map((dnaStat) => {
              const userStats = userSportStats as unknown as Record<string, number> | undefined
              const oppStats = p.sportDNA as unknown as Record<string, number>
              const userVal = userStats?.[dnaStat.key] ?? 0
              const oppVal = oppStats[dnaStat.key]

              return (
                <DNAStatRow
                  key={dnaStat.key}
                  icon={dnaStat.icon}
                  label={dnaStat.label}
                  userVal={userVal}
                  oppVal={oppVal}
                />
              )
            })}
          </div>
        </div>

        {/* Win Prediction */}
        <div className="px-4 py-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg">🏆</span>
            <h3 className="text-xs font-bold text-slate-600 uppercase tracking-widest">
              Dự đoán chiến thắng
            </h3>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="text-center">
                <span className="text-2xl font-black text-blue-600">
                  {Math.round(userWinChance)}%
                </span>
                <p className="text-[10px] text-slate-500 uppercase mt-1">
                  {userWinChance < 50 ? 'Cửa dưới' : 'Cửa trên'}
                </p>
              </div>
              <span className="text-slate-400 text-xs font-bold">VS</span>
              <div className="text-center">
                <span className="text-2xl font-black text-rose-600">
                  {Math.round(oppWinChance)}%
                </span>
                <p className="text-[10px] text-slate-500 uppercase mt-1">
                  {oppWinChance < 50 ? 'Cửa dưới' : 'Cửa trên'}
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden flex">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-400"
                style={{ width: `${userWinChance}%` }}
              />
              <div
                className="h-full bg-gradient-to-r from-rose-400 to-rose-500"
                style={{ width: `${oppWinChance}%` }}
              />
            </div>

            <div className="flex justify-between mt-2">
              <span className="text-[10px] text-blue-600 font-bold uppercase">
                ⚡ {USER_MOCK.name}
              </span>
              <span className="text-[10px] text-rose-600 font-bold uppercase">
                🔥 {p.name}
              </span>
            </div>
          </div>
        </div>

        {/* AI Strategy */}
        <div className="px-4 py-4 pb-6">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={16} className="text-blue-500" />
            <h3 className="text-xs font-bold text-slate-600 uppercase tracking-widest">
              Chiến thuật AI
            </h3>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-slate-50 border border-blue-200 rounded-xl p-4 shadow-sm">
            <p className="text-sm text-slate-700 leading-relaxed italic">
              "{p.insight}"
            </p>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <footer className="px-4 py-4 flex gap-3 shrink-0 bg-white/90 backdrop-blur-sm border-t border-slate-200 shadow-lg shadow-slate-200/50">
        <button
          onClick={(e) => {
            e.stopPropagation()
            handleNext()
          }}
          className="w-14 h-14 rounded-xl bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-500 active:scale-90 transition hover:bg-slate-200"
        >
          <XCircle size={26} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation()
            handleChallenge()
          }}
          className="flex-1 h-14 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-rose-500/20 active:scale-95 transition text-sm hover:from-orange-600 hover:to-rose-600 animate-pulse"
        >
          <Swords size={20} />
          <span>Chấp nhận thách đấu</span>
        </button>
      </footer>

      {/* Match Request Modal */}
      <MatchRequestModal
        open={showMatchRequest}
        onClose={() => setShowMatchRequest(false)}
        onSubmit={handleSubmitMatchRequest}
        opponent={p}
      />

      {/* Guidelines Modal */}
      <GuidelinesModal
        open={showGuidelinesModal}
        onAccept={handleAcceptGuidelines}
      />

      {/* Safety Check Modal */}
      {showSafetyCheck && (
        <div className="absolute inset-0 z-100 bg-white/95 backdrop-blur-xl flex items-center justify-center p-8 text-center animate-in fade-in duration-300">
          <div>
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-blue-500 shadow-lg shadow-blue-500/20">
              <ShieldCheck size={36} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-black italic uppercase text-slate-800">
              KIỂM TRA AN TOÀN
            </h3>
            <p className="text-slate-500 text-[11px] mt-2 font-mono uppercase tracking-wider">
              Đang khởi tạo giao thức...
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
