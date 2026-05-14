import React from 'react'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'

const TopicRadar = ({ data = {} }) => {
  const chartData = Object.entries(data).map(([topic, count]) => ({
    topic,
    count,
    fullMark: Math.max(...Object.values(data), 1)
  }))

  if (chartData.length === 0) return null

  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Topic Mastery</h3>
      <ResponsiveContainer width="100%" height={280}>
        <RadarChart data={chartData}>
          <PolarGrid stroke="#334155" />
          <PolarAngleAxis dataKey="topic" tick={{ fill: '#94a3b8', fontSize: 11 }} />
          <Radar name="Problems" dataKey="count" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.25} strokeWidth={2} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default TopicRadar
