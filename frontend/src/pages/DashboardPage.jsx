import React, { useState, useEffect } from 'react'
import { getDashboardStats, getDueToday } from '../services/api'
import StatCard from '../components/ui/StatCard'
import Heatmap from '../components/charts/Heatmap'
import TopicRadar from '../components/charts/TopicRadar'
import WeeklyChart from '../components/charts/WeeklyChart'
import DifficultyDonut from '../components/charts/DifficultyDonut'
import Badge from '../components/ui/Badge'
import { Target, Flame, Trophy, CheckCircle2, TrendingUp, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

const DashboardPage = () => {
  const [stats, setStats] = useState(null)
  const [due, setDue] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getDashboardStats(), getDueToday()])
      .then(([s, d]) => { setStats(s.data); setDue(d.data) })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-slate-800 rounded-lg w-64 animate-pulse" />
        <div className="grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-24 glass-card animate-pulse" />)}
        </div>
        <div className="h-48 glass-card animate-pulse" />
      </div>
    )
  }

  if (!stats) return <p className="text-gray-400">Failed to load dashboard data.</p>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Command Center</h1>
          <p className="text-gray-400 text-sm mt-1">Your DSA progress at a glance</p>
        </div>
        <div className="glass-card px-4 py-2 flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" />
          <span className="text-sm font-bold text-amber-400">Level {stats.level}</span>
          <span className="text-xs text-gray-500">({stats.totalXp} XP)</span>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard icon={Target} label="Total Solved" value={stats.totalSolved} color="blue" delay={0} />
        <StatCard icon={Flame} label="Current Streak" value={`${stats.currentStreak}d`} subtitle={`Best: ${stats.longestStreak}d`} color="emerald" delay={0.05} />
        <StatCard icon={Trophy} label="Hard Solved" value={stats.hardSolved} color="rose" delay={0.1} />
        <StatCard icon={CheckCircle2} label="Rev. Accuracy" value={`${stats.revisionAccuracy}%`} color="violet" delay={0.15} />
        <StatCard icon={TrendingUp} label="This Week" value={stats.weeklyCount} color="amber" delay={0.2} />
      </div>

      {/* Heatmap */}
      <Heatmap data={stats.heatmapData || []} />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <WeeklyChart data={stats.weeklyTrend || []} />
        <DifficultyDonut data={stats.difficultyDistribution || {}} />
        <TopicRadar data={stats.topicDistribution || {}} />
      </div>

      {/* Due Revisions */}
      {due.length > 0 && (
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Due for Revision</h3>
            <Link to="/revisions" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">View all →</Link>
          </div>
          <div className="space-y-2">
            {due.slice(0, 5).map(p => (
              <div key={p.id} className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-slate-700/30 transition-colors">
                <div className="flex items-center gap-3">
                  <Badge type={p.difficulty} />
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-sm text-white hover:text-blue-400 transition-colors">{p.title}</a>
                </div>
                <span className="text-xs text-gray-500">{p.platform}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default DashboardPage
