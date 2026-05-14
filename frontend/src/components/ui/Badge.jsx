import React from 'react'

const Badge = ({ type, children }) => {
  const styles = {
    EASY: 'badge-easy',
    MEDIUM: 'badge-medium',
    HARD: 'badge-hard',
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-bold ${styles[type] || 'bg-slate-700 text-gray-300'}`}>
      {children || type}
    </span>
  )
}

export default Badge
