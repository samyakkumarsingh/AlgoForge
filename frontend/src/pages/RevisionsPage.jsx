import React, { useState, useEffect } from 'react'
import { getDueToday, getUpcoming, solveProblem } from '../services/api'
import Badge from '../components/ui/Badge'
import { Clock, AlertTriangle, Calendar, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const RevisionsPage = () => {
  const [dueToday, setDueToday] = useState([])
  const [upcoming, setUpcoming] = useState([])
  const [loading, setLoading] = useState(true)

  const loadData = () => {
    setLoading(true)
    Promise.all([getDueToday(), getUpcoming()])
      .then(([d, u]) => { setDueToday(d.data); setUpcoming(u.data) })
      .catch(console.error).finally(() => setLoading(false))
  }
  useEffect(() => { loadData() }, [])

  const handleRevise = async (id, quality) => {
    try {
      await solveProblem(id, quality)
      toast.success('Marked as revised!')
      loadData()
    } catch { toast.error('Failed to revise') }
  }

  const RevisionCard = ({ problem, isOverdue }) => (
    <div className={`glass-card-hover p-4 flex items-center justify-between ${isOverdue ? 'border-rose-500/30' : ''}`}>
      <div className="flex items-center gap-4">
        {isOverdue ? <AlertTriangle className="w-5 h-5 text-rose-400" /> : <Clock className="w-5 h-5 text-amber-400" />}
        <div>
          <a href={problem.url} target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 font-medium transition-colors">{problem.title}</a>
          <div className="flex items-center gap-2 mt-1">
            <Badge type={problem.difficulty} />
            <span className="text-xs text-gray-500">{problem.platform}</span>
            {problem.topicTags && <span className="text-xs text-gray-600">• {problem.topicTags.split(',')[0]}</span>}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {[3, 4, 5].map(q => (
          <button key={q} onClick={() => handleRevise(problem.id, q)}
            className="w-9 h-9 rounded-xl bg-slate-700/50 hover:bg-blue-500/20 hover:text-blue-400 text-gray-400 text-sm font-bold transition-all flex items-center justify-center"
            title={`Quality: ${q}`}>{q}</button>
        ))}
        <button onClick={() => handleRevise(problem.id, 5)}
          className="ml-1 p-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-all"
          title="Perfect recall"><CheckCircle className="w-4 h-4" /></button>
      </div>
    </div>
  )

  if (loading) return <div className="space-y-4">{[...Array(5)].map((_, i) => <div key={i} className="h-20 glass-card animate-pulse" />)}</div>

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Revisions</h1>
        <p className="text-gray-400 text-sm mt-1">Stay sharp with spaced repetition</p>
      </div>

      {/* Due Today / Overdue */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-4 h-4 text-rose-400" />
          <h2 className="text-lg font-semibold text-white">Due & Overdue</h2>
          <span className="text-xs bg-rose-500/15 text-rose-400 px-2 py-0.5 rounded-full font-bold">{dueToday.length}</span>
        </div>
        {dueToday.length === 0 ? (
          <div className="glass-card p-8 text-center text-gray-500">
            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
            <p>All caught up! No revisions due right now.</p>
          </div>
        ) : (
          <div className="space-y-2">{dueToday.map(p => <RevisionCard key={p.id} problem={p} isOverdue />)}</div>
        )}
      </div>

      {/* Upcoming */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-4 h-4 text-blue-400" />
          <h2 className="text-lg font-semibold text-white">Upcoming (Next 7 Days)</h2>
          <span className="text-xs bg-blue-500/15 text-blue-400 px-2 py-0.5 rounded-full font-bold">{upcoming.length}</span>
        </div>
        {upcoming.length === 0 ? (
          <div className="glass-card p-8 text-center text-gray-500"><p>No upcoming revisions scheduled.</p></div>
        ) : (
          <div className="space-y-2">{upcoming.map(p => <RevisionCard key={p.id} problem={p} />)}</div>
        )}
      </div>
    </div>
  )
}

export default RevisionsPage
