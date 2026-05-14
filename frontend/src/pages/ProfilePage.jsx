import React, { useState, useEffect } from 'react'
import { getDashboardStats } from '../services/api'
import { Zap, Flame, Trophy, Star, Award, Target, Shield, Swords } from 'lucide-react'
import { motion } from 'framer-motion'

const badges = [
  { icon: Star, label: 'First Solve', desc: 'Solved your first problem', check: s => s.totalSolved >= 1 },
  { icon: Target, label: 'Sharpshooter', desc: 'Solved 10 problems', check: s => s.totalSolved >= 10 },
  { icon: Flame, label: 'On Fire', desc: '3-day streak', check: s => s.currentStreak >= 3 },
  { icon: Trophy, label: 'Hard Hitter', desc: 'Solved 3 hard problems', check: s => s.hardSolved >= 3 },
  { icon: Shield, label: 'Consistent', desc: '7-day streak', check: s => s.longestStreak >= 7 },
  { icon: Swords, label: 'Centurion', desc: 'Earned 500 XP', check: s => s.totalXp >= 500 },
  { icon: Award, label: 'Grinder', desc: 'Solved 25 problems', check: s => s.totalSolved >= 25 },
  { icon: Zap, label: 'Speed Demon', desc: 'Level 5 reached', check: s => s.level >= 5 },
]

const ProfilePage = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDashboardStats().then(r => setStats(r.data)).catch(console.error).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="h-96 glass-card animate-pulse" />
  if (!stats) return <p className="text-gray-400">No data.</p>

  const xpInLevel = stats.totalXp % 100
  const nextLevel = stats.level + 1

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-3xl font-bold text-white">Profile</h1>

      {/* XP Bar */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">Level {stats.level}</p>
              <p className="text-sm text-gray-400">{stats.totalXp} XP total</p>
            </div>
          </div>
          <p className="text-sm text-gray-500">{xpInLevel}/100 to Level {nextLevel}</p>
        </div>
        <div className="w-full bg-slate-700/50 rounded-full h-3">
          <motion.div initial={{ width: 0 }} animate={{ width: `${xpInLevel}%` }} transition={{ duration: 1, ease: 'easeOut' }}
            className="h-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 shadow-lg shadow-amber-500/30" />
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Problems', value: stats.totalSolved, color: 'text-blue-400' },
          { label: 'Streak', value: `${stats.currentStreak}d`, color: 'text-emerald-400' },
          { label: 'Hard', value: stats.hardSolved, color: 'text-rose-400' },
          { label: 'Accuracy', value: `${stats.revisionAccuracy}%`, color: 'text-violet-400' },
        ].map(s => (
          <div key={s.label} className="glass-card p-4 text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Badges */}
      <div className="glass-card p-6">
        <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Achievement Badges</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {badges.map((b, i) => {
            const unlocked = b.check(stats)
            return (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                className={`p-4 rounded-xl text-center transition-all ${unlocked ? 'glass-card border-amber-500/30' : 'bg-slate-800/30 border border-slate-700/30 opacity-40'}`}>
                <b.icon className={`w-8 h-8 mx-auto mb-2 ${unlocked ? 'text-amber-400' : 'text-gray-600'}`} />
                <p className={`text-sm font-bold ${unlocked ? 'text-white' : 'text-gray-600'}`}>{b.label}</p>
                <p className="text-[10px] text-gray-500 mt-1">{b.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
