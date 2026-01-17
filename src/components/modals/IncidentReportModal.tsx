import { useState } from 'react'
import { UserX, AlertOctagon, ShieldAlert } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { INCIDENT_TYPES } from '@/lib/guidelines'
import type { IncidentType } from '@/lib/data'

const ICON_MAP: Record<string, React.ReactNode> = {
  UserX: <UserX size={20} />,
  AlertOctagon: <AlertOctagon size={20} />,
  ShieldAlert: <ShieldAlert size={20} />,
}

interface IncidentReportModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (type: IncidentType, description: string) => void
}

export function IncidentReportModal({
  open,
  onClose,
  onSubmit,
}: IncidentReportModalProps) {
  const [selectedType, setSelectedType] = useState<IncidentType | null>(null)
  const [description, setDescription] = useState('')

  const handleSubmit = () => {
    if (selectedType) {
      onSubmit(selectedType, description)
      setSelectedType(null)
      setDescription('')
    }
  }

  const handleClose = () => {
    setSelectedType(null)
    setDescription('')
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Báo cáo sự cố">
      {/* Typography: body text style */}
      <p className="text-slate-500 text-xs mb-4">
        Chọn loại sự cố và mô tả chi tiết để chúng tôi có thể hỗ trợ bạn:
      </p>

      {/* Gestalt: Proximity - Incident types grouped */}
      <div className="space-y-2 mb-4">
        {INCIDENT_TYPES.map((incident) => (
          // Gestalt: Common Region - Each incident type in selectable card
          <button
            key={incident.type}
            onClick={() => setSelectedType(incident.type)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl border transition ${
              selectedType === incident.type
                ? 'bg-rose-50 border-rose-300 text-rose-600'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            {/* Gestalt: Similarity - Uniform icon container styling */}
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                selectedType === incident.type
                  ? 'bg-rose-100'
                  : 'bg-white border border-slate-200'
              }`}
            >
              {ICON_MAP[incident.icon]}
            </div>
            <div className="text-left">
              <p
                className={`text-sm font-bold ${selectedType === incident.type ? 'text-rose-600' : 'text-slate-900'}`}
              >
                {incident.label}
              </p>
              <p className="text-[10px] text-slate-500">
                {incident.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Gestalt: Closure - Textarea in contained section */}
      <div className="mb-4">
        <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2 block">
          Mô tả chi tiết (tùy chọn)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Mô tả những gì đã xảy ra..."
          className="w-full h-24 bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 placeholder-slate-400 resize-none focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition"
        />
      </div>

      {/* Gestalt: Similarity - Uniform button styling */}
      <div className="flex gap-3">
        <button
          onClick={handleClose}
          className="flex-1 h-12 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 font-bold tracking-wider active:scale-95 transition text-sm hover:bg-slate-200"
        >
          HỦY
        </button>
        <button
          onClick={handleSubmit}
          disabled={!selectedType}
          className={`flex-1 h-12 rounded-xl font-black italic tracking-wider active:scale-95 transition text-sm ${
            selectedType
              ? 'bg-rose-600 text-white shadow-lg shadow-rose-200 hover:bg-rose-700'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          GỬI BÁO CÁO
        </button>
      </div>
    </Modal>
  )
}
