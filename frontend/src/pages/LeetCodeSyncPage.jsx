import React, { useState } from 'react'
import { getLeetCodeStats } from '../services/api'
import { Code2, Search, Loader2 } from 'lucide-react'

const LeetCodeSyncPage = () => {
  const [username, setUsername] = useState('')
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSync = async (e) => {
    e.preventDefault()
    if (!username.trim()) return
    setLoading(true); setError(null)
    try {
      const res = await getLeetCodeStats(username)
      setStats(res.data)
    } catch (err) { setError('Failed to fetch. Check the username.') }
    finally { setLoading(false) }
  }

  const user = stats?.data?.matchedUser
  const submissions = user?.submitStats?.acSubmissionNum || []

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-3xl font-bold text-white">LeetCode Sync</h1>
      <p className="text-gray-400 text-sm">Pull your LeetCode stats into AlgoForge</p>

      <form onSubmit={handleSync} className="flex gap-3">
        <div className="relative flex-1">
          <Code2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input className="input-field pl-10" placeholder="LeetCode username" value={username} onChange={e => setUsername(e.target.value)} />
        </div>
        <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />} Sync
        </button>
      </form>

      {error && <div className="glass-card p-4 border-rose-500/30 text-rose-400 text-sm">{error}</div>}

      {user && (
        <div className="glass-card p-6 space-y-4">
          <h2 className="text-xl font-bold text-white">{user.username}</h2>
          {user.profile?.ranking && <p className="text-sm text-gray-400">Ranking: #{user.profile.ranking}</p>}
          <div className="grid grid-cols-3 gap-4">
            {submissions.map(s => (
              <div key={s.difficulty} className="glass-card p-4 text-center">
                <p className={`text-2xl font-bold ${s.difficulty === 'Easy' ? 'text-emerald-400' : s.difficulty === 'Medium' ? 'text-amber-400' : s.difficulty === 'Hard' ? 'text-rose-400' : 'text-blue-400'}`}>{s.count}</p>
                <p className="text-xs text-gray-500 mt-1">{s.difficulty}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default LeetCodeSyncPage
