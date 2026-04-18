import { Navigate, Route, Routes } from 'react-router-dom'

import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Agents from './pages/Agents'
import ContentReview from './pages/ContentReview'
import Approvals from './pages/Approvals'
import Analytics from './pages/Analytics'
import Compliance from './pages/Compliance'
import NotFound from './pages/NotFound'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="agents" element={<Agents />} />
        <Route path="content" element={<ContentReview />} />
        <Route path="approvals" element={<Approvals />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="compliance" element={<Compliance />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
