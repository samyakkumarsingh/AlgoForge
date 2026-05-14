import React, { useState, useEffect } from 'react'
import { getDashboardStats } from '../services/api'
import WeeklyChart from '../components/charts/WeeklyChart'
import TopicRadar from '../components/charts/TopicRadar'
import DifficultyDonut from '../components/charts/DifficultyDonut'
import Heatmap from '../components/charts/Heatmap'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6']

const AnalyticsPage = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDashboardStats().then(r => setStats(r.data)).catch(console.error).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="space-y-4">{[...Array(4)].map((_, i) => <div key={i} className="h-64 glass-card animate-pulse" />)}</div>
  if (!stats) return <p className="text-gray-400">No analytics data.</p>

  const platData = Object.entries(stats.platformDistribution || {}).map(([name, value]) => ({ name, value }))

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Analytics</h1>
      <Heatmap data={stats.heatmapData || []} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <WeeklyChart data={stats.weeklyTrend || []} />
        <DifficultyDonut data={stats.difficultyDistribution || {}} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TopicRadar data={stats.topicDistribution || {}} />
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Platforms</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart><Pie data={platData} cx="50%" cy="50%" outerRadius={90} dataKey="value" stroke="none" label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`}>
              {platData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie><Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 12, color: '#e2e8f0' }} /></PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsPage
