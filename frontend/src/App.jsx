import React from 'react'
import { Routes, Route } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import DashboardPage from './pages/DashboardPage'
import ProblemsPage from './pages/ProblemsPage'
import RevisionsPage from './pages/RevisionsPage'
import AnalyticsPage from './pages/AnalyticsPage'
import LeetCodeSyncPage from './pages/LeetCodeSyncPage'
import ProfilePage from './pages/ProfilePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="problems" element={<ProblemsPage />} />
        <Route path="revisions" element={<RevisionsPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="leetcode" element={<LeetCodeSyncPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  )
}

export default App
