import { createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  MessageSquare,
  ShieldAlert,
  ShieldPlus,
  Star,
  UserCheck,
} from 'lucide-react'
import { useState } from 'react'
import { useMatchStore } from '@/stores/matchStore'
import { CHALLENGERS } from '@/lib/data'
import { getIncidentLabel } from '@/lib/guidelines'
import { IncidentReportModal } from '@/components/modals/IncidentReportModal'

export const Route = createFileRoute('/validate')({
  component: ValidationView,
})

function ValidationView() {
  const navigate = useNavigate()
  const [stars, setStars] = useState(0)
  const [review, setReview] = useState('')
  const [criteria, setCriteria] = useState({
    identity: true,
    skill: true,
    safety: true,
    punctuality: false,
  })

  const {
    currentMatch,
    showIncidentModal,
    completeMatch,
    clearMatch,
    reportIncident,
    setShowIncidentModal,
  } = useMatchStore()

  const opponent = currentMatch
    ? CHALLENGERS.find((c) => c.id === currentMatch.opponentId)
    : null

  const toggle = (key: keyof typeof criteria) =>
    setCriteria((prev) => ({ ...prev, [key]: !prev[key] }))

  const handleSubmit = () => {
    if (currentMatch) {
      completeMatch({
        winner: 'user',
        stars,
        trustCriteria: criteria,
        review,
      })
      clearMatch()
    }
    navigate({ to: '/arena' })
  }

  const handleReportIncident = (
    type: 'no_show' | 'misconduct' | 'safety_issue',
    description: string
  ) => {
    reportIncident(type, description)
  }

  return (
    <div className="p-5 h-full flex flex-col bg-slate-50 animate-in zoom-in duration-300">
      {/* Header - 15% height */}
      <div className="text-center mt-4 mb-5">
        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg shadow-blue-200">
          <ShieldPlus size={32} className="text-white" />
        </div>
        {/* Typography: heading-hero style */}
        <h2 className="text-xl font-black italic uppercase leading-none text-slate-900">
          Báo cáo trận đấu
        </h2>
        <p className="text-slate-500 text-sm mt-1 italic">
          {opponent
            ? `Trận đấu với ${opponent.name}`
            : 'Xác minh đối thủ và kết quả'}
        </p>
      </div>

      {/* Main Content - 75% height, Gestalt: Closure (contained in card) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5 overflow-y-auto no-scrollbar flex-1 shadow-sm">
        {/* Star Rating - Gestalt: Similarity (uniform star styling) */}
        <div className="text-center border-b border-slate-100 pb-5">
          <p className="text-[10px] font-mono text-slate-500 uppercase mb-3 tracking-widest font-semibold">
            Đánh giá chuyên nghiệp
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

        {/* Trust Verification - Gestalt: Similarity (uniform button styling) */}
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

        {/* Incident Summary - Gestalt: Common Region */}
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
            {/* Gestalt: Proximity - incidents grouped with consistent spacing */}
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
                    <p className="text-xs text-slate-600 mt-1">
                      {incident.description}
                    </p>
                  )}
                  <p className="text-[9px] text-slate-400 mt-1 font-mono">
                    {new Date(incident.timestamp).toLocaleTimeString('vi-VN')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Report Additional Incident */}
        <button
          onClick={() => setShowIncidentModal(true)}
          className="w-full py-3.5 rounded-xl text-sm font-medium px-4 flex items-center justify-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 transition-all hover:bg-amber-100 shadow-sm"
        >
          <AlertTriangle size={18} />
          <span>Báo cáo sự cố khác</span>
        </button>

        {/* Review Textarea - Gestalt: Closure (contained section) */}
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

      {/* Footer CTA - 10% height */}
      <div className="flex gap-3 pt-4 shrink-0">
        <button
          onClick={handleSubmit}
          className="flex-1 h-14 rounded-xl bg-blue-600 text-white font-black italic tracking-wider shadow-lg shadow-blue-200 active:scale-95 transition text-sm hover:bg-blue-700"
        >
          HOÀN TẤT BÁO CÁO
        </button>
      </div>

      {/* Incident Report Modal */}
      <IncidentReportModal
        open={showIncidentModal}
        onClose={() => setShowIncidentModal(false)}
        onSubmit={handleReportIncident}
      />
    </div>
  )
}
