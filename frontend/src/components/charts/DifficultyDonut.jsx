import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const COLORS = { EASY: '#34d399', MEDIUM: '#fbbf24', HARD: '#f87171' }

const DifficultyDonut = ({ data = {} }) => {
  const chartData = Object.entries(data).map(([name, value]) => ({ name, value })).filter(d => d.value > 0)
  if (chartData.length === 0) return null

  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Difficulty Split</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={chartData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" stroke="none">
            {chartData.map((entry) => (
              <Cell key={entry.name} fill={COLORS[entry.name] || '#64748b'} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '12px', color: '#e2e8f0' }} />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex justify-center gap-4 mt-2">
        {chartData.map(d => (
          <div key={d.name} className="flex items-center gap-1.5 text-xs text-gray-400">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[d.name] }} />
            {d.name} ({d.value})
          </div>
        ))}
      </div>
    </div>
  )
}

export default DifficultyDonut
