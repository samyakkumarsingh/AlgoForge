import React from 'react'

const Heatmap = ({ data = [] }) => {
  const getColor = (count) => {
    if (count === 0) return 'bg-slate-800'
    if (count === 1) return 'bg-emerald-900'
    if (count === 2) return 'bg-emerald-700'
    if (count === 3) return 'bg-emerald-500'
    return 'bg-emerald-400'
  }

  const weeks = []
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7))
  }

  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">90-Day Activity</h3>
      <div className="flex gap-1 overflow-x-auto pb-2">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day, di) => (
              <div
                key={di}
                className={`w-3 h-3 rounded-sm ${getColor(day.count)} transition-colors hover:ring-1 hover:ring-white/30`}
                title={`${day.date}: ${day.count} solved`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-3 text-xs text-gray-500">
        <span>Less</span>
        {['bg-slate-800', 'bg-emerald-900', 'bg-emerald-700', 'bg-emerald-500', 'bg-emerald-400'].map((c, i) => (
          <div key={i} className={`w-3 h-3 rounded-sm ${c}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  )
}

export default Heatmap
