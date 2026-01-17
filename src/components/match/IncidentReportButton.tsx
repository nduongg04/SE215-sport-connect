import { AlertTriangle } from 'lucide-react'

interface IncidentReportButtonProps {
  incidentCount: number
  onClick: () => void
}

export function IncidentReportButton({
  incidentCount,
  onClick,
}: IncidentReportButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600/10 border border-amber-500/30 text-amber-400 active:scale-95 transition"
    >
      <div className="relative">
        <AlertTriangle size={18} />
        {incidentCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-rose-500 rounded-full flex items-center justify-center text-[9px] font-bold text-white">
            {incidentCount}
          </span>
        )}
      </div>
      <span className="text-xs font-bold uppercase tracking-wider">
        Báo cáo sự cố
      </span>
    </button>
  )
}
