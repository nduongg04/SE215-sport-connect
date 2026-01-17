import { useState } from 'react'
import {
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Clock,
  Heart,
  AlertTriangle,
  UserCheck,
} from 'lucide-react'
import { MATCH_GUIDELINES } from '@/lib/guidelines'

const ICON_MAP: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck size={14} />,
  Clock: <Clock size={14} />,
  Heart: <Heart size={14} />,
  AlertTriangle: <AlertTriangle size={14} />,
  UserCheck: <UserCheck size={14} />,
}

export function GuidelinesSection() {
  const [expanded, setExpanded] = useState(false)

  return (
    // Gestalt: Closure - Guidelines contained in expandable card
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 transition"
      >
        {/* Gestalt: Proximity - Icon and title grouped */}
        <div className="flex items-center gap-2.5">
          <ShieldCheck size={18} className="text-blue-600" />
          <span className="text-sm font-bold text-slate-900 uppercase tracking-wide">
            Quy tắc thi đấu
          </span>
        </div>
        {expanded ? (
          <ChevronUp size={18} className="text-slate-400" />
        ) : (
          <ChevronDown size={18} className="text-slate-400" />
        )}
      </button>

      {expanded && (
        // Gestalt: Proximity - Guidelines grouped with consistent spacing
        <div className="px-4 pb-4 space-y-2 animate-in slide-in-from-top-2 duration-200 border-t border-slate-100">
          <div className="pt-3">
            {MATCH_GUIDELINES.map((guideline) => (
              // Gestalt: Similarity - uniform guideline item styling
              <div
                key={guideline.id}
                className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg mb-2 last:mb-0"
              >
                <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
                  {ICON_MAP[guideline.icon]}
                </div>
                <div>
                  {/* Typography: consistent text hierarchy */}
                  <p className="text-sm font-semibold text-slate-900">
                    {guideline.title}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                    {guideline.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
