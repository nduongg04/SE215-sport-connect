import { Calendar, MapPin, User } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { CHALLENGERS } from '@/lib/data'
import { useMatchStore } from '@/stores/matchStore'

interface ConfirmationModalProps {
  open: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmationModal({
  open,
  onConfirm,
  onCancel,
}: ConfirmationModalProps) {
  const currentMatch = useMatchStore((state) => state.currentMatch)
  const opponent = CHALLENGERS.find((c) => c.id === currentMatch?.opponentId)

  if (!currentMatch || !opponent) return null

  const matchTime = new Date(currentMatch.scheduledTime)
  const formattedTime = matchTime.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  })
  const formattedDate = matchTime.toLocaleDateString('vi-VN', {
    weekday: 'long',
    day: 'numeric',
    month: 'numeric',
  })

  return (
    <Modal open={open} title="Xác nhận tham gia" showCloseButton={false}>
      {/* Gestalt: Figure-Ground - Centered profile creates focal point */}
      <div className="text-center mb-6">
        <img
          src={opponent.photo}
          alt={opponent.name}
          className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-blue-200 shadow-lg"
        />
        {/* Typography: heading style */}
        <h4 className="text-lg font-bold text-slate-900">{opponent.name}</h4>
        <p className="text-xs text-slate-500 font-mono uppercase">
          {opponent.sport === 'Badminton' ? 'Cầu lông' : opponent.sport}
        </p>
      </div>

      {/* Gestalt: Proximity - Match details grouped */}
      <div className="space-y-2 mb-6">
        {/* Gestalt: Similarity - Uniform info card styling */}
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
          <Calendar size={16} className="text-blue-600" />
          <div>
            <p className="text-xs text-slate-500">Thời gian</p>
            <p className="text-sm font-bold text-slate-900">
              {formattedTime} - {formattedDate}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
          <MapPin size={16} className="text-blue-600" />
          <div>
            <p className="text-xs text-slate-500">Địa điểm</p>
            <p className="text-sm font-bold text-slate-900">{currentMatch.venue}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
          <User size={16} className="text-blue-600" />
          <div>
            <p className="text-xs text-slate-500">Đối thủ</p>
            <p className="text-sm font-bold text-slate-900">{opponent.name}</p>
          </div>
        </div>
      </div>

      {/* Typography: body text style */}
      <p className="text-center text-sm text-slate-600 mb-4 font-medium">
        Bạn có đến thi đấu không?
      </p>

      {/* Gestalt: Similarity - Uniform button styling */}
      <div className="flex gap-3">
        <button
          onClick={onCancel}
          className="flex-1 h-12 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 font-bold tracking-wider active:scale-95 transition text-sm hover:bg-slate-200"
        >
          KHÔNG THỂ
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 h-12 rounded-xl bg-green-600 text-white font-black italic tracking-wider active:scale-95 transition text-sm shadow-lg shadow-green-200 hover:bg-green-700"
        >
          SẼ ĐẾN
        </button>
      </div>
    </Modal>
  )
}
