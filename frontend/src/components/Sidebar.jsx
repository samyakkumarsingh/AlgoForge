import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { LayoutDashboard, ListChecks, RefreshCw, BarChart3, Code2, User, Flame } from 'lucide-react'

const links = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/problems', icon: ListChecks, label: 'Problems' },
  { to: '/revisions', icon: RefreshCw, label: 'Revisions' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/leetcode', icon: Code2, label: 'LeetCode Sync' },
  { to: '/profile', icon: User, label: 'Profile' },
]

const Sidebar = () => {
  const location = useLocation()

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-slate-900/80 backdrop-blur-xl border-r border-slate-700/50 flex flex-col z-50">
      {/* Logo */}
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Flame className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold gradient-text">AlgoForge</h1>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">DSA Tracker</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1.5">
        {links.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to))
          return (
            <NavLink key={to} to={to} className={() =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-gradient-to-r from-blue-500/15 to-indigo-500/10 text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-500/5'
                  : 'text-gray-400 hover:text-white hover:bg-slate-800/60'
              }`
            }>
              <Icon className={`w-5 h-5 ${isActive ? 'text-blue-400' : 'text-gray-500 group-hover:text-gray-300'}`} />
              {label}
            </NavLink>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700/50">
        <div className="glass-card p-3 text-center">
          <p className="text-xs text-gray-500">AlgoForge v1.0</p>
          <p className="text-[10px] text-gray-600 mt-1">Capstone Project 2026</p>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
