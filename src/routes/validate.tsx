import { createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye,
  Handshake,
  Hourglass,
  MessageSquare,
  ShieldAlert,
  ShieldPlus,
  Star,
  ToggleLeft,
  ToggleRight,
  Trophy,
  UserCheck,
  XCircle,
} from 'lucide-react'
import { useEffect, useState } from 'react'

import type { DeclaredWinner, DisputeReason, TrustCriteria } from '@/lib/data'
import { CHALLENGERS, USER_MOCK } from '@/lib/data'
import { getIncidentLabel } from '@/lib/guidelines'
import { useMatchStore } from '@/stores/matchStore'
import { ImageUpload } from '@/components/ui/ImageUpload'
import { IncidentReportModal } from '@/components/modals/IncidentReportModal'

export const Route = createFileRoute('/validate')({
  component: ValidationView,
})

// Dispute reason labels
const DISPUTE_REASONS: Array<{ value: DisputeReason; label: string }> = [
  { value: 'incorrect_result', label: 'Kết quả không chính xác' },
  { value: 'match_not_played', label: 'Trận đấu không diễn ra' },
  { value: 'other', label: 'Lý do khác' },
]

function ValidationView() {
  const navigate = useNavigate()

  // Demo toggle: switch between requester and opponent view
  const [isRequester, setIsRequester] = useState(true)

  // Common state
  const [stars, setStars] = useState(0)
  const [review, setReview] = useState('')
  const [images, setImages] = useState<Array<string>>([])
  const [criteria, setCriteria] = useState<TrustCriteria>({
    identity: true,
    skill: true,
    safety: true,
    punctuality: false,
  })

  // Requester-specific state
  const [declaredWinner, setDeclaredWinner] = useState<DeclaredWinner | null>(null)

  // Opponent-specific state
  const [responseMode, setResponseMode] = useState<'none' | 'confirm' | 'dispute'>('none')
  const [disputeReason, setDisputeReason] = useState<DisputeReason>('incorrect_result')
  const [disputeDescription, setDisputeDescription] = useState('')
  const [disputeImages, setDisputeImages] = useState<Array<string>>([])

  // Countdown for dispute window
  const [remainingTime, setRemainingTime] = useState(0)

  const {
    currentMatch,
    showIncidentModal,
    submitRequesterResult,
    confirmOpponentResult,
    disputeResult,
    clearMatch,
    reportIncident,
    setShowIncidentModal,
    getRemainingDisputeTime,
  } = useMatchStore()

  const opponent = currentMatch
    ? CHALLENGERS.find((c) => c.id === currentMatch.opponentId)
    : null

  // Update countdown every second
  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime(getRemainingDisputeTime())
    }, 1000)
    return () => clearInterval(interval)
  }, [getRemainingDisputeTime])

  const toggle = (key: keyof TrustCriteria) =>
    setCriteria((prev) => ({ ...prev, [key]: !prev[key] }))

  // Format remaining time as HH:MM:SS
  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000)
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  // Requester submits result
  const handleRequesterSubmit = () => {
    if (!declaredWinner) return
    submitRequesterResult({
      declaredWinner,
      stars,
      trustCriteria: criteria,
      review,
      images,
    })
  }

  // Opponent confirms result
  const handleOpponentConfirm = () => {
    confirmOpponentResult({
      declaredWinner: currentMatch?.requesterReport?.declaredWinner || 'draw',
      stars,
      trustCriteria: criteria,
      review,
      images,
    })
    navigate({ to: '/arena' })
  }

  // Opponent disputes result
  const handleOpponentDispute = () => {
    if (!disputeDescription.trim()) return
    disputeResult(disputeReason, disputeDescription, disputeImages)
  }

  const handleReportIncident = (
    type: 'no_show' | 'misconduct' | 'safety_issue',
    description: string
  ) => {
    reportIncident(type, description, isRequester ? 'requester' : 'opponent')
  }

  // Get result display text based on declared winner
  const getResultText = (winner: DeclaredWinner, perspective: 'requester' | 'opponent') => {
    if (winner === 'draw') return 'Hòa'
    if (perspective === 'requester') {
      return winner === 'requester' ? 'Người thách đấu thắng' : 'Đối thủ thắng'
    } else {
      return winner === 'requester' ? 'Đối thủ thắng' : 'Bạn thắng'
    }
  }

  // Determine current view state
  const getViewState = () => {
    if (!currentMatch) return 'no_match'

    const { resultStatus } = currentMatch

    if (isRequester) {
      // Requester views
      if (resultStatus === 'pending_report') return 'requester_report'
      if (resultStatus === 'pending_confirmation') return 'requester_waiting'
      if (resultStatus === 'confirmed') return 'result_confirmed'
      if (resultStatus === 'disputed') return 'result_disputed'
    } else {
      // Opponent views
      if (resultStatus === 'pending_report') return 'opponent_waiting'
      if (resultStatus === 'pending_confirmation') return 'opponent_respond'
      if (resultStatus === 'confirmed') return 'result_confirmed'
      if (resultStatus === 'disputed') return 'result_disputed'
    }

    return 'no_match'
  }

  const viewState = getViewState()

  // ============================================
  // RENDER: No Match
  // ============================================
  if (viewState === 'no_match') {
    return (
      <div className="p-5 h-full flex flex-col items-center justify-center bg-slate-50">
        <ShieldAlert size={48} className="text-slate-300 mb-4" />
        <p className="text-slate-500 text-center">Không có trận đấu nào để báo cáo</p>
        <button
          onClick={() => navigate({ to: '/arena' })}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-xl font-medium"
        >
          Về trang chính
        </button>
      </div>
    )
  }

  return (
    <div className="p-5 h-full flex flex-col bg-slate-50 animate-in zoom-in duration-300">
      {/* Demo Toggle - Switch between Requester/Opponent view */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 flex items-center justify-between">
        <span className="text-xs text-amber-700 font-medium">Demo: Chế độ xem</span>
        <button
          onClick={() => setIsRequester(!isRequester)}
          className="flex items-center gap-2 text-sm font-semibold text-amber-800"
        >
          {isRequester ? (
            <>
              <ToggleRight size={24} className="text-blue-600" />
              <span>Người thách đấu</span>
            </>
          ) : (
            <>
              <ToggleLeft size={24} className="text-emerald-600" />
              <span>Đối thủ</span>
            </>
          )}
        </button>
      </div>

      {/* ============================================ */}
      {/* STATE: Requester Reports Result */}
      {/* ============================================ */}
      {viewState === 'requester_report' && (
        <>
          {/* Header */}
          <div className="text-center mb-5">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg shadow-blue-200">
              <ShieldPlus size={32} className="text-white" />
            </div>
            <h2 className="text-xl font-black italic uppercase leading-none text-slate-900">
              Báo cáo kết quả
            </h2>
            <p className="text-slate-500 text-sm mt-1 italic">
              Trận đấu với {opponent?.name || 'Đối thủ'}
            </p>
          </div>

          {/* Main Content */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5 overflow-y-auto no-scrollbar flex-1 shadow-sm">
            {/* Result Selection */}
            <div className="space-y-3">
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-semibold text-center">
                Kết quả trận đấu
              </p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setDeclaredWinner('requester')}
                  className={`py-4 rounded-xl flex flex-col items-center gap-1.5 transition-all ${
                    declaredWinner === 'requester'
                      ? 'bg-emerald-50 border-2 border-emerald-500 text-emerald-700'
                      : 'bg-slate-50 border border-slate-200 text-slate-600'
                  }`}
                >
                  <Trophy size={24} className={declaredWinner === 'requester' ? 'text-emerald-500' : ''} />
                  <span className="text-xs font-semibold">Tôi thắng</span>
                </button>
                <button
                  onClick={() => setDeclaredWinner('draw')}
                  className={`py-4 rounded-xl flex flex-col items-center gap-1.5 transition-all ${
                    declaredWinner === 'draw'
                      ? 'bg-amber-50 border-2 border-amber-500 text-amber-700'
                      : 'bg-slate-50 border border-slate-200 text-slate-600'
                  }`}
                >
                  <Handshake size={24} className={declaredWinner === 'draw' ? 'text-amber-500' : ''} />
                  <span className="text-xs font-semibold">Hòa</span>
                </button>
                <button
                  onClick={() => setDeclaredWinner('opponent')}
                  className={`py-4 rounded-xl flex flex-col items-center gap-1.5 transition-all ${
                    declaredWinner === 'opponent'
                      ? 'bg-red-50 border-2 border-red-500 text-red-700'
                      : 'bg-slate-50 border border-slate-200 text-slate-600'
                  }`}
                >
                  <XCircle size={24} className={declaredWinner === 'opponent' ? 'text-red-500' : ''} />
                  <span className="text-xs font-semibold">Tôi thua</span>
                </button>
              </div>
            </div>

            {/* Image Upload */}
            <div className="pt-4 border-t border-slate-100">
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest mb-3 text-center">
                Hình ảnh trận đấu
              </p>
              <ImageUpload
                images={images}
                onChange={setImages}
                maxImages={3}
                note="Hình ảnh có thể được sử dụng để xác minh kết quả nếu có tranh chấp"
              />
            </div>

            {/* Star Rating */}
            <div className="text-center border-t border-slate-100 pt-5">
              <p className="text-[10px] font-mono text-slate-500 uppercase mb-3 tracking-widest font-semibold">
                Đánh giá đối thủ
              </p>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    onClick={() => setStars(s)}
                    fill={s <= stars ? '#f59e0b' : 'none'}
                    color={s <= stars ? '#f59e0b' : '#cbd5e1'}
                    size={32}
                    className="cursor-pointer transition-transform active:scale-90 hover:scale-110"
                  />
                ))}
              </div>
            </div>

            {/* Trust Verification */}
            <div className="space-y-2">
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest mb-3 text-center">
                Xác minh độ tin cậy
              </p>
              <button
                onClick={() => toggle('identity')}
                className={`w-full py-3.5 rounded-xl text-sm font-medium px-4 flex justify-between items-center transition-all shadow-sm ${criteria.identity ? 'bg-blue-50 border-2 border-blue-500 text-blue-700' : 'bg-slate-50 border border-slate-200 text-slate-600'}`}
              >
                <div className="flex items-center gap-2.5">
                  <UserCheck size={18} /> <span>Đúng danh tính</span>
                </div>
                {criteria.identity && <CheckCircle2 size={18} className="text-blue-600" />}
              </button>
              <button
                onClick={() => toggle('skill')}
                className={`w-full py-3.5 rounded-xl text-sm font-medium px-4 flex justify-between items-center transition-all shadow-sm ${criteria.skill ? 'bg-blue-50 border-2 border-blue-500 text-blue-700' : 'bg-slate-50 border border-slate-200 text-slate-600'}`}
              >
                <div className="flex items-center gap-2.5">
                  <Activity size={18} /> <span>Trình độ đúng</span>
                </div>
                {criteria.skill && <CheckCircle2 size={18} className="text-blue-600" />}
              </button>
              <button
                onClick={() => toggle('safety')}
                className={`w-full py-3.5 rounded-xl text-sm font-medium px-4 flex justify-between items-center transition-all shadow-sm ${criteria.safety ? 'bg-blue-50 border-2 border-blue-500 text-blue-700' : 'bg-slate-50 border border-slate-200 text-slate-600'}`}
              >
                <div className="flex items-center gap-2.5">
                  <ShieldAlert size={18} /> <span>Thi đấu fair play</span>
                </div>
                {criteria.safety && <CheckCircle2 size={18} className="text-blue-600" />}
              </button>
            </div>

            {/* Incident Reports */}
            {currentMatch && currentMatch.incidents.length > 0 && (
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle size={16} className="text-amber-500" />
                    <p className="text-[10px] text-amber-600 font-semibold uppercase tracking-widest">
                      Sự cố đã báo cáo ({currentMatch.incidents.length})
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  {currentMatch.incidents.map((incident) => (
                    <div
                      key={incident.id}
                      className="bg-amber-50 border border-amber-200 rounded-xl p-3 shadow-sm"
                    >
                      <p className="text-sm font-semibold text-amber-700">
                        {getIncidentLabel(incident.type)}
                      </p>
                      {incident.description && (
                        <p className="text-xs text-slate-600 mt-1">{incident.description}</p>
                      )}
                      <p className="text-[9px] text-slate-400 mt-1 font-mono">
                        {new Date(incident.timestamp).toLocaleTimeString('vi-VN')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Report Incident Button */}
            <button
              onClick={() => setShowIncidentModal(true)}
              className="w-full py-3.5 rounded-xl text-sm font-medium px-4 flex items-center justify-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 transition-all hover:bg-amber-100 shadow-sm"
            >
              <AlertTriangle size={18} />
              <span>Báo cáo sự cố</span>
            </button>

            {/* Review Textarea */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare size={16} className="text-slate-500" />
                <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest">
                  Nhận xét về đối thủ
                </p>
              </div>
              <textarea
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Chia sẻ trải nghiệm thi đấu của bạn..."
                className="w-full h-24 bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 placeholder-slate-400 resize-none focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition shadow-sm"
              />
              <p className="text-[9px] text-slate-400 mt-1 text-right font-mono">
                {review.length}/200 ký tự
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="pt-4 shrink-0">
            <button
              onClick={handleRequesterSubmit}
              disabled={!declaredWinner}
              className={`w-full h-14 rounded-xl font-black italic tracking-wider shadow-lg active:scale-95 transition text-sm ${
                declaredWinner
                  ? 'bg-blue-600 text-white shadow-blue-200 hover:bg-blue-700'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
              }`}
            >
              GỬI BÁO CÁO
            </button>
            <p className="text-[10px] text-slate-400 text-center mt-2 italic">
              Đối thủ sẽ có 24 giờ để xác nhận hoặc phản đối
            </p>
          </div>
        </>
      )}

      {/* ============================================ */}
      {/* STATE: Requester Waiting for Opponent */}
      {/* ============================================ */}
      {viewState === 'requester_waiting' && (
        <>
          <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Hourglass size={40} className="text-blue-600 animate-pulse" />
            </div>
            <h2 className="text-xl font-black italic uppercase text-slate-900 mb-2">
              Đang chờ xác nhận
            </h2>
            <p className="text-slate-500 text-sm mb-6">
              Đối thủ có 24 giờ để xác nhận hoặc phản đối kết quả
            </p>

            {/* Countdown */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 w-full max-w-xs shadow-sm mb-6">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-2">Thời gian còn lại</p>
              <p className="text-3xl font-mono font-bold text-blue-600">{formatTime(remainingTime)}</p>
            </div>

            {/* Result Summary */}
            {currentMatch?.requesterReport && (
              <div className="bg-white border border-slate-200 rounded-2xl p-4 w-full shadow-sm">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-3">Kết quả đã báo cáo</p>
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold ${
                  currentMatch.requesterReport.declaredWinner === 'requester'
                    ? 'bg-emerald-50 text-emerald-700'
                    : currentMatch.requesterReport.declaredWinner === 'draw'
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-red-50 text-red-700'
                }`}>
                  {currentMatch.requesterReport.declaredWinner === 'requester' && <Trophy size={18} />}
                  {currentMatch.requesterReport.declaredWinner === 'draw' && <Handshake size={18} />}
                  {currentMatch.requesterReport.declaredWinner === 'opponent' && <XCircle size={18} />}
                  <span>{getResultText(currentMatch.requesterReport.declaredWinner, 'requester')}</span>
                </div>
              </div>
            )}

            <p className="text-xs text-slate-400 mt-6 italic">
              Nếu không có phản hồi sau 24h, kết quả sẽ tự động được xác nhận
            </p>
          </div>

          <div className="pt-4 shrink-0">
            <button
              onClick={() => navigate({ to: '/arena' })}
              className="w-full h-14 rounded-xl bg-slate-200 text-slate-700 font-semibold"
            >
              Về trang chính
            </button>
          </div>
        </>
      )}

      {/* ============================================ */}
      {/* STATE: Opponent Waiting for Requester */}
      {/* ============================================ */}
      {viewState === 'opponent_waiting' && (
        <>
          <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <Clock size={40} className="text-slate-400" />
            </div>
            <h2 className="text-xl font-black italic uppercase text-slate-900 mb-2">
              Chờ báo cáo kết quả
            </h2>
            <p className="text-slate-500 text-sm mb-6">
              {USER_MOCK.name} sẽ báo cáo kết quả trận đấu
            </p>
            <p className="text-xs text-slate-400 italic">
              Bạn sẽ nhận thông báo khi kết quả được báo cáo
            </p>
          </div>

          <div className="pt-4 shrink-0 space-y-3">
            <button
              onClick={() => setShowIncidentModal(true)}
              className="w-full py-3.5 rounded-xl text-sm font-medium px-4 flex items-center justify-center gap-2 bg-amber-50 border border-amber-200 text-amber-700"
            >
              <AlertTriangle size={18} />
              <span>Báo cáo sự cố</span>
            </button>
            <button
              onClick={() => navigate({ to: '/arena' })}
              className="w-full h-14 rounded-xl bg-slate-200 text-slate-700 font-semibold"
            >
              Về trang chính
            </button>
          </div>
        </>
      )}

      {/* ============================================ */}
      {/* STATE: Opponent Responds (Confirm/Dispute) */}
      {/* ============================================ */}
      {viewState === 'opponent_respond' && (
        <>
          {/* Header */}
          <div className="text-center mb-5">
            <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-200">
              <Eye size={32} className="text-white" />
            </div>
            <h2 className="text-xl font-black italic uppercase leading-none text-slate-900">
              Xác nhận kết quả
            </h2>
            <p className="text-slate-500 text-sm mt-1 italic">
              Trận đấu với {USER_MOCK.name}
            </p>
          </div>

          {/* Main Content */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5 overflow-y-auto no-scrollbar flex-1 shadow-sm">
            {/* Reported Result */}
            {currentMatch?.requesterReport && (
              <div className="text-center pb-4 border-b border-slate-100">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-3">Kết quả được báo cáo</p>
                <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base font-bold ${
                  currentMatch.requesterReport.declaredWinner === 'requester'
                    ? 'bg-red-50 text-red-700 border-2 border-red-200'
                    : currentMatch.requesterReport.declaredWinner === 'draw'
                    ? 'bg-amber-50 text-amber-700 border-2 border-amber-200'
                    : 'bg-emerald-50 text-emerald-700 border-2 border-emerald-200'
                }`}>
                  {currentMatch.requesterReport.declaredWinner === 'requester' && <XCircle size={20} />}
                  {currentMatch.requesterReport.declaredWinner === 'draw' && <Handshake size={20} />}
                  {currentMatch.requesterReport.declaredWinner === 'opponent' && <Trophy size={20} />}
                  <span>{getResultText(currentMatch.requesterReport.declaredWinner, 'opponent')}</span>
                </div>

                {/* Countdown */}
                <div className="mt-3 flex items-center justify-center gap-2 text-sm text-slate-500">
                  <Clock size={14} />
                  <span>Còn {formatTime(remainingTime)} để phản hồi</span>
                </div>
              </div>
            )}

            {/* Requester's Evidence */}
            {currentMatch?.requesterReport?.images && currentMatch.requesterReport.images.length > 0 && (
              <div className="pb-4 border-b border-slate-100">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-3 text-center">Hình ảnh từ đối thủ</p>
                <div className="grid grid-cols-3 gap-2">
                  {currentMatch.requesterReport.images.map((img, index) => (
                    <div key={index} className="aspect-square rounded-xl overflow-hidden bg-slate-100">
                      <img src={img} alt={`Evidence ${index + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Response Mode Selection */}
            {responseMode === 'none' && (
              <div className="space-y-3">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-3 text-center">Phản hồi của bạn</p>
                <button
                  onClick={() => setResponseMode('confirm')}
                  className="w-full py-4 rounded-xl bg-emerald-50 border-2 border-emerald-500 text-emerald-700 font-bold flex items-center justify-center gap-2 hover:bg-emerald-100 transition"
                >
                  <CheckCircle2 size={20} />
                  <span>XÁC NHẬN KẾT QUẢ</span>
                </button>
                <button
                  onClick={() => setResponseMode('dispute')}
                  className="w-full py-4 rounded-xl bg-amber-50 border-2 border-amber-500 text-amber-700 font-bold flex items-center justify-center gap-2 hover:bg-amber-100 transition"
                >
                  <XCircle size={20} />
                  <span>PHẢN ĐỐI KẾT QUẢ</span>
                </button>
              </div>
            )}

            {/* Confirm Mode: Show rating form */}
            {responseMode === 'confirm' && (
              <>
                {/* Image Upload */}
                <div>
                  <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest mb-3 text-center">
                    Hình ảnh trận đấu (tùy chọn)
                  </p>
                  <ImageUpload
                    images={images}
                    onChange={setImages}
                    maxImages={3}
                    note="Hình ảnh có thể được sử dụng để xác minh kết quả nếu có tranh chấp"
                  />
                </div>

                {/* Star Rating */}
                <div className="text-center border-t border-slate-100 pt-5">
                  <p className="text-[10px] font-mono text-slate-500 uppercase mb-3 tracking-widest font-semibold">
                    Đánh giá đối thủ
                  </p>
                  <div className="flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        onClick={() => setStars(s)}
                        fill={s <= stars ? '#f59e0b' : 'none'}
                        color={s <= stars ? '#f59e0b' : '#cbd5e1'}
                        size={32}
                        className="cursor-pointer transition-transform active:scale-90 hover:scale-110"
                      />
                    ))}
                  </div>
                </div>

                {/* Trust Verification */}
                <div className="space-y-2">
                  <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest mb-3 text-center">
                    Xác minh độ tin cậy
                  </p>
                  <button
                    onClick={() => toggle('identity')}
                    className={`w-full py-3.5 rounded-xl text-sm font-medium px-4 flex justify-between items-center transition-all shadow-sm ${criteria.identity ? 'bg-blue-50 border-2 border-blue-500 text-blue-700' : 'bg-slate-50 border border-slate-200 text-slate-600'}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <UserCheck size={18} /> <span>Đúng danh tính</span>
                    </div>
                    {criteria.identity && <CheckCircle2 size={18} className="text-blue-600" />}
                  </button>
                  <button
                    onClick={() => toggle('skill')}
                    className={`w-full py-3.5 rounded-xl text-sm font-medium px-4 flex justify-between items-center transition-all shadow-sm ${criteria.skill ? 'bg-blue-50 border-2 border-blue-500 text-blue-700' : 'bg-slate-50 border border-slate-200 text-slate-600'}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Activity size={18} /> <span>Trình độ đúng</span>
                    </div>
                    {criteria.skill && <CheckCircle2 size={18} className="text-blue-600" />}
                  </button>
                  <button
                    onClick={() => toggle('safety')}
                    className={`w-full py-3.5 rounded-xl text-sm font-medium px-4 flex justify-between items-center transition-all shadow-sm ${criteria.safety ? 'bg-blue-50 border-2 border-blue-500 text-blue-700' : 'bg-slate-50 border border-slate-200 text-slate-600'}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <ShieldAlert size={18} /> <span>Thi đấu fair play</span>
                    </div>
                    {criteria.safety && <CheckCircle2 size={18} className="text-blue-600" />}
                  </button>
                </div>

                {/* Review */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare size={16} className="text-slate-500" />
                    <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest">
                      Nhận xét về đối thủ
                    </p>
                  </div>
                  <textarea
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Chia sẻ trải nghiệm thi đấu của bạn..."
                    className="w-full h-24 bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 placeholder-slate-400 resize-none focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition shadow-sm"
                  />
                </div>

                {/* Back button */}
                <button
                  onClick={() => setResponseMode('none')}
                  className="w-full py-3 rounded-xl text-sm text-slate-500 hover:text-slate-700"
                >
                  ← Quay lại
                </button>
              </>
            )}

            {/* Dispute Mode: Show dispute form */}
            {responseMode === 'dispute' && (
              <>
                {/* Warning */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2">
                  <AlertTriangle size={18} className="text-amber-500 mt-0.5 shrink-0" />
                  <p className="text-xs text-amber-700">
                    <strong>Lưu ý:</strong> Bạn chỉ có thể phản đối một lần. Trận đấu sẽ được admin xem xét và quyết định.
                  </p>
                </div>

                {/* Dispute Reason */}
                <div>
                  <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest mb-3">
                    Lý do phản đối
                  </p>
                  <div className="space-y-2">
                    {DISPUTE_REASONS.map((reason) => (
                      <button
                        key={reason.value}
                        onClick={() => setDisputeReason(reason.value)}
                        className={`w-full py-3 rounded-xl text-sm font-medium px-4 flex justify-between items-center transition-all ${
                          disputeReason === reason.value
                            ? 'bg-amber-50 border-2 border-amber-500 text-amber-700'
                            : 'bg-slate-50 border border-slate-200 text-slate-600'
                        }`}
                      >
                        <span>{reason.label}</span>
                        {disputeReason === reason.value && <CheckCircle2 size={18} className="text-amber-600" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dispute Description */}
                <div>
                  <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest mb-2">
                    Mô tả chi tiết *
                  </p>
                  <textarea
                    value={disputeDescription}
                    onChange={(e) => setDisputeDescription(e.target.value)}
                    placeholder="Mô tả lý do bạn phản đối kết quả này..."
                    className="w-full h-24 bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 placeholder-slate-400 resize-none focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition shadow-sm"
                  />
                </div>

                {/* Dispute Evidence */}
                <div>
                  <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest mb-3">
                    Hình ảnh chứng minh
                  </p>
                  <ImageUpload
                    images={disputeImages}
                    onChange={setDisputeImages}
                    maxImages={3}
                    note="Hình ảnh sẽ giúp admin xác minh và đưa ra quyết định chính xác"
                  />
                </div>

                {/* Back button */}
                <button
                  onClick={() => setResponseMode('none')}
                  className="w-full py-3 rounded-xl text-sm text-slate-500 hover:text-slate-700"
                >
                  ← Quay lại
                </button>
              </>
            )}
          </div>

          {/* Footer */}
          {responseMode === 'confirm' && (
            <div className="pt-4 shrink-0">
              <button
                onClick={handleOpponentConfirm}
                className="w-full h-14 rounded-xl bg-emerald-600 text-white font-black italic tracking-wider shadow-lg shadow-emerald-200 active:scale-95 transition text-sm hover:bg-emerald-700"
              >
                XÁC NHẬN & GỬI ĐÁNH GIÁ
              </button>
            </div>
          )}

          {responseMode === 'dispute' && (
            <div className="pt-4 shrink-0">
              <button
                onClick={handleOpponentDispute}
                disabled={!disputeDescription.trim()}
                className={`w-full h-14 rounded-xl font-black italic tracking-wider shadow-lg active:scale-95 transition text-sm ${
                  disputeDescription.trim()
                    ? 'bg-amber-600 text-white shadow-amber-200 hover:bg-amber-700'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                }`}
              >
                GỬI PHẢN ĐỐI
              </button>
            </div>
          )}
        </>
      )}

      {/* ============================================ */}
      {/* STATE: Result Confirmed */}
      {/* ============================================ */}
      {viewState === 'result_confirmed' && (
        <>
          <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 size={40} className="text-emerald-600" />
            </div>
            <h2 className="text-xl font-black italic uppercase text-slate-900 mb-2">
              Kết quả đã xác nhận
            </h2>
            <p className="text-slate-500 text-sm mb-6">
              Trận đấu đã được hoàn tất
            </p>

            {currentMatch?.requesterReport && (
              <div className="bg-white border border-slate-200 rounded-2xl p-4 w-full shadow-sm">
                <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base font-bold ${
                  currentMatch.requesterReport.declaredWinner === 'requester'
                    ? 'bg-emerald-50 text-emerald-700'
                    : currentMatch.requesterReport.declaredWinner === 'draw'
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-red-50 text-red-700'
                }`}>
                  {currentMatch.requesterReport.declaredWinner === 'requester' && <Trophy size={20} />}
                  {currentMatch.requesterReport.declaredWinner === 'draw' && <Handshake size={20} />}
                  {currentMatch.requesterReport.declaredWinner === 'opponent' && <XCircle size={20} />}
                  <span>
                    {isRequester
                      ? getResultText(currentMatch.requesterReport.declaredWinner, 'requester')
                      : getResultText(currentMatch.requesterReport.declaredWinner, 'opponent')}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 shrink-0">
            <button
              onClick={() => {
                clearMatch()
                navigate({ to: '/arena' })
              }}
              className="w-full h-14 rounded-xl bg-blue-600 text-white font-black italic tracking-wider shadow-lg shadow-blue-200 active:scale-95 transition text-sm"
            >
              VỀ TRANG CHÍNH
            </button>
          </div>
        </>
      )}

      {/* ============================================ */}
      {/* STATE: Result Disputed */}
      {/* ============================================ */}
      {viewState === 'result_disputed' && (
        <>
          <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
            <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mb-4">
              <Hourglass size={40} className="text-amber-600" />
            </div>
            <h2 className="text-xl font-black italic uppercase text-slate-900 mb-2">
              Đang chờ xem xét
            </h2>
            <p className="text-slate-500 text-sm mb-6">
              Kết quả trận đấu đang được admin xem xét
            </p>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 w-full">
              <p className="text-sm text-amber-700">
                Admin sẽ xem xét bằng chứng từ cả hai bên và đưa ra quyết định trong vòng 48 giờ.
              </p>
            </div>

            {/* Show evidence from both sides */}
            {currentMatch && (currentMatch.requesterReport?.images.length || currentMatch.dispute?.images.length) ? (
              <div className="mt-4 w-full">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-3">Bằng chứng đã gửi</p>
                <div className="grid grid-cols-6 gap-1">
                  {currentMatch.requesterReport?.images.map((img, i) => (
                    <div key={`req-${i}`} className="aspect-square rounded-lg overflow-hidden">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  {currentMatch.dispute?.images.map((img, i) => (
                    <div key={`dis-${i}`} className="aspect-square rounded-lg overflow-hidden">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <div className="pt-4 shrink-0">
            <button
              onClick={() => navigate({ to: '/arena' })}
              className="w-full h-14 rounded-xl bg-slate-200 text-slate-700 font-semibold"
            >
              Về trang chính
            </button>
          </div>
        </>
      )}

      {/* Incident Report Modal */}
      <IncidentReportModal
        open={showIncidentModal}
        onClose={() => setShowIncidentModal(false)}
        onSubmit={handleReportIncident}
      />
    </div>
  )
}
