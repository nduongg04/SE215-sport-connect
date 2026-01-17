import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { Award, ChevronLeft, ShieldCheck, Star } from 'lucide-react'
import { ReviewItem } from '@/components/ui/ReviewItem'
import { CHALLENGERS } from '@/lib/data'

const DNA_LABELS: Record<string, string> = {
  power: 'Sức mạnh',
  speed: 'Tốc độ',
  stamina: 'Thể lực',
  technique: 'Kỹ thuật',
  mental: 'Tinh thần',
}

export const Route = createFileRoute('/profile/$id')({
  component: ProfileView,
})

function ProfileView() {
  const navigate = useNavigate()
  const { id } = Route.useParams()
  const player = CHALLENGERS.find((p) => String(p.id) === id)

  if (!player) {
    return (
      <div className="flex items-center justify-center h-full bg-slate-50">
        <p className="text-slate-500">Không tìm thấy người chơi</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 animate-in slide-in-from-right duration-300">
      {/* Hero Image - Layout: 40% image / 60% content ratio */}
      <div className="relative h-64 overflow-hidden shrink-0">
        <img src={player.photo} className="w-full h-full object-cover" />
        {/* Gestalt: Figure-Ground - gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 to-transparent" />
        <button
          onClick={() => navigate({ to: '/arena' })}
          className="absolute top-6 left-6 p-2.5 rounded-full bg-white/90 text-slate-700 z-20 shadow-md hover:bg-white transition"
        >
          <ChevronLeft size={24} />
        </button>
      </div>

      {/* Content Section - 60% with 8px grid spacing */}
      <div className="px-6 -mt-16 relative z-10 flex-1 overflow-y-auto pb-6 no-scrollbar">
        {/* Gestalt: Proximity - Player info grouped */}
        <div className="flex justify-between items-end mb-6">
          <div>
            {/* Typography: heading-hero style */}
            <h2 className="text-3xl font-black italic uppercase tracking-tighter leading-none text-slate-900">
              {player.name}
            </h2>
            {/* Gestalt: Proximity - Meta info grouped */}
            <div className="flex items-center gap-2 mt-2">
              <span className="text-blue-600 font-mono text-xs font-medium">
                Tham gia {player.memberSince}
              </span>
              <div className="w-1 h-1 rounded-full bg-slate-300" />
              <span className="text-green-600 font-bold text-xs uppercase italic">
                Tin cậy {player.reliability}%
              </span>
            </div>
          </div>
          {/* Gestalt: Closure - Verification badge contained */}
          <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-xl text-center shadow-sm">
            <ShieldCheck size={20} className="mx-auto text-blue-600" />
            <p className="text-[8px] font-bold uppercase mt-1 text-blue-600 tracking-wide">
              Đã xác minh
            </p>
          </div>
        </div>

        {/* DNA Metrics - Gestalt: Similarity (uniform stat cards) */}
        <section className="mb-6">
          {/* Typography: section-label style */}
          <h3 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-3 font-semibold">
            Chỉ số năng lực
          </h3>
          {/* Layout: 8px gap between cards */}
          <div className="grid grid-cols-5 gap-2">
            {Object.entries(player.dna).map(([key, val]) => (
              <div
                key={key}
                className="bg-white border border-slate-200 p-2.5 rounded-xl text-center shadow-sm"
              >
                <span className="text-[8px] text-slate-500 uppercase block mb-1 font-medium">
                  {DNA_LABELS[key] || key[0]}
                </span>
                <span className="text-sm font-bold text-slate-900 font-mono">
                  {val}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Community Reviews - Gestalt: Common Region */}
        <section className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-semibold">
              Đánh giá từ cộng đồng
            </h3>
            {/* Gestalt: Similarity - consistent badge styling */}
            <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg text-amber-600 shadow-sm">
              <Star size={12} fill="currentColor" />
              <span className="text-xs font-bold font-mono">4.9</span>
            </div>
          </div>
          {/* Gestalt: Proximity - reviews grouped with consistent spacing */}
          <div className="space-y-3">
            {player.reviews.map((rev) => (
              <ReviewItem key={rev.id} review={rev} />
            ))}
          </div>
        </section>

        {/* Career Stats - Gestalt: Similarity (uniform match cards) */}
        <section>
          <h3 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-3 font-semibold">
            Lịch sử thi đấu gần đây
          </h3>
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white p-4 rounded-xl flex justify-between items-center border border-slate-200 shadow-sm"
              >
                {/* Gestalt: Proximity - Match info grouped */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 font-black italic text-sm">
                    T
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 italic">
                      Trận #{1420 - i}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">
                      12/2023
                    </p>
                  </div>
                </div>
                <Award size={18} className="text-amber-500" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
