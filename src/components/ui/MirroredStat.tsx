interface MirroredStatProps {
  label: string
  userVal: number
  targetVal: number
  max?: number // Maximum scale value (default: 100 for percentages)
  darkMode?: boolean // Enable dark mode styling
  showWinner?: boolean // Show win/lose indicator
}

export function MirroredStat({
  label,
  userVal,
  targetVal,
  max = 100,
  darkMode = false,
  showWinner = false,
}: MirroredStatProps) {
  // Calculate the effective max - use provided max or derive from values
  const effectiveMax = max || Math.max(userVal, targetVal)

  // Calculate width percentages (each bar fills its half proportionally)
  // Min 15% to ensure visibility, max 95% to leave some padding
  const userW = Math.max(15, Math.min(95, (userVal / effectiveMax) * 100))
  const targetW = Math.max(15, Math.min(95, (targetVal / effectiveMax) * 100))

  // Determine winner
  const userWins = userVal > targetVal
  const tie = userVal === targetVal

  return (
    <div className="mb-0">
      {/* Values and label */}
      <div className="flex justify-between items-center text-[11px] font-mono mb-1.5 uppercase tracking-tight">
        <span className={darkMode ? 'text-cyan-400 font-bold' : 'text-blue-600 font-bold'}>
          {userVal}
        </span>
        <span className={darkMode ? 'text-slate-400 font-semibold' : 'text-slate-500 font-semibold'}>
          {label}
        </span>
        <span className={darkMode ? 'text-orange-400 font-bold' : 'text-rose-600 font-bold'}>
          {targetVal}
        </span>
      </div>

      {/* Progress bars */}
      <div
        className={`h-1.5 rounded-full relative flex gap-0.5 overflow-hidden ${
          darkMode ? 'bg-slate-700' : 'bg-slate-100'
        }`}
      >
        <div className="w-1/2 flex justify-end">
          <div
            className={`h-full rounded-l-full ${
              darkMode
                ? 'bg-gradient-to-r from-cyan-600 to-cyan-400'
                : 'bg-blue-500'
            }`}
            style={{ width: `${userW}%` }}
          />
        </div>
        <div
          className={`w-1/2 flex justify-start border-l ${
            darkMode ? 'border-slate-500' : 'border-slate-300'
          }`}
        >
          <div
            className={`h-full rounded-r-full ${
              darkMode
                ? 'bg-gradient-to-r from-orange-400 to-orange-600'
                : 'bg-rose-500'
            }`}
            style={{ width: `${targetW}%` }}
          />
        </div>
      </div>

      {/* Win/Lose indicator */}
      {showWinner && (
        <div className="text-center mt-1.5">
          {tie ? (
            <span
              className={`text-[10px] font-bold uppercase ${
                darkMode ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              ⚖️ HÒA
            </span>
          ) : userWins ? (
            <span className="text-[10px] font-bold text-emerald-400 uppercase">
              ✅ BẠN THẮNG
            </span>
          ) : (
            <span className="text-[10px] font-bold text-rose-400 uppercase">
              ❌ BẠN THUA
            </span>
          )}
        </div>
      )}
    </div>
  )
}
