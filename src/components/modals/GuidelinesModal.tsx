import {
  ShieldCheck,
  Clock,
  Heart,
  AlertTriangle,
  UserCheck,
} from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { MATCH_GUIDELINES } from '@/lib/guidelines'

const ICON_MAP: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck size={18} />,
  Clock: <Clock size={18} />,
  Heart: <Heart size={18} />,
  AlertTriangle: <AlertTriangle size={18} />,
  UserCheck: <UserCheck size={18} />,
}

interface GuidelinesModalProps {
  open: boolean
  onAccept: () => void
}

export function GuidelinesModal({ open, onAccept }: GuidelinesModalProps) {
  return (
    <Modal open={open} title="Quy tắc thi đấu" showCloseButton={false}>
      {/* Typography: body text style */}
      <p className="text-slate-500 text-xs mb-4">
        Vui lòng đọc và đồng ý với các quy tắc sau trước khi tiến hành thách
        đấu:
      </p>

      {/* Gestalt: Proximity - Guidelines grouped with consistent spacing */}
      <div className="space-y-3 mb-6">
        {MATCH_GUIDELINES.map((guideline) => (
          // Gestalt: Common Region - Each guideline in contained card
          <div
            key={guideline.id}
            className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200"
          >
            {/* Gestalt: Similarity - Uniform icon container styling */}
            <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
              {ICON_MAP[guideline.icon]}
            </div>
            <div>
              {/* Typography: label style for titles */}
              <h4 className="text-sm font-bold text-slate-900 mb-0.5">
                {guideline.title}
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                {guideline.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Button - Primary action styling */}
      <button
        onClick={onAccept}
        className="w-full h-12 rounded-xl bg-blue-600 text-white font-black italic tracking-wider active:scale-95 transition text-sm shadow-lg shadow-blue-200 hover:bg-blue-700"
      >
        TÔI ĐÃ ĐỌC VÀ ĐỒNG Ý
      </button>
    </Modal>
  )
}
